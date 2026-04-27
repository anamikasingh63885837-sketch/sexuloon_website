import type { PrismaClient } from "@prisma/client";
import { TRPCError } from "@trpc/server";

export type CartLineInput = {
  productId: string;
  variantId: string;
  qty: number;
  unitPriceINRPaise: number;
  gstRate: number;
};

export type PriceBreakdown = {
  subtotalPaise: number;
  discountPaise: number;
  shippingPaise: number;
  codFeePaise: number;
  taxPaise: number;
  totalPaise: number;
  appliedCouponCode?: string;
  perLine: { variantId: string; lineTotalPaise: number }[];
};

const COD_FEE_PAISE = 4900; // ₹49
const FREE_SHIPPING_THRESHOLD_PAISE = 99900; // ₹999
const STANDARD_SHIPPING_PAISE = 4900; // ₹49
const EXPRESS_SHIPPING_PAISE = 7900; // ₹79

export async function priceCart(
  db: PrismaClient,
  input: {
    lines: CartLineInput[];
    couponCode?: string | null;
    paymentMethod?: "UPI" | "CARD" | "COD" | "PAYLATER";
    deliveryTier?: "standard" | "express" | "weekend";
    userId?: string | null;
  }
): Promise<PriceBreakdown> {
  if (input.lines.length === 0) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Empty cart." });
  }

  let subtotal = 0;
  const perLine: PriceBreakdown["perLine"] = [];
  for (const l of input.lines) {
    if (l.qty <= 0) throw new TRPCError({ code: "BAD_REQUEST", message: "Bad qty." });
    const lineTotal = l.unitPriceINRPaise * l.qty;
    subtotal += lineTotal;
    perLine.push({ variantId: l.variantId, lineTotalPaise: lineTotal });
  }

  let discountPaise = 0;
  let appliedCouponCode: string | undefined;

  if (input.couponCode) {
    const code = input.couponCode.toUpperCase();
    const coupon = await db.coupon.findFirst({
      where: {
        code,
        isActive: true,
        deletedAt: null,
        validFrom: { lte: new Date() },
        validUntil: { gte: new Date() },
      },
    });
    if (!coupon) throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid coupon." });
    if (coupon.maxRedemptions && coupon.redemptions >= coupon.maxRedemptions) {
      throw new TRPCError({ code: "BAD_REQUEST", message: "Coupon exhausted." });
    }
    if (subtotal < coupon.minSubtotalPaise) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "Cart below coupon minimum.",
      });
    }
    if (coupon.firstOrderOnly && input.userId) {
      const hasPaid = await db.order.count({
        where: { userId: input.userId, paymentStatus: "CAPTURED" },
      });
      if (hasPaid > 0) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Coupon for first order only." });
      }
    }
    if (coupon.appliesToProductIds.length > 0) {
      const eligibleSubtotal = input.lines
        .filter((l) => coupon.appliesToProductIds.includes(l.productId))
        .reduce((s, l) => s + l.unitPriceINRPaise * l.qty, 0);
      if (eligibleSubtotal === 0) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Coupon not applicable." });
      }
    }
    if (coupon.type === "PERCENT") {
      discountPaise = Math.floor((subtotal * coupon.percent) / 100);
    } else if (coupon.type === "FLAT") {
      discountPaise = coupon.valuePaise;
    }
    if (coupon.maxDiscountPaise) {
      discountPaise = Math.min(discountPaise, coupon.maxDiscountPaise);
    }
    discountPaise = Math.min(discountPaise, subtotal);
    appliedCouponCode = code;
  }

  const afterDiscount = subtotal - discountPaise;

  // GST: simple weighted-average across lines (each line carries its own gstRate).
  // Treats Indian B2C as inclusive — we present total inclusive of GST and report taxPaise.
  // For Ayurveda: 12% by default; supplements: 18%.
  let taxPaise = 0;
  for (const l of input.lines) {
    const lineGross = l.unitPriceINRPaise * l.qty;
    const lineNet = Math.round(lineGross / (1 + l.gstRate / 100));
    taxPaise += lineGross - lineNet;
  }
  const proRataDiscountTax = Math.round((discountPaise / Math.max(subtotal, 1)) * taxPaise);
  taxPaise = Math.max(0, taxPaise - proRataDiscountTax);

  // Shipping
  let shippingPaise = 0;
  if (input.deliveryTier === "express") {
    shippingPaise = EXPRESS_SHIPPING_PAISE;
  } else if (afterDiscount < FREE_SHIPPING_THRESHOLD_PAISE) {
    shippingPaise = STANDARD_SHIPPING_PAISE;
  }
  if (afterDiscount >= FREE_SHIPPING_THRESHOLD_PAISE && input.deliveryTier !== "express") {
    shippingPaise = 0;
  }

  // COD fee
  const codFeePaise = input.paymentMethod === "COD" ? COD_FEE_PAISE : 0;

  const totalPaise = afterDiscount + shippingPaise + codFeePaise;

  return {
    subtotalPaise: subtotal,
    discountPaise,
    shippingPaise,
    codFeePaise,
    taxPaise,
    totalPaise,
    appliedCouponCode,
    perLine,
  };
}
