import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { router, protectedProcedure } from "../trpc";
import { transitionOrder } from "../../services/orders";
import { releaseReservationsForOrder } from "../../services/inventory";

export const ordersRouter = router({
  list: protectedProcedure
    .input(z.object({ take: z.number().min(1).max(50).default(20) }).optional())
    .query(async ({ ctx, input }) => {
      return ctx.db.order.findMany({
        where: { userId: ctx.session.userId, deletedAt: null },
        orderBy: { placedAt: "desc" },
        take: input?.take ?? 20,
        include: { items: true, shipments: true },
      });
    }),

  byPublicId: protectedProcedure
    .input(z.object({ publicId: z.string().min(6).max(20) }))
    .query(async ({ ctx, input }) => {
      const order = await ctx.db.order.findUnique({
        where: { publicId: input.publicId },
        include: { items: true, shipments: true, payments: true },
      });
      if (!order || order.userId !== ctx.session.userId) {
        throw new TRPCError({ code: "NOT_FOUND" });
      }
      return order;
    }),

  cancel: protectedProcedure
    .input(z.object({ orderId: z.string(), reason: z.string().optional() }))
    .mutation(async ({ ctx, input }) => {
      const order = await ctx.db.order.findUnique({ where: { id: input.orderId } });
      if (!order || order.userId !== ctx.session.userId) {
        throw new TRPCError({ code: "NOT_FOUND" });
      }
      const updated = await transitionOrder(ctx.db, {
        orderId: input.orderId,
        to: "CANCELLED",
        reason: input.reason,
        actorUserId: ctx.session.userId,
      });
      await releaseReservationsForOrder(ctx.db, input.orderId, "cancellation");
      return updated;
    }),
});
