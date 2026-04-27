import { redis, cacheKeys } from "../redis";

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
};

/**
 * Sliding-window rate limit using Redis INCR + EXPIRE.
 * Subject is hashed in the caller — this fn never sees raw IP/phone.
 */
export async function rateLimit(opts: {
  kind: string;
  subjectHash: string;
  limit: number;
  windowSec: number;
}): Promise<RateLimitResult> {
  const key = cacheKeys.rateLimit(opts.kind, opts.subjectHash);
  const tx = redis.multi();
  tx.incr(key);
  tx.expire(key, opts.windowSec, "NX");
  tx.ttl(key);
  const res = (await tx.exec()) ?? [];
  const count = (res[0]?.[1] as number) ?? 0;
  const ttl = (res[2]?.[1] as number) ?? opts.windowSec;
  if (count > opts.limit) {
    return { allowed: false, remaining: 0, retryAfterSec: Math.max(1, ttl) };
  }
  return { allowed: true, remaining: opts.limit - count, retryAfterSec: ttl };
}
