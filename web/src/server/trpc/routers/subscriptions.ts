import { z } from "zod";
import { router, protectedProcedure } from "../trpc";
import { pauseSubscription, resumeSubscription, cancelSubscription } from "../../services/subscriptions";

export const subscriptionsRouter = router({
  list: protectedProcedure.query(async ({ ctx }) =>
    ctx.db.subscription.findMany({
      where: { userId: ctx.session.userId },
      include: { product: true },
      orderBy: { createdAt: "desc" },
    })
  ),

  pause: protectedProcedure
    .input(z.object({ subscriptionId: z.string(), resumeOn: z.date().optional() }))
    .mutation(({ ctx, input }) =>
      pauseSubscription(ctx.db, {
        userId: ctx.session.userId,
        subscriptionId: input.subscriptionId,
        resumeOn: input.resumeOn,
      })
    ),

  resume: protectedProcedure
    .input(z.object({ subscriptionId: z.string() }))
    .mutation(({ ctx, input }) =>
      resumeSubscription(ctx.db, {
        userId: ctx.session.userId,
        subscriptionId: input.subscriptionId,
      })
    ),

  cancel: protectedProcedure
    .input(z.object({ subscriptionId: z.string(), reason: z.string().optional() }))
    .mutation(({ ctx, input }) =>
      cancelSubscription(ctx.db, {
        userId: ctx.session.userId,
        subscriptionId: input.subscriptionId,
        reason: input.reason,
      })
    ),
});
