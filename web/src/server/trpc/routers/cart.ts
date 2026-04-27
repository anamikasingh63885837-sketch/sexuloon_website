import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { router, publicProcedure, protectedProcedure } from "../trpc";

async function findOrCreateCart(ctx: { db: typeof import("../../db").db; session: { userId: string } | null }, guestToken?: string | null) {
  if (ctx.session) {
    let c = await ctx.db.cart.findFirst({
      where: { userId: ctx.session.userId, deletedAt: null },
      orderBy: { updatedAt: "desc" },
    });
    if (!c) c = await ctx.db.cart.create({ data: { userId: ctx.session.userId } });
    return c;
  }
  if (guestToken) {
    const c = await ctx.db.cart.findUnique({ where: { guestToken } });
    if (c && !c.deletedAt) return c;
  }
  // Create guest cart with a fresh token
  return ctx.db.cart.create({
    data: { guestToken: crypto.randomUUID() },
  });
}

export const cartRouter = router({
  get: publicProcedure
    .input(z.object({ guestToken: z.string().optional() }).optional())
    .query(async ({ ctx, input }) => {
      const cart = await findOrCreateCart(ctx, input?.guestToken);
      const items = await ctx.db.cartItem.findMany({
        where: { cartId: cart.id },
        include: { product: true, variant: true },
      });
      return { cart, items };
    }),

  addItem: publicProcedure
    .input(
      z.object({
        guestToken: z.string().optional(),
        variantId: z.string(),
        qty: z.number().int().min(1).max(10),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const cart = await findOrCreateCart(ctx, input.guestToken);
      const variant = await ctx.db.productVariant.findUnique({
        where: { id: input.variantId },
        include: { product: true },
      });
      if (!variant || !variant.isActive || !variant.product.isActive) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Variant unavailable." });
      }
      const existing = await ctx.db.cartItem.findUnique({
        where: { cartId_variantId: { cartId: cart.id, variantId: variant.id } },
      });
      if (existing) {
        await ctx.db.cartItem.update({
          where: { id: existing.id },
          data: { qty: Math.min(10, existing.qty + input.qty) },
        });
      } else {
        await ctx.db.cartItem.create({
          data: {
            cartId: cart.id,
            productId: variant.productId,
            variantId: variant.id,
            qty: input.qty,
            unitPriceINRPaise: variant.priceINRPaise,
          },
        });
      }
      return { cartId: cart.id, guestToken: cart.guestToken };
    }),

  setQty: publicProcedure
    .input(z.object({ cartItemId: z.string(), qty: z.number().int().min(0).max(10) }))
    .mutation(async ({ ctx, input }) => {
      if (input.qty === 0) {
        await ctx.db.cartItem.delete({ where: { id: input.cartItemId } });
        return { ok: true };
      }
      await ctx.db.cartItem.update({
        where: { id: input.cartItemId },
        data: { qty: input.qty },
      });
      return { ok: true };
    }),

  applyCoupon: publicProcedure
    .input(z.object({ cartId: z.string(), code: z.string().min(2).max(20) }))
    .mutation(async ({ ctx, input }) => {
      const code = input.code.toUpperCase();
      const coupon = await ctx.db.coupon.findFirst({
        where: { code, isActive: true, deletedAt: null },
      });
      if (!coupon) throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid coupon." });
      await ctx.db.cart.update({
        where: { id: input.cartId },
        data: { couponCode: code },
      });
      return { ok: true, code };
    }),

  clear: protectedProcedure.mutation(async ({ ctx }) => {
    const carts = await ctx.db.cart.findMany({
      where: { userId: ctx.session.userId, deletedAt: null },
    });
    for (const c of carts) {
      await ctx.db.cartItem.deleteMany({ where: { cartId: c.id } });
    }
    return { ok: true };
  }),
});
