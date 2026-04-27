import Razorpay from "razorpay";
import { createHmac, timingSafeEqual } from "crypto";
import { logger } from "../logger";

const keyId = process.env.RAZORPAY_KEY_ID;
const keySecret = process.env.RAZORPAY_KEY_SECRET;

const client = keyId && keySecret ? new Razorpay({ key_id: keyId, key_secret: keySecret }) : null;

export async function createRazorpayOrder(input: {
  amountPaise: number;
  receipt: string;
  notes?: Record<string, string>;
}) {
  if (!client) {
    logger.warn("razorpay.dev_mode_no_keys");
    return { id: `dev_order_${Date.now()}`, amount: input.amountPaise, currency: "INR" };
  }
  return client.orders.create({
    amount: input.amountPaise,
    currency: "INR",
    receipt: input.receipt,
    notes: input.notes,
    payment_capture: true,
  });
}

export function verifyPaymentSignature(input: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}): boolean {
  if (!keySecret) return false;
  const expected = createHmac("sha256", keySecret)
    .update(`${input.razorpayOrderId}|${input.razorpayPaymentId}`)
    .digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(input.razorpaySignature);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function verifyWebhookSignature(rawBody: string, signature: string): boolean {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function createRazorpaySubscription(input: {
  planId: string;
  totalCount: number;
  customerNotify: 1 | 0;
  notes?: Record<string, string>;
}) {
  if (!client) {
    return { id: `dev_sub_${Date.now()}`, status: "active" };
  }
  return client.subscriptions.create({
    plan_id: input.planId,
    total_count: input.totalCount,
    customer_notify: input.customerNotify,
    notes: input.notes,
  });
}
