# [Brand] — System Architecture

```
                                    Public DNS / Cloudflare WAF + DDoS
                                           │
                                           ▼
                            ┌──────────────────────────┐
                            │      Cloudflare CDN      │  static + ISR cache
                            └────────────┬─────────────┘
                                         │
                                         ▼
                          ┌──────────────────────────────┐
                          │    Next.js 14 (Vercel)       │
                          │  /[locale] App Router        │
                          │  Server + Client Components  │
                          │                              │
                          │  /api/trpc/[trpc]   /api/webhooks/{razorpay,shiprocket}
                          └──────┬─────────────┬─────┬──┘
                                 │             │     │
                                 │             │     │
                   ┌─────────────┘             │     └──────────────────────┐
                   ▼                           ▼                            ▼
        ┌────────────────────┐      ┌──────────────────────┐    ┌──────────────────────┐
        │  Postgres 15       │      │  Redis (Upstash /    │    │  Worker process      │
        │  (RDS / Neon       │      │  Elasticache)        │    │  (Fly.io / EC2 /     │
        │  ap-south-1)       │      │                      │    │  Render)             │
        │                    │      │  - sessions          │    │                      │
        │  Prisma client     │      │  - cache (PDP, FTS)  │    │  BullMQ workers:     │
        │  Row-level audit   │      │  - rate-limit        │    │  - abandoned-cart    │
        │  GIN tsvector FTS  │      │  - BullMQ queues     │    │  - refill-reminder   │
        │  Encrypted PII     │      │                      │    │  - consult-followup  │
        │  cols              │      └──────────┬───────────┘    │  - inventory-release │
        └────────────────────┘                 │                │  - subs-precharge    │
                   │                           │                │  - subs-process      │
                   │                           │                │  - sitemap-rebuild   │
                   │                           │                └──────────┬───────────┘
                   │                           │                           │
                   │      ┌────────────────────┴───────────────────────────┘
                   │      │
                   │      ▼
                   │  ┌────────────────────────────────────────────────────────────────┐
                   │  │   Third-party integrations (server-only secrets)               │
                   │  │                                                                │
                   │  │   - Razorpay      (orders, subscriptions, refunds)             │
                   │  │   - MSG91         (transactional SMS, OTP, DLT-registered)     │
                   │  │   - Resend        (email)                                      │
                   │  │   - Gupshup       (WhatsApp Business)                          │
                   │  │   - Shiprocket    (logistics + AWB + RTO)                      │
                   │  │   - Cloudflare R2 (private S3-compatible — prescriptions,      │
                   │  │                    DSAR exports)                               │
                   │  │   - Twilio/Daily  (Phase 2 video infra for telemed)            │
                   │  └────────────────────────────────────────────────────────────────┘
                   │
                   │   ┌─────────────────────────────────────────────────────────────┐
                   └──▶│  Observability                                              │
                       │  - Pino structured logs → ELK / Grafana Loki                │
                       │  - Sentry (errors, frontend + backend)                      │
                       │  - Uptime: BetterStack                                      │
                       │  - GA4 / Meta Pixel / Microsoft Clarity (consent-gated)    │
                       └─────────────────────────────────────────────────────────────┘
```

## Data residency

- Postgres + Redis + R2 — `ap-south-1` (Mumbai). Cross-region replicas only if required by DR; never to outside-India regions for PII.
- Vercel: regions pinned to `bom1` for Server Components; static at edge.
- DPDP §16 — sensitive personal data (sexual-health) stays in India.

## Trust boundaries

| Boundary | Crosses | Controls |
|---|---|---|
| Browser → Vercel | TLS 1.3 | HSTS, Subresource Integrity for analytics |
| Vercel → DB | mTLS | Connection pool with statement timeout |
| Vercel → Redis | TLS | ACL per consumer |
| Vercel → 3rd-party | TLS | Signed webhook verification (HMAC), idempotency table |
| Worker → DB | mTLS | Same as web |
| Admin → DB | Cloud SSO + bastion | All admin queries logged in `AuditLog` |
