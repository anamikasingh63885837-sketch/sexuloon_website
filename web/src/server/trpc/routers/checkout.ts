import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { router, protectedProcedure } from "../trpc";
import { priceCart } from "../../services/pricing";
import { reserveStock, confirmReservations } from "../../services/inventory";
import { transitionOrder, shortPublicId } from "../../services/orders";
import { createRazorpayOrder, verifyPaymentSignature } from "../../services/razorpay";
import { audit } from "../../services/audit";
import { recordConsent } from "../../services/consent";
import { encryptPII } from "../../services/encryption";

const paymentMethodSchema = z.enum(["UPI", "CARD", "COD", "PAYLATER"]);
const deliveryTierSchema = z.enum(["standard", "express", "weekend"]);

const addressInputSchema = z.object({
  name: z.string().min(2),
  phone: z.string().regex(/^[6-9]\d{9}$/),
  pincode: z.string().regex(/^\d{6}$/),
  line1: z.string().min(4),
  line2: z.string().optional(),
  city: z.string().min(2),
  state: z.string().min(2),
});

export const checkoutRouter = router({
  quote: protectedProcedure
    .input(
      z.object({
        cartId: z.string(),
        couponCode: z.string().nullish(),
        paymentMethod: paymentMethodSchema.optional(),
        deliveryTier: deliveryTierSchema.optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      const items = await ctx.db.cartItem.findMany({
        where: { cartId: input.cartId },
        include: { product: { select: { gstRate: true, id: true } } },
      });
      if (items.length === 0) throw new TRPCError({ code: "BAD_REQUEST", message: "Empty cart." });
      return priceCart(ctx.db, {
        userId: ctx.session.userId,
        couponCode: input.couponCode ?? null,
        paymentMethod: input.paymentMethod,
        deliveryTier: input.deliveryTier,
        lines: items.map((i) => ({
          productId: i.productId,
          variantId: i.variantId,
          qty: i.qty,
          unitPriceINRPaise: i.unitPriceINRPaise,
          gstRate: i.product.gstRate,
        })),
      });
    }),

  place: protectedProcedure
    .input(
      z.object({
        cartId: z.string(),
        address: addressInputSchema,
        paymentMethod: paymentMethodSchema,
        deliveryTier: deliveryTierSchema,
        couponCode: z.string().nullish(),
        subscribe: z.boolean().default(false),
        telemedConsentText: z.string().min(10),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // 1. Resolve cart
      const cart = await ctx.db.cart.findFirst({
        where: { id: input.cartId, userId: ctx.session.userId, deletedAt: null },
      });
      if (!cart) throw new TRPCError({ code: "NOT_FOUND" });
      const cartItems = await ctx.db.cartItem.findMany({
        where: { cartId: cart.id },
        include: { product: true, variant: true },
      });
      if (cartItems.length === 0) throw new TRPCError({ code: "BAD_REQUEST", message: "Empty cart." });

      // 2. Price
      const breakdown = await priceCart(ctx.db, {
        userId: ctx.session.userId,
        couponCode: input.couponCode ?? cart.couponCode ?? null,
        paymentMethod: input.paymentMethod,
        deliveryTier: input.deliveryTier,
        lines: cartItems.map((i) => ({
          productId: i.productId,
          variantId: i.variantId,
          qty: i.qty,
          unitPriceINRPaise: i.unitPriceINRPaise,
          gstRate: i.product.gstRate,
        })),
      });

      // 3. Reserve stock atomically
      await reserveStock(ctx.db, {
        cartId: cart.id,
        items: cartItems.map((i) => ({ variantId: i.variantId, qty: i.qty })),
      });

      // 4. Persist address (encrypted columns) + order
      const address = await ctx.db.address.create({
        data: {
          userId: ctx.session.userId,
          type: "SHIPPING",
          name: input.address.name,
          phone: encryptPII(input.address.phone),
          line1: encryptPII(input.address.line1),
          line2: input.address.line2 ? encryptPII(input.address.line2) : null,
          city: input.address.city,
          state: input.address.state,
          pincode: input.address.pincode,
        },
      });

      const order = await ctx.db.order.create({
        data: {
          publicId: shortPublicId(),
          userId: ctx.session.userId,
          status: "PLACED",
          paymentMethod: input.paymentMethod,
          paymentStatus: input.paymentMethod === "COD" ? "PENDING" : "PENDING",
          shippingAddressId: address.id,
          billingAddressId: address.id,
          subtotalPaise: breakdown.subtotalPaise,
          discountPaise: breakdown.discountPaise,
          shippingPaise: breakdown.shippingPaise,
          codFeePaise: breakdown.codFeePaise,
          taxPaise: breakdown.taxPaise,
          totalPaise: breakdown.totalPaise,
          couponCode: breakdown.appliedCouponCode,
          items: {
            create: cartItems.map((i) => ({
              productId: i.productId,
              variantId: i.variantId,
              productNameSnap: i.product.name,
              variantSkuSnap: i.variant.sku,
              qty: i.qty,
              unitPriceINRPaise: i.unitPriceINRPaise,
              totalPaise: i.unitPriceINRPaise * i.qty,
            })),
          },
        },
      });

      // 5. Confirm reservations against the order
      await confirmReservations(ctx.db, cart.id, order.id);

      // 6. Capture telemed/data consent (DPDP)
      await recordConsent({
        userId: ctx.session.userId,
        scope: "TELEMEDICINE",
        granted: true,
        language: ctx.locale,
        policyText: input.telemedConsentText,
        ip: ctx.ip,
        userAgent: ctx.userAgent,
      });

      // 7. Razorpay order for non-COD
      let razorpayOrderId: string | undefined;
      if (input.paymentMethod !== "COD") {
        const rp = await createRazorpayOrder({
          amountPaise: breakdown.totalPaise,
          receipt: order.publicId,
          notes: { orderId: order.id },
        });
        razorpayOrderId = rp.id;
        await ctx.db.payment.create({
          data: {
            orderId: order.id,
            method: input.paymentMethod,
            amountPaise: breakdown.totalPaise,
            razorpayOrderId,
          },
        });
      } else {
        // COD: confirm immediately at placement
        await transitionOrder(ctx.db, {
          orderId: order.id,
          to: "CONFIRMED",
          actorUserId: ctx.session.userId,
        });
      }

      // 8. Empty cart
      await ctx.db.cartItem.deleteMany({ where: { cartId: cart.id } });

      await audit({
        actorId: ctx.session.userId,
        action: "PII_WRITE",
        resource: `order:${order.id}`,
        resourceId: order.id,
        ip: ctx.ip,
        userAgent: ctx.userAgent,
        metadata: { method: input.paymentMethod, totalPaise: breakdown.totalPaise },
      });

      return {
        orderId: order.id,
        publicId: order.publicId,
        razorpayOrderId,
        amountPaise: breakdown.totalPaise,
        paymentMethod: input.paymentMethod,
      };
    }),

  capture: protectedProcedure
    .input(
      z.object({
        orderId: z.string(),
        razorpayOrderId: z.string(),
        razorpayPaymentId: z.string(),
        razorpaySignature: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const ok = verifyPaymentSignature({
        razorpayOrderId: input.razorpayOrderId,
        razorpayPaymentId: input.razorpayPaymentId,
        razorpaySignature: input.razorpaySignature,
      });
      if (!ok) throw new TRPCError({ code: "BAD_REQUEST", message: "Bad signature." });

      const payment = await ctx.db.payment.findFirst({
        where: { orderId: input.orderId, razorpayOrderId: input.razorpayOrderId },
      });
      if (!payment) throw new TRPCError({ code: "NOT_FOUND" });

      await ctx.db.payment.update({
        where: { id: payment.id },
        data: {
          status: "CAPTURED",
          razorpayPaymentId: input.razorpayPaymentId,
          razorpaySignature: input.razorpaySignature,
        },
      });
      await ctx.db.order.update({
        where: { id: input.orderId },
        data: { paymentStatus: "CAPTURED" },
      });
      await transitionOrder(ctx.db, {
        orderId: input.orderId,
        to: "CONFIRMED",
        actorUserId: ctx.session.userId,
      });

      return { ok: true };
    }),
});
