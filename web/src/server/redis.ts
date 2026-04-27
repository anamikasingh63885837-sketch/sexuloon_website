import IORedis from "ioredis";

const globalForRedis = globalThis as unknown as { redis?: IORedis };

export const redis =
  globalForRedis.redis ??
  new IORedis(process.env.REDIS_URL ?? "redis://localhost:6379", {
    maxRetriesPerRequest: null,
    enableReadyCheck: true,
    lazyConnect: false,
  });

if (process.env.NODE_ENV !== "production") globalForRedis.redis = redis;

export const cacheKeys = {
  product: (slug: string) => `cache:product:${slug}`,
  productList: (concern: string) => `cache:concern:${concern}`,
  doctorAvailability: (doctorId: string, date: string) =>
    `cache:availability:${doctorId}:${date}`,
  pincodeServiceability: (pin: string) => `cache:pincode:${pin}`,
  rateLimit: (kind: string, subject: string) => `rl:${kind}:${subject}`,
} as const;

export async function withCache<T>(
  key: string,
  ttlSeconds: number,
  loader: () => Promise<T>
): Promise<T> {
  const cached = await redis.get(key);
  if (cached) {
    try {
      return JSON.parse(cached) as T;
    } catch {
      // fall through
    }
  }
  const fresh = await loader();
  await redis.set(key, JSON.stringify(fresh), "EX", ttlSeconds);
  return fresh;
}

export async function invalidate(...keys: string[]) {
  if (keys.length === 0) return;
  await redis.del(...keys);
}
