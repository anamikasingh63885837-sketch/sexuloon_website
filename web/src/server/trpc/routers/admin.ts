import { z } from "zod";
import { router, adminProcedure } from "../trpc";
import { invalidate, cacheKeys } from "../../redis";

export const adminRouter = router({
  recentOrders: adminProcedure.query(({ ctx }) =>
    ctx.db.order.findMany({ orderBy: { placedAt: "desc" }, take: 50, include: { user: { select: { id: true } } } })
  ),

  setOrderStatus: adminProcedure
    .input(z.object({ orderId: z.string(), to: z.enum(["CONFIRMED", "PACKED", "SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]) }))
    .mutation(async ({ ctx, input }) => {
      // delegate to state machine
      const { transitionOrder } = await import("../../services/orders");
      return transitionOrder(ctx.db, { orderId: input.orderId, to: input.to });
    }),

  doctorCreate: adminProcedure
    .input(
      z.object({
        userId: z.string(),
        displayName: z.string().min(2),
        qualifications: z.string().min(2),
        nmcRegNumber: z.string().min(4),
        languages: z.array(z.string()),
        channels: z.array(z.enum(["VIDEO", "VOICE", "CHAT"])),
        bio: z.string().optional(),
        consultFeeINR: z.number().int().min(0).default(0),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db.user.update({ where: { id: input.userId }, data: { role: "DOCTOR" } });
      return ctx.db.doctor.create({ data: input });
    }),

  inventoryAdjust: adminProcedure
    .input(z.object({ inventoryItemId: z.string(), delta: z.number().int(), reason: z.string().min(2) }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.$transaction(async (tx) => {
        await tx.stockMovement.create({
          data: {
            inventoryItemId: input.inventoryItemId,
            delta: input.delta,
            reason: input.reason,
            actorUserId: ctx.session.userId,
          },
        });
        return tx.inventoryItem.update({
          where: { id: input.inventoryItemId },
          data: { onHand: { increment: input.delta } },
        });
      });
    }),

  invalidateProductCache: adminProcedure
    .input(z.object({ slug: z.string(), concern: z.string().optional() }))
    .mutation(async ({ input }) => {
      const keys = [cacheKeys.product(input.slug)];
      if (input.concern) keys.push(cacheKeys.productList(input.concern));
      await invalidate(...keys);
      return { ok: true, cleared: keys.length };
    }),
});
