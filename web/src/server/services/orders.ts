import type { PrismaClient, OrderStatus } from "@prisma/client";
import { TRPCError } from "@trpc/server";

/**
 * Order state machine. Transitions are validated in code, not in the DB,
 * so that we can record audit + side-effects (notifications, refunds, inventory) atomically.
 */
const TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  CART: ["PLACED"],
  PLACED: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PACKED", "CANCELLED"],
  PACKED: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["OUT_FOR_DELIVERY", "RETURNED"],
  OUT_FOR_DELIVERY: ["DELIVERED", "RETURNED"],
  DELIVERED: ["RETURNED", "REFUNDED"],
  CANCELLED: ["REFUNDED"],
  RETURNED: ["REFUNDED"],
  REFUNDED: [],
};

export class OrderStateError extends Error {}

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  return TRANSITIONS[from]?.includes(to) ?? false;
}

export async function transitionOrder(
  db: PrismaClient,
  input: {
    orderId: string;
    to: OrderStatus;
    reason?: string;
    actorUserId?: string | null;
  }
) {
  return db.$transaction(async (tx) => {
    const order = await tx.order.findUnique({ where: { id: input.orderId } });
    if (!order) throw new TRPCError({ code: "NOT_FOUND" });
    if (!canTransition(order.status, input.to)) {
      throw new TRPCError({
        code: "PRECONDITION_FAILED",
        message: `Cannot move ${order.status} → ${input.to}`,
      });
    }
    const stamp: Partial<Record<keyof typeof order, Date | string>> = { status: input.to };
    const now = new Date();
    if (input.to === "CONFIRMED") stamp.confirmedAt = now;
    if (input.to === "PACKED") stamp.packedAt = now;
    if (input.to === "SHIPPED") stamp.shippedAt = now;
    if (input.to === "DELIVERED") stamp.deliveredAt = now;
    if (input.to === "CANCELLED") {
      stamp.cancelledAt = now;
      if (input.reason) stamp.cancellationReason = input.reason;
    }
    return tx.order.update({
      where: { id: order.id },
      data: stamp as Record<string, unknown>,
    });
  });
}

export function shortPublicId() {
  // 8-char base32-ish. Shown to user. Not guessable in any practical sense.
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  let s = "";
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  for (const b of bytes) s += alphabet[b % alphabet.length];
  return s;
}
