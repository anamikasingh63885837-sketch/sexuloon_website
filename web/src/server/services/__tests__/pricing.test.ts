import { describe, it, expect, vi } from "vitest";
import { priceCart } from "../pricing";

const dbMock = {
  coupon: {
    findFirst: vi.fn(),
  },
  order: {
    count: vi.fn().mockResolvedValue(0),
  },
} as unknown as Parameters<typeof priceCart>[0];

const baseLine = { productId: "p1", variantId: "v1", qty: 1, unitPriceINRPaise: 149900, gstRate: 12 };

describe("priceCart", () => {
  it("computes subtotal and inclusive GST", async () => {
    const r = await priceCart(dbMock, { lines: [baseLine], paymentMethod: "UPI" });
    expect(r.subtotalPaise).toBe(149900);
    // 12% GST inclusive: 149900 - 149900/1.12 ≈ 16060
    expect(r.taxPaise).toBeGreaterThan(15000);
    expect(r.taxPaise).toBeLessThan(17000);
    expect(r.codFeePaise).toBe(0);
    expect(r.shippingPaise).toBe(0); // free over ₹999
  });

  it("adds COD fee on COD payment", async () => {
    const r = await priceCart(dbMock, { lines: [baseLine], paymentMethod: "COD" });
    expect(r.codFeePaise).toBe(4900);
    expect(r.totalPaise).toBe(r.subtotalPaise + r.codFeePaise);
  });

  it("charges shipping under threshold", async () => {
    const r = await priceCart(dbMock, {
      lines: [{ ...baseLine, unitPriceINRPaise: 39900 }],
      paymentMethod: "UPI",
    });
    expect(r.shippingPaise).toBe(4900);
  });

  it("applies a percent coupon", async () => {
    (dbMock.coupon.findFirst as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      id: "c1",
      code: "FIRST10",
      type: "PERCENT",
      percent: 10,
      valuePaise: 0,
      minSubtotalPaise: 0,
      maxRedemptions: null,
      maxDiscountPaise: null,
      redemptions: 0,
      firstOrderOnly: false,
      appliesToProductIds: [],
      appliesToCategoryIds: [],
      isActive: true,
      validFrom: new Date(0),
      validUntil: new Date(Date.now() + 86400000),
    });
    const r = await priceCart(dbMock, { lines: [baseLine], paymentMethod: "UPI", couponCode: "first10" });
    expect(r.discountPaise).toBe(14990);
    expect(r.appliedCouponCode).toBe("FIRST10");
  });
});
