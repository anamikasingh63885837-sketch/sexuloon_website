import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { router, publicProcedure, protectedProcedure } from "../trpc";
import { requestOtp, verifyOtp } from "../../services/otp";
import { signAccess, signRefresh, hashRefreshToken, newSessionId, verifyRefresh, TTL } from "../../services/jwt";
import { piiHash, encryptPII, ipHash } from "../../services/encryption";
import { audit } from "../../services/audit";

const phoneSchema = z.string().regex(/^[6-9]\d{9}$/, "Invalid 10-digit Indian mobile.");

export const authRouter = router({
  requestOtp: publicProcedure
    .input(z.object({ phone: phoneSchema }))
    .mutation(async ({ ctx, input }) => requestOtp({ phone: input.phone, ip: ctx.ip })),

  verifyOtp: publicProcedure
    .input(z.object({ phone: phoneSchema, code: z.string().regex(/^\d{6}$/) }))
    .mutation(async ({ ctx, input }) => {
      await verifyOtp({ phone: input.phone, code: input.code, ip: ctx.ip });

      const phoneH = piiHash(input.phone);
      let user = await ctx.db.user.findUnique({ where: { phoneHash: phoneH } });
      if (!user) {
        user = await ctx.db.user.create({
          data: {
            phone: encryptPII(input.phone),
            phoneHash: phoneH,
            role: "CUSTOMER",
          },
        });
      }
      const sid = newSessionId();
      const accessToken = await signAccess({ sub: user.id, role: user.role, sid });
      const refreshToken = await signRefresh({ sub: user.id, sid });
      const refreshHash = hashRefreshToken(refreshToken);

      await ctx.db.session.create({
        data: {
          id: sid,
          userId: user.id,
          refreshTokenHash: refreshHash,
          ipHash: ipHash(ctx.ip),
          userAgent: ctx.userAgent,
          expiresAt: new Date(Date.now() + TTL.refresh * 1000),
        },
      });
      await ctx.db.user.update({
        where: { id: user.id },
        data: { lastLoginAt: new Date() },
      });
      await audit({
        actorId: user.id,
        targetUserId: user.id,
        action: "LOGIN",
        resource: `user:${user.id}`,
        resourceId: user.id,
        ip: ctx.ip,
        userAgent: ctx.userAgent,
      });
      return {
        accessToken,
        refreshToken,
        accessExpiresIn: TTL.access,
        user: { id: user.id, role: user.role, locale: user.locale },
      };
    }),

  refresh: publicProcedure
    .input(z.object({ refreshToken: z.string().min(20) }))
    .mutation(async ({ ctx, input }) => {
      const claims = await verifyRefresh(input.refreshToken);
      if (!claims) throw new TRPCError({ code: "UNAUTHORIZED" });
      const session = await ctx.db.session.findUnique({ where: { id: claims.sid } });
      if (!session || session.revokedAt || session.expiresAt < new Date()) {
        throw new TRPCError({ code: "UNAUTHORIZED" });
      }
      const expectedHash = hashRefreshToken(input.refreshToken);
      if (expectedHash !== session.refreshTokenHash) {
        // Token reuse detected → revoke session
        await ctx.db.session.update({ where: { id: session.id }, data: { revokedAt: new Date() } });
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Token reuse detected." });
      }
      const user = await ctx.db.user.findUnique({ where: { id: claims.sub } });
      if (!user || !user.isActive) throw new TRPCError({ code: "UNAUTHORIZED" });
      const accessToken = await signAccess({ sub: user.id, role: user.role, sid: session.id });
      return { accessToken, accessExpiresIn: TTL.access };
    }),

  logout: protectedProcedure.mutation(async ({ ctx }) => {
    await ctx.db.session.update({
      where: { id: ctx.session.sid },
      data: { revokedAt: new Date() },
    });
    await audit({
      actorId: ctx.session.userId,
      targetUserId: ctx.session.userId,
      action: "LOGOUT",
      resource: `user:${ctx.session.userId}`,
      ip: ctx.ip,
      userAgent: ctx.userAgent,
    });
    return { ok: true };
  }),

  me: protectedProcedure.query(async ({ ctx }) => {
    const user = await ctx.db.user.findUnique({
      where: { id: ctx.session.userId },
      select: { id: true, role: true, locale: true, firstName: true, isActive: true, createdAt: true },
    });
    if (!user) throw new TRPCError({ code: "NOT_FOUND" });
    return user;
  }),
});
