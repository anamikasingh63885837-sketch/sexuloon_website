import type { AuditAction } from "@prisma/client";
import { db } from "../db";
import { ipHash } from "./encryption";

export async function audit(input: {
  actorId?: string | null;
  targetUserId?: string | null;
  action: AuditAction;
  resource: string;
  resourceId?: string | null;
  ip?: string | null;
  userAgent?: string | null;
  metadata?: Record<string, unknown>;
}) {
  await db.auditLog.create({
    data: {
      actorId: input.actorId ?? null,
      targetUserId: input.targetUserId ?? null,
      action: input.action,
      resource: input.resource,
      resourceId: input.resourceId ?? null,
      ipHash: ipHash(input.ip ?? null),
      userAgent: input.userAgent ?? null,
      metadata: input.metadata ?? undefined,
    },
  });
}
