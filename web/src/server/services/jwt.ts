import { SignJWT, jwtVerify } from "jose";
import { randomBytes, createHmac } from "crypto";

const ACCESS_TTL = 15 * 60; // 15m
const REFRESH_TTL = 60 * 60 * 24 * 30; // 30d

const accessSecret = new TextEncoder().encode(process.env.JWT_ACCESS_SECRET ?? "dev-access-secret");
const refreshSecret = new TextEncoder().encode(process.env.JWT_REFRESH_SECRET ?? "dev-refresh-secret");

export type AccessClaims = { sub: string; role: string; sid: string };
export type RefreshClaims = { sub: string; sid: string };

export async function signAccess(claims: AccessClaims) {
  return await new SignJWT(claims as unknown as Record<string, unknown>)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setIssuer("brand")
    .setAudience("brand-web")
    .setExpirationTime(`${ACCESS_TTL}s`)
    .sign(accessSecret);
}

export async function signRefresh(claims: RefreshClaims) {
  return await new SignJWT(claims as unknown as Record<string, unknown>)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setIssuer("brand")
    .setAudience("brand-refresh")
    .setExpirationTime(`${REFRESH_TTL}s`)
    .sign(refreshSecret);
}

export async function verifyAccess(token: string): Promise<AccessClaims | null> {
  try {
    const { payload } = await jwtVerify(token, accessSecret, { issuer: "brand", audience: "brand-web" });
    return payload as unknown as AccessClaims;
  } catch {
    return null;
  }
}

export async function verifyRefresh(token: string): Promise<RefreshClaims | null> {
  try {
    const { payload } = await jwtVerify(token, refreshSecret, {
      issuer: "brand",
      audience: "brand-refresh",
    });
    return payload as unknown as RefreshClaims;
  } catch {
    return null;
  }
}

export function newSessionId() {
  return randomBytes(16).toString("base64url");
}

export function hashRefreshToken(token: string) {
  return createHmac("sha256", process.env.JWT_REFRESH_SECRET ?? "dev").update(token).digest("hex");
}

export const TTL = { access: ACCESS_TTL, refresh: REFRESH_TTL };
