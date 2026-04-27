import { db } from "../db";
import { decryptPII } from "../services/encryption";
import { sendEmail, sendWhatsApp } from "../services/notifications";
import { releaseExpiredReservations } from "../services/inventory";
import { dispatchPreChargeAlerts, processDueSubscriptions } from "../services/subscriptions";
import { logger } from "../logger";

/** Abandoned-cart sweep: AC1 1h, AC2 24h, AC3 72h. */
export async function runAbandonedCart() {
  const horizons = [
    { hours: 1, template: "abandoned.ac1" },
    { hours: 24, template: "abandoned.ac2" },
    { hours: 72, template: "abandoned.ac3" },
  ];
  for (const h of horizons) {
    const cutoff = new Date(Date.now() - h.hours * 3600 * 1000);
    const carts = await db.cart.findMany({
      where: {
        userId: { not: null },
        abandonedAt: { lte: cutoff },
        deletedAt: null,
        items: { some: {} },
      },
      include: { user: true },
      take: 200,
    });
    for (const cart of carts) {
      if (!cart.user?.email) continue;
      const email = decryptPII(cart.user.email);
      await sendEmail({ to: email, userId: cart.user.id, templateKey: h.template });
    }
  }
}

/** Refill reminder: 7 days before pack ends, then 1 day before. */
export async function runRefillReminders() {
  const r1cutoff = new Date(Date.now() + 7 * 24 * 3600 * 1000);
  const r2cutoff = new Date(Date.now() + 24 * 3600 * 1000);

  for (const { range, template } of [
    { range: r1cutoff, template: "refill.r1" },
    { range: r2cutoff, template: "refill.r2" },
  ]) {
    const due = await db.subscription.findMany({
      where: { status: "ACTIVE", nextChargeAt: { lte: range, gt: new Date() } },
      include: { user: true },
      take: 200,
    });
    for (const s of due) {
      if (!s.user.phone) continue;
      const phone = decryptPII(s.user.phone);
      await sendWhatsApp({ to: phone, userId: s.user.id, templateKey: template, vars: { date: s.nextChargeAt?.toISOString() } });
    }
  }
}

/** Consult follow-up: Day 14 + Day 45 nudges by order delivered date. */
export async function runConsultFollowUps() {
  const now = Date.now();
  const day14start = new Date(now - 14 * 24 * 3600 * 1000);
  const day14end = new Date(now - 13 * 24 * 3600 * 1000);
  const orders = await db.order.findMany({
    where: { status: "DELIVERED", deliveredAt: { gte: day14start, lt: day14end } },
    include: { user: true },
    take: 500,
  });
  for (const o of orders) {
    if (!o.user.phone) continue;
    const phone = decryptPII(o.user.phone);
    await sendWhatsApp({ to: phone, userId: o.user.id, templateKey: "post.p4" });
  }
}

export async function runReleaseInventory() {
  return releaseExpiredReservations(db);
}

export async function runSubscriptionsPrecharge() {
  return dispatchPreChargeAlerts(db);
}

export async function runSubscriptionsProcess() {
  return processDueSubscriptions(db);
}

export async function runSitemapRebuild() {
  // Next.js generates sitemap.xml on demand from app/sitemap.ts. This job is for
  // pinging Google with the updated URL set after big content changes.
  logger.info("sitemap.rebuild.noop");
}
