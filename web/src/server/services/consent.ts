import { createHash } from "crypto";
import type { ConsentScope } from "@prisma/client";
import { db } from "../db";
import { ipHash } from "./encryption";

const POLICY_VERSION = "2026-01-01";

export function hashPolicy(text: string) {
  return createHash("sha256").update(text).digest("hex");
}

export async function recordConsent(input: {
  userId: string;
  scope: ConsentScope;
  granted: boolean;
  language?: string;
  policyText: string;
  ip?: string | null;
  userAgent?: string | null;
}) {
  return db.consentRecord.create({
    data: {
      userId: input.userId,
      scope: input.scope,
      action: input.granted ? "GRANTED" : "WITHDRAWN",
      version: POLICY_VERSION,
      language: input.language ?? "en",
      ipHash: ipHash(input.ip ?? null),
      userAgent: input.userAgent ?? null,
      granteeText: input.policyText,
      policyHash: hashPolicy(input.policyText),
    },
  });
}

export async function latestConsent(userId: string, scope: ConsentScope) {
  return db.consentRecord.findFirst({
    where: { userId, scope },
    orderBy: { createdAt: "desc" },
  });
}

export async function hasActiveConsent(userId: string, scope: ConsentScope) {
  const c = await latestConsent(userId, scope);
  return c?.action === "GRANTED";
}
