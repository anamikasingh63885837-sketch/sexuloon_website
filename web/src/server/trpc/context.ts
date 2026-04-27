import type { NextRequest } from "next/server";
import { db } from "../db";
import { redis } from "../redis";
import { verifyAccess } from "../services/jwt";

export type SessionContext = {
  userId: string;
  role: string;
  sid: string;
};

export type Context = {
  db: typeof db;
  redis: typeof redis;
  ip: string | null;
  userAgent: string | null;
  session: SessionContext | null;
  locale: string;
};

function getIp(req: NextRequest): string | null {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0]?.trim() ?? null;
  return req.headers.get("x-real-ip") ?? null;
}

export async function createContext(req: NextRequest): Promise<Context> {
  const auth = req.headers.get("authorization");
  let session: SessionContext | null = null;
  if (auth?.startsWith("Bearer ")) {
    const token = auth.slice(7);
    const claims = await verifyAccess(token);
    if (claims) {
      session = { userId: claims.sub, role: claims.role, sid: claims.sid };
    }
  }
  return {
    db,
    redis,
    ip: getIp(req),
    userAgent: req.headers.get("user-agent"),
    session,
    locale: req.headers.get("x-locale") ?? "en",
  };
}
