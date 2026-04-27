# [Brand] — Infrastructure, Security & Compliance Operations

**Owner:** DevOps + Security Engineer (HIPAA-adjacent healthtech background, India)
**Pairs with:** `PRD.md §5`, `web/docs/architecture.md`, `web/docs/security-dpdp.md`, `MEDICAL.md`
**Version:** v1.0 · 27 Apr 2026

> The category sits at the intersection of DPDP Act 2023, CERT-In Directions 2022, ASCI advertising rules, NMC Telemedicine 2020, and Magic Remedies Act 1954. The infra and ops here are designed for that intersection — not a generic D2C posture.

---

## 1. Infrastructure Architecture

### 1.1 Recommendation — early stage (0 → ~50K MAU)

**Vercel (frontend + API) + Neon Postgres + Upstash Redis + Cloudflare R2 (private storage) + Cloudflare CDN/WAF, all pinned to India / `ap-south-1`.**

- **Vercel** — Next.js native; Server Components in `bom1`. Trade-off: Vercel's storage + secrets sit in their global control plane. We accept that for *application code and public assets*; sensitive PII never lives on Vercel.
- **Neon** — Postgres branching for previews; AWS `ap-south-1` (Mumbai) primary; daily snapshots + PITR (30 days).
- **Upstash Redis** — `ap-south-1`; for cache, BullMQ queues, sessions, rate-limit counters.
- **Cloudflare R2** — S3-compatible, India data location pinned; private bucket for prescriptions + DSAR exports; public bucket for product images.
- **Cloudflare** in front of everything — DNS, WAF, bot management, DDoS, TLS termination.
- **Worker compute** — Render / Railway, also `ap-south-1`; runs BullMQ workers + scheduled jobs.

**Why not full AWS at MVP**

| Concern | Vercel-stack | Full AWS |
|---|---|---|
| Time to ship | 1–2 days | 2–4 weeks |
| Headcount needed | 1 generalist | 1 dedicated DevOps + 1 generalist |
| Cost at 0–50K MAU | ~$200–500/mo | ~$800–1500/mo (with NAT, RDS Multi-AZ, CloudWatch) |
| Vendor lock-in | Moderate (Next.js makes Vercel sticky) | High |
| DPDP residency | Configurable per-service | Native via `ap-south-1` |
| Compliance (CERT-In, ISO) | Cloudflare + Neon both have SOC2; Vercel has SOC2 | AWS has the full alphabet |

**Switch trigger:** when GMV passes ~₹3 cr/month and any one of (a) compute cost on Vercel exceeds Fargate equivalent by 30%+, (b) we need stricter network controls (private subnets + VPC peering), (c) a new SKU class adds Schedule H Rx delivery and we want a hardened compute boundary — migrate the API + worker tier to ECS Fargate while keeping the marketing front on Vercel.

### 1.2 Topology

```
                  Cloudflare (DNS · WAF · DDoS · CDN · TLS)
                                 │
            ┌────────────────────┼────────────────────┐
            ▼                    ▼                    ▼
      brand.in (apex)      api.brand.in          cdn.brand.in
      (Vercel)             (Vercel — same        (R2 public)
                            project)
            │                    │
            └────────┬───────────┘
                     │
       ┌─────────────┼──────────────┐
       │             │              │
       ▼             ▼              ▼
   Neon Postgres   Upstash Redis    R2 private
   ap-south-1      ap-south-1       (prescriptions, DSAR)
   primary +       cluster          versioned
   read-replica
                     ▲
                     │
              Render Worker
              (BullMQ)
              ap-south-1
```

DPDP §16 — all PII at rest is in `ap-south-1`. No cross-border replication.

### 1.3 IaC

Terraform under [`infra/`](infra/). What's codified:

- Cloudflare zone, DNS records, WAF rules, page rules, certificates
- Neon project (where API supports it; otherwise documented runbook)
- Upstash Redis (REST API)
- Vercel project linkage (env vars, custom domains)

Apply via GitHub Actions on tag pushes to `infra/**`. State lives in Terraform Cloud (encrypted; access by 2 admins only).

---

## 2. Environments

| Env | Domain | Branch | Database | Redis | Razorpay | Notes |
|---|---|---|---|---|---|---|
| **Local** | `localhost:3000` | any | `localhost:5432` (Docker) | `localhost:6379` | dev keys | `npm run dev` + `npm run worker` |
| **Preview** (per PR) | `pr-{n}.brand-preview.dev` | PR branch | Neon ephemeral branch | Upstash ephemeral DB | dev keys | auto-created on PR open, destroyed on close |
| **Staging** | `staging.brand.in` | `develop` | Neon staging (full data) | Upstash staging | test keys (Razorpay test mode) | mirror of prod schema; weekly seed refresh |
| **Production** | `brand.in` | `main` | Neon prod | Upstash prod | live keys | tag-driven deploys only |

### 2.1 Database branching

- Neon `branch_per_pr` — every PR gets a copy-on-write branch of staging seeded with anonymised data; lives 7 days max.
- Migrations run automatically on the PR branch via `prisma migrate deploy`. Failed migrations block the PR check.
- Promotion rule: a PR may only merge to `develop` after the migration succeeds against the PR branch *and* against staging in dry-run.
- Production migrations follow the runbook (`runbooks/03-database-migration.md`).

### 2.2 Feature flags

**PostHog Cloud (EU region, but data export to ap-south-1)** for two reasons: (a) doubles as product analytics with consent-gated capture; (b) flag rollout works without a deploy.

```ts
// usage
if (await posthog.isFeatureEnabled("subscription_enabled", userId)) { ... }
```

Flag conventions:

- `subscription_enabled`, `prescription_upload_enabled`, `women_wellness_register` — kill-switchable features.
- `experiment.hero_v2`, `experiment.bottom_nav` — A/B tests, mutually exclusive in `experiment` namespace.
- Every flag has an owner, an exit criterion, and a sunset date.

### 2.3 Secrets

- Production secrets in **Doppler** (preferred) or Vercel encrypted env vars + 1Password vault.
- `.env.local` for dev only, never committed.
- Rotation policy: 90 days for API keys, immediately on offboarding any human with access.
- `PII_ENCRYPTION_KEY` is rotated only via dual-key envelope migration (documented in `runbooks/03-database-migration.md`).

---

## 3. CI/CD Pipeline

GitHub Actions, with the workflows under [`.github/workflows/`](.github/workflows/):

| Workflow | Trigger | Gates |
|---|---|---|
| [`ci.yml`](.github/workflows/ci.yml) | every PR + push | lint · typecheck · vitest · build · prisma format/validate |
| [`security.yml`](.github/workflows/security.yml) | every PR + nightly | CodeQL · Gitleaks · Dependency review · OWASP ZAP baseline (preview) |
| [`lighthouse.yml`](.github/workflows/lighthouse.yml) | every PR | Performance / A11y / SEO / Best Practices ≥ 90 |
| [`preview.yml`](.github/workflows/preview.yml) | PR open / push to PR | Vercel preview + Neon ephemeral DB + run Prisma migrations |
| [`production.yml`](.github/workflows/production.yml) | tag `v*` on `main` | requires 1 reviewer; deploys to Vercel prod; runs `prisma migrate deploy`; posts Sentry release; auto-rollback on health-check failure |

### 3.1 Migration safety

`prisma migrate deploy` runs **inside an advisory lock** so two concurrent deploys can't apply the same migration:

```sql
SELECT pg_advisory_lock(hashtext('prisma_migrate_deploy'));
-- prisma migrate deploy runs here
SELECT pg_advisory_unlock(hashtext('prisma_migrate_deploy'));
```

This is wrapped in `scripts/migrate-deploy.sh` (called by `production.yml`).

### 3.2 Auto-rollback

After deploy, `production.yml` polls `https://brand.in/api/healthz` for 60 seconds. If P50 latency > 2s, error rate > 5%, or the endpoint 5xx's at all, it triggers Vercel rollback to the previous deployment + pages on-call.

### 3.3 Preview deployments

Every PR gets:

- Its own Vercel preview URL
- Its own Neon DB branch with anonymised production-like data
- Its own ephemeral Upstash DB
- Razorpay in test mode

Comment posted to the PR with the preview URL + a smoke-test checklist + Lighthouse scores.

---

## 4. Domain · DNS · Email

### 4.1 Cloudflare DNS records (Terraform-managed)

| Record | Type | Target | Proxy |
|---|---|---|---|
| `brand.in` | A | Vercel apex | Yes (orange cloud) |
| `www.brand.in` | CNAME | `cname.vercel-dns.com` | Yes |
| `api.brand.in` | CNAME | Vercel | Yes |
| `cdn.brand.in` | CNAME | R2 public bucket | Yes |
| `admin.brand.in` | CNAME | Vercel (separate Vercel project) | Yes |
| `docs.brand.in` | CNAME | docs.gitbook.io | Yes |
| `blog.brand.in` | n/a | not used; `/learn` lives on apex | — |
| `_acme-challenge` | TXT | issued during cert provisioning | DNS-only |

### 4.2 Email authentication

We send transactional from `care@brand.in`, no marketing from the apex domain to keep deliverability high.

- **SPF**: `v=spf1 include:_spf.resend.com -all`
- **DKIM**: Resend default selector + custom `brandX._domainkey.brand.in` rotated yearly
- **DMARC**: `v=DMARC1; p=quarantine; rua=mailto:dmarc@brand.in; ruf=mailto:dmarc@brand.in; pct=100; adkim=s; aspf=s; sp=reject`
- **MTA-STS**: enforced; policy file at `mta-sts.brand.in/.well-known/mta-sts.txt`
- **TLS-RPT**: `tlsrpt@brand.in`
- **BIMI** (later): once DMARC is at `p=reject` for 30 days and SVG logo is verified by VMC.

Verification cadence: weekly via `dig` against all records; alert if any drift.

---

## 5. Observability

### 5.1 Stack

| Layer | Tool | Notes |
|---|---|---|
| Errors | **Sentry** (frontend + backend) | DSN per environment; PII redaction filters at SDK level |
| Logs | **Axiom** (or Better Stack) | Structured JSON via Pino (already in code); dataset retention 30d hot / 1yr cold |
| APM | **Sentry Performance** + **Vercel Analytics** | Web Vitals + transaction tracing |
| Uptime | **Better Stack** | Public status page at `status.brand.in`; pings every 30s from 5 regions |
| Custom dashboards | **Grafana Cloud** | Free tier; queries Axiom + Sentry + Postgres |

### 5.2 PII redaction

Pino logger (`web/src/server/logger.ts`) already redacts: phone, email, OTP code, address fields, Razorpay signature. Sentry SDK config:

```ts
Sentry.init({
  dsn,
  beforeSend(event) {
    if (event.request?.cookies) delete event.request.cookies;
    if (event.user) delete event.user.email;
    return event;
  },
  beforeSendTransaction(t) {
    // Strip URL search params
    if (t.request?.url) t.request.url = t.request.url.split("?")[0];
    return t;
  },
});
```

### 5.3 Custom dashboards (Grafana panels)

- **Order funnel** — quiz starts / day, completions, consult bookings, paid orders, AOV
- **Payment health** — Razorpay success rate %, failure reasons (top 5), COD share, RTO rate
- **Consult queue** — queue depth, avg wait, doctor utilisation, no-show rate
- **Inventory health** — low-stock SKUs, oversell incidents (target 0), held-but-expired reservations
- **Compliance watchlist** — DSAR queue depth, consent withdrawals / day, audit-log volume
- **Error budget** — burn rate (SLO 99.9% on `/api/trpc/*` and webhooks); alert at 14.4× and 6× burn rate per Google SRE convention
- **WhatsApp/SMS** — opt-out rate, delivery success, template approval status

### 5.4 SLOs

| SLO | Target | Window |
|---|---|---|
| Web availability | 99.9% | rolling 30d |
| `/api/trpc/*` p95 latency | < 800ms | rolling 30d |
| Webhook success | 99.5% | rolling 30d |
| OTP delivery (MSG91) | 95% within 10s | rolling 7d |
| Razorpay capture (post-auth) | 99% within 5s | rolling 30d |

---

## 6. Security Hardening

### 6.1 Network — Cloudflare WAF

Codified in `infra/cloudflare.tf`.

- **Bot management** — Super Bot Fight Mode on for `/quiz`, `/consult`, `/checkout`; allow Google/Bing on marketing pages.
- **Rate limit** — `/api/trpc/auth.requestOtp` capped at 5/min/IP at the edge (in addition to app-layer Redis limit).
- **IP reputation** — Cloudflare Threat Score > 30 challenged on `/api/*`.
- **Geo** — no geo-block by default. Optional IN-only mode for /admin.
- **Managed rules** — OWASP Top 10 ruleset on, paranoia level 2.
- **Custom rules:**
  - Block requests with Razorpay signature header pointing at non-webhook paths.
  - Challenge missing `User-Agent` on POST endpoints.
  - Block known scraper ASNs from `/learn`.

### 6.2 Application — security headers

Configured in `web/next.config.mjs` and asserted in tests:

| Header | Value |
|---|---|
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` |
| `Content-Security-Policy` | strict; `script-src 'self' 'nonce-{nonce}' https://cdn.razorpay.com https://www.googletagmanager.com https://connect.facebook.net https://www.clarity.ms`; `frame-src https://api.razorpay.com`; `connect-src 'self' https://api.razorpay.com https://*.posthog.com`; `img-src 'self' data: https:` |
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(self), microphone=(self), geolocation=(), interest-cohort=()` |
| `Cross-Origin-Opener-Policy` | `same-origin` |
| `Cross-Origin-Resource-Policy` | `same-site` |

CSP nonces injected per request in middleware.

### 6.3 Code-level

| Layer | Tool | Where |
|---|---|---|
| Dependency scanning | **Dependabot** | [`.github/dependabot.yml`](.github/dependabot.yml); weekly PRs |
| SCA | **Snyk** (free tier) | Nightly `security.yml` job |
| SAST | **CodeQL** | Every PR via `security.yml` |
| DAST | **OWASP ZAP baseline** | Every PR against the preview URL |
| Secret scanning | **Gitleaks** | Pre-commit hook + every PR via `security.yml` |
| GitHub features | Branch protection · required reviews · signed commits · secret scanning + push protection on | enabled on `main`, `develop` |

### 6.4 Pen-test cadence

- **Annual** full pen-test by an Indian CERT-In empanelled firm (e.g., SecureLayer7, eSec Forte, Crowe).
- **Pre-launch** focused tests before:
  - Going live (covers OWASP Top 10 + payment + telemedicine flows)
  - Adding Schedule H Rx (focused on prescription auth chain)
  - Going live with women's wellness Phase 3
- **Bug bounty** — private programme on HackerOne or Bugcrowd from month 6 onwards.

---

## 7. Backups & Disaster Recovery

### 7.1 Postgres (Neon)

- **PITR** — built-in continuous archive; restore to any second within last **30 days**.
- **Daily snapshots** — automatic; retained 30 days.
- **Cross-region replica** — read-only standby in `ap-south-2` (Hyderabad). DPDP-compliant within India.
- **Logical export** — nightly `pg_dump` to R2, encrypted with AGE; retained 90 days.

### 7.2 Object storage (R2)

- Versioning **on**; previous versions retained 90 days.
- Cross-bucket replication to a backup R2 bucket in a different Cloudflare region.
- Lifecycle: glacier-equivalent (R2 cold tier) after 180 days for prescription PDFs (Telemed retention requires 3 yr; we hold 7).

### 7.3 RTO / RPO targets

| Scenario | RTO | RPO |
|---|---|---|
| Single web container crash | < 30s (auto-restart) | 0 |
| Region partial outage | < 5m (failover to replica) | < 1m |
| Full Neon primary loss | < 30m (promote standby) | < 5m |
| Full R2 region loss | < 60m (point CDN to backup bucket) | last replication tick |
| Razorpay outage | n/a (queue and retry) | n/a |
| Catastrophic data corruption | < 4h (PITR restore + replay queues from Redis) | < 5m |

### 7.4 Restore drills

Quarterly: pick a date 7 days back, restore to a sandbox database, run smoke tests, sign off with timestamps. Two engineers required. Findings filed in `runbooks/restore-drill-{date}.md`.

---

## 8. Compliance Operations

### 8.1 DPDP Act 2023

| Obligation | Mechanism |
|---|---|
| **Notice** (§5) | Privacy notice at `/legal/privacy`; consent banner on first visit |
| **Consent** (§6) | `ConsentRecord` row per scope per change; granteeText hashed |
| **Purpose limitation** (§7) | Sexual-health data tagged `CARE` scope; never exported to analytics |
| **DSAR** (§11) | `account.exportMyData`, `account.requestErasure`, `account.performErasure`; SLA 7 days target / 30 days legal max |
| **Withdrawal** (§13) | `account.setConsent(granted: false)`; downstream services check before processing |
| **Children** (§9) | `User.isAgeVerified`; Phase 2: verifiable parental consent |
| **DPO** (§10) | Named in footer; `dpo@brand.in`; quarterly review |
| **Data inventory** | Living document under `runbooks/data-inventory.md` (per-table sensitivity classification) |
| **Breach notification** | 72-hour to Data Protection Board per §8(6); SOP in `runbooks/04-incident-response.md` |
| **Cross-border** (§16) | All processing in `ap-south-1`; allowlist enforced via Neon project region + R2 location |

### 8.2 CERT-In Directions, 2022

CERT-In's April 2022 Directions require:

- **6-hour incident reporting** to CERT-In for cyber incidents (data breach, ransomware, identity theft, phishing of corporate accounts, etc.). SOP in `runbooks/04-incident-response.md` includes the CERT-In template.
- **Logs retained 180 days** within India. Axiom retention is set to 1 year; physical residency checked at vendor onboarding.
- **NTP sync** to `samay1.nic.in` / `samay2.nic.in`. Configured on workers and verified weekly.
- **KYC for users** — required only at the point we need it (consult booking creates a user record). Phone OTP is the minimum verification.

### 8.3 Audit log

Already in code (`AuditLog` table). Operational rules:

- **Append-only** — no UPDATE/DELETE except via DPDP retention sweep.
- **Immutable** — periodic export to write-once R2 with object lock.
- **Retention** — 1 year hot in Postgres; 7 years cold in R2.
- **Review** — monthly sample audit by DPO of 50 random rows for anomalies (privilege use against unrelated accounts, repeated failed logins).

### 8.4 Vendor risk assessment

Every vendor is in `runbooks/vendors.md` with: data classes shared, contract type, India residency, SOC2/ISO27001 status, incident-notification clause. Annual review.

| Vendor | Data shared | Residency | Compliance | Notes |
|---|---|---|---|---|
| Razorpay | Order amount, public id, customer phone hash | India | RBI PA-PG · ISO 27001 · PCI DSS | DPA in place |
| Shiprocket | Address (encrypted), phone, name | India | ISO 27001 | Pin codes shared in plain; full address only on awb generation |
| MSG91 | Phone, OTP template vars | India | DLT-registered | OTP body never stored on our side post-send |
| Resend | Email, name | EU/US | SOC 2 | Move to India-residency provider when their region launches; or switch to AWS SES `ap-south-1` |
| Gupshup | Phone, template params | India | ISO 27001 | Health & Wellness category approval (NOT Sexual Health) |
| Cloudflare | All traffic | Global | SOC 2 · ISO 27001 | Logs scrubbed; we use no Cloudflare-stored analytics with PII |
| Neon | All Postgres | India | SOC 2 | Encryption at rest; private endpoints |
| Upstash | Redis | India | SOC 2 | TLS only |
| Vercel | App code, env vars | Global control plane; bom1 compute | SOC 2 | No PII in env vars; secrets in Doppler |
| Sentry | Error stacks | EU | SOC 2 | PII scrubber on; no request body |
| Axiom | Logs | EU | SOC 2 | Pino redaction → Axiom |

### 8.5 Data inventory (excerpt)

Full inventory in `runbooks/data-inventory.md`. Sensitivity classes: **Public · Internal · Confidential · Restricted (sensitive personal data per DPDP)**.

| Table / asset | Class | Where | Retention |
|---|---|---|---|
| `User.phone` | Restricted | Postgres encrypted column | until erasure or inactivity 5 yr |
| `User.email` | Confidential | Postgres encrypted column | same |
| `Address.line1/2/phone` | Restricted | Postgres encrypted column | same |
| `Consultation.notes` | Restricted | Postgres encrypted column | 7 yr |
| `Prescription.contentMd / fileKey` | Restricted | Postgres + R2 private | 7 yr (Telemed) |
| `QuizResponse.answers` | Restricted (no direct PII) | Postgres | 30 days OR until linked to user |
| `Order.totalPaise / publicId` | Confidential | Postgres | 8 yr (GST records) |
| `AuditLog` | Internal | Postgres + R2 cold | 7 yr |
| `NotificationLog.destinationHash` | Internal | Postgres | 1 yr |

---

## 9. Cost Management

### 9.1 Monthly estimate (USD, indicative)

| Component | 1K MAU | 10K MAU | 100K MAU |
|---|---|---|---|
| Vercel (Pro) | 20 | 60 | 200 |
| Neon (Scale) | 25 | 80 | 250 |
| Upstash Redis | 10 | 40 | 120 |
| R2 storage + egress | 5 | 25 | 80 |
| Cloudflare Pro | 25 | 25 | 200 (Business) |
| Render worker | 14 | 50 | 200 |
| Sentry | 26 | 80 | 250 |
| Axiom logs | 25 | 100 | 350 |
| Better Stack | 25 | 50 | 100 |
| Resend (transactional email) | 0 (free tier) | 20 | 90 |
| MSG91 (SMS) | ~₹1500 → 18 | 80 | 700 |
| Razorpay (% of GMV) | n/a | n/a | n/a |
| **Total infra (USD/mo)** | **~$200** | **~$610** | **~$2,540** |

Razorpay sits outside infra cost (revenue-share). MSG91 / Resend scale with sends.

### 9.2 Controls

- Monthly budgets per service in vendor portals; alert at 70% / 90% / 100%.
- Vercel concurrent serverless function limit set to 200 (prevents runaway $$$ during a viral spike).
- Neon compute auto-scaling cap at 4 vCPU.
- Upstash request limit alarms at 80% of plan.
- Cloudflare workers excluded for now (avoids accidental KV/D1 costs).
- Quarterly review: do we still need each vendor; can we drop a tier.

---

## 10. Runbooks

Live as separate files for muscle-memory reasons (operators read them under stress):

- [`runbooks/01-production-deploy.md`](runbooks/01-production-deploy.md)
- [`runbooks/02-hotfix-rollback.md`](runbooks/02-hotfix-rollback.md)
- [`runbooks/03-database-migration.md`](runbooks/03-database-migration.md)
- [`runbooks/04-incident-response.md`](runbooks/04-incident-response.md)
- [`runbooks/05-customer-data-deletion.md`](runbooks/05-customer-data-deletion.md)

Companion living docs (kept updated, not formal runbooks):

- `runbooks/data-inventory.md`
- `runbooks/vendors.md`
- `runbooks/restore-drill-{date}.md` (one per quarter)

---

## Appendix A — Repository layout for ops

```
.
├── .github/
│   ├── workflows/
│   │   ├── ci.yml
│   │   ├── security.yml
│   │   ├── lighthouse.yml
│   │   ├── preview.yml
│   │   └── production.yml
│   ├── CODEOWNERS
│   └── dependabot.yml
├── .gitleaks.toml
├── infra/
│   ├── main.tf
│   ├── cloudflare.tf
│   ├── variables.tf
│   ├── outputs.tf
│   └── README.md
├── runbooks/
│   ├── 01-production-deploy.md
│   ├── 02-hotfix-rollback.md
│   ├── 03-database-migration.md
│   ├── 04-incident-response.md
│   └── 05-customer-data-deletion.md
├── lighthouserc.json
├── OPS.md  (this file)
└── web/  (the app — already scaffolded)
```

## Appendix B — On-call rotation (when team grows past 3)

- **Primary** — owns the alert; first responder; updates the incident channel
- **Secondary** — backup; reviews PRs from primary during incidents; takes over if primary disengaged for > 30 min
- **Manager-on-call** — comms (status page, customer support, executives, regulators if needed)

PagerDuty schedule mirrors the engineering team. Alerts route by severity (P0 page everyone; P1 primary; P2 ticket only).
