import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { router, publicProcedure, protectedProcedure, adminProcedure } from "../trpc";

export const reviewsRouter = router({
  forProduct: publicProcedure
    .input(z.object({ productId: z.string(), take: z.number().min(1).max(50).default(10) }))
    .query(({ ctx, input }) =>
      ctx.db.review.findMany({
        where: { productId: input.productId, status: "APPROVED", deletedAt: null },
        orderBy: { createdAt: "desc" },
        take: input.take,
        select: {
          id: true,
          rating: true,
          body: true,
          cityDisplay: true,
          ageDisplay: true,
          weeksOnProduct: true,
          isVerifiedBuyer: true,
          createdAt: true,
        },
      })
    ),

  submit: protectedProcedure
    .input(
      z.object({
        productId: z.string(),
        rating: z.number().int().min(1).max(5),
        body: z.string().min(20).max(2000),
        cityDisplay: z.string().max(40).optional(),
        ageDisplay: z.number().int().min(18).max(99).optional(),
        weeksOnProduct: z.number().int().min(1).max(52).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const isVerified = await ctx.db.orderItem.count({
        where: {
          productId: input.productId,
          order: { userId: ctx.session.userId, paymentStatus: "CAPTURED" },
        },
      });
      return ctx.db.review.create({
        data: {
          productId: input.productId,
          userId: ctx.session.userId,
          rating: input.rating,
          body: input.body,
          cityDisplay: input.cityDisplay,
          ageDisplay: input.ageDisplay,
          weeksOnProduct: input.weeksOnProduct,
          isVerifiedBuyer: isVerified > 0,
          status: "PENDING",
        },
      });
    }),

  // -------- admin moderation --------
  pending: adminProcedure.query(({ ctx }) =>
    ctx.db.review.findMany({ where: { status: "PENDING" }, orderBy: { createdAt: "asc" }, take: 50 })
  ),

  decide: adminProcedure
    .input(z.object({ reviewId: z.string(), decision: z.enum(["APPROVED", "REJECTED"]), note: z.string().optional() }))
    .mutation(async ({ ctx, input }) => {
      const review = await ctx.db.review.update({
        where: { id: input.reviewId },
        data: { status: input.decision, moderationNote: input.note },
      });
      if (input.decision === "APPROVED") {
        const stats = await ctx.db.review.aggregate({
          where: { productId: review.productId, status: "APPROVED", deletedAt: null },
          _avg: { rating: true },
          _count: true,
        });
        await ctx.db.product.update({
          where: { id: review.productId },
          data: { ratingAvg: stats._avg.rating ?? 0, reviewCount: stats._count },
        });
      }
      return { ok: true };
    }),

  flagForRemoval: adminProcedure
    .input(z.object({ reviewId: z.string(), reason: z.string().max(200) }))
    .mutation(({ ctx, input }) =>
      ctx.db.review.update({
        where: { id: input.reviewId },
        data: { deletedAt: new Date(), moderationNote: input.reason },
      })
    ),
});
