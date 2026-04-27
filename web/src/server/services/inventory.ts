import type { PrismaClient } from "@prisma/client";
import { TRPCError } from "@trpc/server";

const RESERVATION_TTL_MIN = 15;

/**
 * Atomically reserve stock for a cart. Uses transaction with row locks via
 * SELECT ... FOR UPDATE to prevent oversell on concurrent checkouts.
 *
 * Returns the reservation ids; throws on insufficient stock.
 */
export async function reserveStock(
  db: PrismaClient,
  input: {
    cartId: string;
    items: { variantId: string; qty: number }[];
  }
) {
  if (input.items.length === 0) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Nothing to reserve." });
  }

  return db.$transaction(async (tx) => {
    const reservationIds: string[] = [];
    const expiresAt = new Date(Date.now() + RESERVATION_TTL_MIN * 60 * 1000);

    for (const item of input.items) {
      // Lock row
      const rows = await tx.$queryRaw<{ id: string; on_hand: number; reserved: number }[]>`
        SELECT id, "onHand" as on_hand, reserved
        FROM "InventoryItem"
        WHERE "variantId" = ${item.variantId}
        FOR UPDATE
      `;
      const inv = rows[0];
      if (!inv) {
        throw new TRPCError({ code: "NOT_FOUND", message: `No inventory for ${item.variantId}` });
      }
      const available = inv.on_hand - inv.reserved;
      if (available < item.qty) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Insufficient stock — please reduce quantity or come back tomorrow.",
        });
      }

      await tx.inventoryItem.update({
        where: { id: inv.id },
        data: { reserved: { increment: item.qty } },
      });

      const reservation = await tx.inventoryReservation.create({
        data: {
          inventoryItemId: inv.id,
          cartId: input.cartId,
          qty: item.qty,
          status: "HELD",
          expiresAt,
        },
      });
      reservationIds.push(reservation.id);
    }

    return { reservationIds, expiresAt };
  });
}

/** Convert HELD reservations into CONFIRMED on order placement. */
export async function confirmReservations(
  db: PrismaClient,
  cartId: string,
  orderId: string
) {
  return db.$transaction(async (tx) => {
    const held = await tx.inventoryReservation.findMany({
      where: { cartId, status: "HELD" },
    });
    for (const r of held) {
      await tx.inventoryReservation.update({
        where: { id: r.id },
        data: { status: "CONFIRMED", orderId },
      });
      await tx.stockMovement.create({
        data: {
          inventoryItemId: r.inventoryItemId,
          delta: -r.qty,
          reason: "order_confirmed",
          reference: orderId,
        },
      });
      await tx.inventoryItem.update({
        where: { id: r.inventoryItemId },
        data: {
          onHand: { decrement: r.qty },
          reserved: { decrement: r.qty },
        },
      });
    }
  });
}

/** Release reservations on cancellation / TTL expiry. Called by worker. */
export async function releaseExpiredReservations(db: PrismaClient) {
  const now = new Date();
  return db.$transaction(async (tx) => {
    const expired = await tx.inventoryReservation.findMany({
      where: { status: "HELD", expiresAt: { lt: now } },
    });
    for (const r of expired) {
      await tx.inventoryReservation.update({
        where: { id: r.id },
        data: { status: "EXPIRED" },
      });
      await tx.inventoryItem.update({
        where: { id: r.inventoryItemId },
        data: { reserved: { decrement: r.qty } },
      });
    }
    return { released: expired.length };
  });
}

export async function releaseReservationsForOrder(
  db: PrismaClient,
  orderId: string,
  reason: "cancellation" | "return"
) {
  return db.$transaction(async (tx) => {
    const items = await tx.inventoryReservation.findMany({
      where: { orderId, status: "CONFIRMED" },
    });
    for (const r of items) {
      await tx.inventoryReservation.update({
        where: { id: r.id },
        data: { status: "RELEASED" },
      });
      await tx.inventoryItem.update({
        where: { id: r.inventoryItemId },
        data: { onHand: { increment: r.qty } },
      });
      await tx.stockMovement.create({
        data: {
          inventoryItemId: r.inventoryItemId,
          delta: r.qty,
          reason,
          reference: orderId,
        },
      });
    }
  });
}
