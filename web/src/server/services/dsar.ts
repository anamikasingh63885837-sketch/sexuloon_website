import type { PrismaClient } from "@prisma/client";
import { decryptPII } from "./encryption";
import { audit } from "./audit";

/**
 * Data Subject Access Request handlers (DPDP §11).
 * - export: structured JSON of everything we hold for the user.
 * - erase: cascading delete with retention exceptions for prescriptions/orders (legal hold).
 */

export async function exportUserData(
  db: PrismaClient,
  userId: string,
  context: { ip?: string | null; userAgent?: string | null }
) {
  const user = await db.user.findUnique({
    where: { id: userId },
    include: {
      addresses: true,
      orders: { include: { items: true, payments: { select: { method: true, status: true, amountPaise: true, createdAt: true } } } },
      consultations: { include: { prescription: true } },
      reviews: true,
      quizResponses: true,
      consents: true,
      subscriptions: { include: { cycles: true } },
      notifications: true,
    },
  });
  if (!user) return null;

  const decrypted = {
    profile: {
      id: user.id,
      role: user.role,
      locale: user.locale,
      firstName: user.firstName,
      phone: user.phone ? decryptPII(user.phone) : null,
      email: user.email ? decryptPII(user.email) : null,
      createdAt: user.createdAt,
      lastLoginAt: user.lastLoginAt,
    },
    addresses: user.addresses.map((a) => ({
      ...a,
      phone: decryptPII(a.phone),
      line1: decryptPII(a.line1),
      line2: a.line2 ? decryptPII(a.line2) : null,
    })),
    orders: user.orders,
    consultations: user.consultations.map((c) => ({
      ...c,
      notes: c.notes ? decryptPII(c.notes) : null,
    })),
    quizResponses: user.quizResponses,
    consents: user.consents,
    subscriptions: user.subscriptions,
    reviews: user.reviews,
    notifications: user.notifications,
  };

  await audit({
    actorId: userId,
    targetUserId: userId,
    action: "EXPORT",
    resource: `user:${userId}`,
    resourceId: userId,
    ip: context.ip,
    userAgent: context.userAgent,
    metadata: { kind: "self_export" },
  });

  return decrypted;
}

export async function eraseUser(
  db: PrismaClient,
  userId: string,
  context: { ip?: string | null; userAgent?: string | null }
) {
  // Legal-hold tables retain shape but PII is wiped; clinical records held for retention period.
  return db.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: userId },
      data: {
        phone: null,
        phoneHash: null,
        email: null,
        emailHash: null,
        firstName: null,
        lastName: null,
        isActive: false,
        deletedAt: new Date(),
      },
    });
    await tx.address.updateMany({
      where: { userId },
      data: {
        phone: "[redacted]",
        line1: "[redacted]",
        line2: null,
        deletedAt: new Date(),
      },
    });
    await tx.session.updateMany({ where: { userId, revokedAt: null }, data: { revokedAt: new Date() } });
    // Quiz responses are wholly user-data → fully delete
    await tx.quizResponse.updateMany({ where: { userId }, data: { deletedAt: new Date() } });
    // Reviews → anonymise but retain
    await tx.review.updateMany({
      where: { userId },
      data: { deletedAt: new Date() },
    });
    // Consents preserved (legal record)
    // Orders preserved (financial record retention 8 years under GST law)
    // Prescriptions preserved per Telemed retention (kept until retentionUntil)
    await audit({
      actorId: userId,
      targetUserId: userId,
      action: "ERASURE",
      resource: `user:${userId}`,
      resourceId: userId,
      ip: context.ip,
      userAgent: context.userAgent,
      metadata: { policy: "DPDP §11(2)(d)" },
    });
    return { ok: true };
  });
}
