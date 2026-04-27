import { createCipheriv, createDecipheriv, randomBytes, createHmac, timingSafeEqual } from "crypto";

const ALGO = "aes-256-gcm";
const KEY = (() => {
  const k = process.env.PII_ENCRYPTION_KEY;
  if (!k) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("PII_ENCRYPTION_KEY is required in production");
    }
    return Buffer.alloc(32, 0); // dev fallback only — never use in prod
  }
  const buf = Buffer.from(k, "base64");
  if (buf.length !== 32) throw new Error("PII_ENCRYPTION_KEY must be 32 bytes (base64)");
  return buf;
})();

/** AES-256-GCM ciphertext format: base64(iv | tag | data) */
export function encryptPII(plaintext: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGO, KEY, iv);
  const enc = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, enc]).toString("base64");
}

export function decryptPII(payload: string): string {
  const buf = Buffer.from(payload, "base64");
  const iv = buf.subarray(0, 12);
  const tag = buf.subarray(12, 28);
  const data = buf.subarray(28);
  const decipher = createDecipheriv(ALGO, KEY, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
}

/** Deterministic, search-safe hash. Use for phoneHash/emailHash unique indexes. */
export function piiHash(value: string): string {
  return createHmac("sha256", KEY).update(value.trim().toLowerCase()).digest("hex");
}

/** Hash an IP/UA for audit logs without storing raw network metadata. */
export function ipHash(value: string | undefined | null): string | null {
  if (!value) return null;
  return createHmac("sha256", KEY).update(value).digest("hex").slice(0, 32);
}

/** Constant-time equality, used to verify OTP / refresh tokens. */
export function safeEqual(a: string, b: string): boolean {
  const A = Buffer.from(a);
  const B = Buffer.from(b);
  if (A.length !== B.length) return false;
  return timingSafeEqual(A, B);
}

export function sha256(value: string): string {
  return createHmac("sha256", "").update(value).digest("hex");
}
