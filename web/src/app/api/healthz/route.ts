import { db } from "@/server/db";
import { redis } from "@/server/redis";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const startedAt = Date.now();

export async function GET() {
  const checks: Record<string, "ok" | "fail"> = {};
  const errors: Record<string, string> = {};

  try {
    await db.$queryRaw`SELECT 1`;
    checks.db = "ok";
  } catch (e) {
    checks.db = "fail";
    errors.db = (e as Error).message;
  }

  try {
    await redis.ping();
    checks.redis = "ok";
  } catch (e) {
    checks.redis = "fail";
    errors.redis = (e as Error).message;
  }

  const ok = Object.values(checks).every((v) => v === "ok");
  return new Response(
    JSON.stringify({
      ok,
      version: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "dev",
      uptimeSec: Math.round((Date.now() - startedAt) / 1000),
      checks,
      ...(Object.keys(errors).length ? { errors } : {}),
    }),
    {
      status: ok ? 200 : 503,
      headers: { "content-type": "application/json", "cache-control": "no-store" },
    }
  );
}
