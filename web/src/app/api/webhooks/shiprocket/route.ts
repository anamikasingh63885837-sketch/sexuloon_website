import type { NextRequest } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { db } from "@/server/db";
import { transitionOrder } from "@/server/services/orders";
import { logger } from "@/server/logger";

export const dynamic = "force-dynamic";

function verify(rawBody: string, signature: string | null): boolean {
  const secret = process.env.SHIPROCKET_WEBHOOK_SECRET;
  if (!secret || !signature) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

const EVENT_TO_SHIPMENT_STATUS: Record<string, "PICKED_UP" | "IN_TRANSIT" | "OUT_FOR_DELIVERY" | "DELIVERED" | "RTO_INITIATED" | "RTO_DELIVERED"> = {
  "Pickup Done": "PICKED_UP",
  "In Transit": "IN_TRANSIT",
  "Out for Delivery": "OUT_FOR_DELIVERY",
  Delivered: "DELIVERED",
  "RTO Initiated": "RTO_INITIATED",
  "RTO Delivered": "RTO_DELIVERED",
};

export async function POST(req: NextRequest) {
  const raw = await req.text();
  const sig = req.headers.get("x-api-signature");
  if (!verify(raw, sig)) return new Response("invalid signature", { status: 401 });

  const event = JSON.parse(raw) as {
    awb: string;
    current_status: string;
    order_id: string;
    timestamp: string;
  };
  const externalId = `${event.awb}:${event.timestamp}`;

  const existing = await db.webhookEvent.findUnique({
    where: { source_externalId: { source: "shiprocket", externalId } },
  });
  if (existing?.processedAt) return new Response("ok");

  await db.webhookEvent.upsert({
    where: { source_externalId: { source: "shiprocket", externalId } },
    create: { source: "shiprocket", externalId, topic: event.current_status, payload: event as object, signature: sig },
    update: {},
  });

  try {
    const shipment = await db.shipment.findFirst({ where: { awbNumber: event.awb } });
    if (shipment) {
      const newStatus = EVENT_TO_SHIPMENT_STATUS[event.current_status];
      await db.shipment.update({
        where: { id: shipment.id },
        data: {
          status: newStatus ?? shipment.status,
          rawEvents: { push: event as object },
          deliveredAt: event.current_status === "Delivered" ? new Date(event.timestamp) : shipment.deliveredAt,
        },
      });
      if (event.current_status === "Out for Delivery") {
        await transitionOrder(db, { orderId: shipment.orderId, to: "OUT_FOR_DELIVERY" });
      }
      if (event.current_status === "Delivered") {
        await transitionOrder(db, { orderId: shipment.orderId, to: "DELIVERED" });
      }
    }
    await db.webhookEvent.update({
      where: { source_externalId: { source: "shiprocket", externalId } },
      data: { processedAt: new Date() },
    });
    return new Response("ok");
  } catch (err) {
    logger.error({ err, externalId }, "shiprocket.webhook.failed");
    await db.webhookEvent.update({
      where: { source_externalId: { source: "shiprocket", externalId } },
      data: { errorMessage: (err as Error).message },
    });
    return new Response("error", { status: 500 });
  }
}
