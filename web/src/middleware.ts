import { NextResponse, type NextRequest } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intl = createIntlMiddleware(routing);

function buildCsp(nonce: string, isProd: boolean) {
  const policies = [
    `default-src 'self'`,
    `script-src 'self' 'nonce-${nonce}' ${isProd ? "" : "'unsafe-eval'"} https://cdn.razorpay.com https://www.googletagmanager.com https://connect.facebook.net https://www.clarity.ms`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob: https:`,
    `font-src 'self' data:`,
    `connect-src 'self' https://api.razorpay.com https://*.posthog.com https://o0.ingest.sentry.io https://www.google-analytics.com https://www.clarity.ms`,
    `frame-src https://api.razorpay.com`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
    `upgrade-insecure-requests`,
  ];
  return policies.join("; ");
}

export default function middleware(req: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const isProd = process.env.NODE_ENV === "production";
  const csp = buildCsp(nonce, isProd);

  // Forward the nonce to the app via a request header so RSC trees can read it.
  req.headers.set("x-nonce", nonce);

  // next-intl handles locale rewrite/redirect; it returns either a NextResponse or undefined.
  const response = intl(req) ?? NextResponse.next({ request: { headers: req.headers } });

  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("x-nonce", nonce);
  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
