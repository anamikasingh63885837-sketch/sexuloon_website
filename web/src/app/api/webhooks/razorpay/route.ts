import type { NextRequest } from "next/server";
import { db } from "@/server/db";
import { verifyWebhookSignature } from "@/server/services/razorpay";
import { transitionOrder } from "@/server/services/orders";
import { logger } from "@/server/logger";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const raw = await req.text();
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  if (!verifyWebhookSignature(raw, signature)) {
    return new Response("invalid signature", { status: 401 });
  }
  const event = JSON.parse(raw) as { event: string; payload: { payment?: { entity?: { id: string; order_id: string; status: string } } } };
  const externalId = event.payload.payment?.entity?.id ?? `${event.event}-${Date.now()}`;

  // Idempotency
  const existing = await db.webhookEvent.findUnique({
    where: { source_externalId: { source: "razorpay", externalId } },
  });
  if (existing?.processedAt) return new Response("ok", { status: 200 });

  await db.webhookEvent.upsert({
    where: { source_externalId: { source: "razorpay", externalId } },
    create: { source: "razorpay", externalId, topic: event.event, payload: event as object, signature },
    update: {},
  });

  try {
    if (event.event === "payment.captured") {
      const e = event.payload.payment?.entity;
      if (!e) throw new Error("missing payment entity");
      const payment = await db.payment.findFirst({ where: { razorpayOrderId: e.order_id } });
      if (payment) {
        await db.payment.update({
          where: { id: payment.id },
          data: { status: "CAPTURED", razorpayPaymentId: e.id },
        });
        await db.order.update({
          where: { id: payment.orderId },
          data: { paymentStatus: "CAPTURED" },
        });
        await transitionOrder(db, { orderId: payment.orderId, to: "CONFIRMED" });
      }
    } else if (event.event === "payment.failed") {
      const e = event.payload.payment?.entity;
      if (e) {
        const payment = await db.payment.findFirst({ where: { razorpayOrderId: e.order_id } });
        if (payment) {
          await db.payment.update({
            where: { id: payment.id },
            data: { status: "FAILED", failureReason: e.status },
          });
        }
      }
    }
    await db.webhookEvent.update({
      where: { source_externalId: { source: "razorpay", externalId } },
      data: { processedAt: new Date() },
    });
    return new Response("ok", { status: 200 });
  } catch (err) {
    logger.error({ err, externalId }, "razorpay.webhook.failed");
    await db.webhookEvent.update({
      where: { source_externalId: { source: "razorpay", externalId } },
      data: { errorMessage: (err as Error).message },
    });
    return new Response("error", { status: 500 });
  }
}
