import { randomInt, createHash } from "crypto";
import { TRPCError } from "@trpc/server";
import { db } from "../db";
import { piiHash, ipHash, safeEqual } from "./encryption";
import { rateLimit } from "./rate-limit";
import { sendSms } from "./notifications";
import { logger } from "../logger";

const OTP_TTL_SEC = 5 * 60;
const RESEND_WINDOW_SEC = 60;

function generateOtp(): string {
  return String(randomInt(100000, 999999));
}

function hashCode(code: string) {
  return createHash("sha256").update(code).digest("hex");
}

function isValidPhoneIN(phone: string) {
  return /^[6-9]\d{9}$/.test(phone);
}

export async function requestOtp(input: {
  phone: string;
  ip?: string | null;
}) {
  if (!isValidPhoneIN(input.phone)) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid Indian mobile number." });
  }
  const phoneH = piiHash(input.phone);

  // Per-phone limit (prevents pummeling a single number)
  const phoneRl = await rateLimit({
    kind: "otp:request:phone",
    subjectHash: phoneH,
    limit: 5,
    windowSec: 60 * 60,
  });
  if (!phoneRl.allowed) throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Try again later." });

  // Per-IP limit (prevents enumeration / abuse)
  const ipH = input.ip ? ipHash(input.ip) ?? "anon" : "anon";
  const ipRl = await rateLimit({
    kind: "otp:request:ip",
    subjectHash: ipH,
    limit: 30,
    windowSec: 60 * 60,
  });
  if (!ipRl.allowed) throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Try again later." });

  // Resend cool-down
  const resendKey = await rateLimit({
    kind: "otp:resend",
    subjectHash: phoneH,
    limit: 1,
    windowSec: RESEND_WINDOW_SEC,
  });
  if (!resendKey.allowed) {
    throw new TRPCError({
      code: "TOO_MANY_REQUESTS",
      message: `Wait ${resendKey.retryAfterSec}s before requesting another code.`,
    });
  }

  const code = generateOtp();
  const codeHash = hashCode(code);
  const expiresAt = new Date(Date.now() + OTP_TTL_SEC * 1000);

  await db.otpCode.create({
    data: {
      channel: "SMS",
      destinationHash: phoneH,
      codeHash,
      expiresAt,
      ipHash: ipHash(input.ip ?? null),
    },
  });

  await sendSms({
    to: input.phone,
    templateKey: "otp",
    vars: { code },
  });

  logger.info({ phoneHash: phoneH }, "otp.request");
  return { ok: true, ttl: OTP_TTL_SEC };
}

export async function verifyOtp(input: { phone: string; code: string; ip?: string | null }) {
  if (!isValidPhoneIN(input.phone)) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid number." });
  }
  if (!/^\d{6}$/.test(input.code)) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid code." });
  }
  const phoneH = piiHash(input.phone);

  // Per-phone verification limit
  const rl = await rateLimit({
    kind: "otp:verify",
    subjectHash: phoneH,
    limit: 10,
    windowSec: 60 * 60,
  });
  if (!rl.allowed) throw new TRPCError({ code: "TOO_MANY_REQUESTS" });

  const otp = await db.otpCode.findFirst({
    where: {
      destinationHash: phoneH,
      consumedAt: null,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: "desc" },
  });

  if (!otp) throw new TRPCError({ code: "UNAUTHORIZED", message: "Code expired or not requested." });

  const expectedHash = hashCode(input.code);
  const ok = safeEqual(otp.codeHash, expectedHash);
  await db.otpCode.update({
    where: { id: otp.id },
    data: { attempts: { increment: 1 }, consumedAt: ok ? new Date() : null },
  });
  if (otp.attempts + 1 >= otp.maxAttempts && !ok) {
    await db.otpCode.update({
      where: { id: otp.id },
      data: { consumedAt: new Date() },
    });
  }
  if (!ok) throw new TRPCError({ code: "UNAUTHORIZED", message: "Wrong code." });
  return { ok: true };
}
