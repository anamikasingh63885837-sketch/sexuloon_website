import { z } from "zod";
import { router, protectedProcedure } from "../trpc";
import { exportUserData, eraseUser } from "../../services/dsar";
import { recordConsent, latestConsent } from "../../services/consent";
import { encryptPII, piiHash } from "../../services/encryption";

const consentScope = z.enum(["CARE", "ANALYTICS", "MARKETING", "RESEARCH", "TELEMEDICINE", "RECORDING"]);

export const accountRouter = router({
  profile: protectedProcedure.query(({ ctx }) =>
    ctx.db.user.findUnique({
      where: { id: ctx.session.userId },
      select: { id: true, firstName: true, locale: true, isAgeVerified: true, birthYear: true, role: true },
    })
  ),

  updateProfile: protectedProcedure
    .input(z.object({ firstName: z.string().min(1).max(64).optional(), locale: z.enum(["en", "hi"]).optional(), birthYear: z.number().int().min(1920).max(new Date().getFullYear() - 17).optional() }))
    .mutation(async ({ ctx, input }) => {
      const isAgeVerified = input.birthYear ? new Date().getFullYear() - input.birthYear >= 18 : undefined;
      return ctx.db.user.update({
        where: { id: ctx.session.userId },
        data: { ...input, ...(isAgeVerified !== undefined ? { isAgeVerified } : {}) },
      });
    }),

  setEmail: protectedProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.user.update({
        where: { id: ctx.session.userId },
        data: { email: encryptPII(input.email), emailHash: piiHash(input.email) },
      });
      return { ok: true };
    }),

  addresses: protectedProcedure.query(async ({ ctx }) => {
    return ctx.db.address.findMany({
      where: { userId: ctx.session.userId, deletedAt: null },
      orderBy: { isDefault: "desc" },
    });
  }),

  // ----- DPDP self-serve -----
  exportMyData: protectedProcedure.mutation(async ({ ctx }) => {
    const data = await exportUserData(ctx.db, ctx.session.userId, { ip: ctx.ip, userAgent: ctx.userAgent });
    if (!data) return null;
    // For real prod: sign+upload to S3 and return a 24h-presigned URL.
    return data;
  }),

  requestErasure: protectedProcedure.mutation(async ({ ctx }) => {
    return ctx.db.dSARRequest.create({
      data: {
        userId: ctx.session.userId,
        kind: "erasure",
        status: "RECEIVED",
      },
    });
  }),

  performErasure: protectedProcedure.mutation(async ({ ctx }) => {
    return eraseUser(ctx.db, ctx.session.userId, { ip: ctx.ip, userAgent: ctx.userAgent });
  }),

  setConsent: protectedProcedure
    .input(z.object({ scope: consentScope, granted: z.boolean(), policyText: z.string().min(10) }))
    .mutation(({ ctx, input }) =>
      recordConsent({
        userId: ctx.session.userId,
        scope: input.scope,
        granted: input.granted,
        language: ctx.locale,
        policyText: input.policyText,
        ip: ctx.ip,
        userAgent: ctx.userAgent,
      })
    ),

  consentHistory: protectedProcedure.query(({ ctx }) =>
    ctx.db.consentRecord.findMany({
      where: { userId: ctx.session.userId },
      orderBy: { createdAt: "desc" },
      take: 100,
    })
  ),

  notificationPreferences: protectedProcedure.query(async ({ ctx }) => {
    const pref = await ctx.db.notificationPreference.findUnique({ where: { userId: ctx.session.userId } });
    return pref ?? { email: true, sms: true, whatsapp: true, push: false, marketing: false };
  }),

  setNotificationPreferences: protectedProcedure
    .input(z.object({ email: z.boolean().optional(), sms: z.boolean().optional(), whatsapp: z.boolean().optional(), push: z.boolean().optional(), marketing: z.boolean().optional() }))
    .mutation(({ ctx, input }) =>
      ctx.db.notificationPreference.upsert({
        where: { userId: ctx.session.userId },
        create: { userId: ctx.session.userId, ...input },
        update: input,
      })
    ),
});
