# [Brand] — QA & Launch Playbook

**Owner:** QA Lead + Launch Manager
**Pairs with:** `OPS.md`, `MEDICAL.md`, `runbooks/04-incident-response.md`
**Version:** v1.0 · 27 Apr 2026

> India-specific category posture: COD share is meaningful, payments fail at higher rates than ROW, low-end Android is not optional, and a single regulator complaint can halt the platform. QA discipline is not a "polish" pass — it's the difference between launching and not launching.

---

## 1. Test Strategy

### 1.1 Pyramid

| Layer | Share | Tools | Run |
|---|---|---|---|
| **Unit** | ~70% | Vitest | every commit (CI) |
| **Integration** | ~20% | Vitest + Postgres + Redis services in CI | every PR |
| **E2E** | ~10% | Playwright | every PR (smoke) + nightly (full) |
| **Load** | ad-hoc | k6 | weekly + before any major release |
| **Manual exploratory** | ad-hoc | human + checklist | weekly + before launches |

### 1.2 Coverage targets

| Code class | Target | Hard gate |
|---|---|---|
| `src/server/services/*` | 85% lines | yes — PR fails below |
| `src/server/trpc/routers/*` | 75% lines | yes |
| `src/components/*` (UI) | 60% lines | warn |
| Webhooks | 100% on signature paths | yes |
| Encryption + DSAR + audit + consent | 95% lines | yes |

Coverage is a guardrail, not a goal. We do not chase 100%; we chase **right tests where the risk is**.

### 1.3 Definition of Done — feature

A feature is "done" only when **all** are true:

- [ ] Unit tests cover happy path + at least 2 error paths
- [ ] Integration test covers the boundary (DB or third-party mock)
- [ ] If user-facing: at least 1 Playwright spec covers the golden path
- [ ] Zod schemas at every API boundary
- [ ] Accessibility: axe-core run; zero serious issues
- [ ] Compliance: at least 1 reviewer (DPO if PII; Medical if claims; Legal if marketing copy) signed off
- [ ] Telemetry: relevant analytics event added; PII redaction confirmed
- [ ] Documentation: README / OPS.md / runbook updated as needed
- [ ] Feature flag (if shippable behind one) registered in PostHog with owner + sunset date

### 1.4 What we do not test

- **Not E2E**: doctor-only admin flows where login changes per environment (test at integration level)
- **Not full unit-mocked**: payment-signature verification (must hit the real verify path with real-style strings — keep deterministic with seeded HMAC inputs)
- **Not in CI**: anything that depends on live SMS / email / WhatsApp providers (recorded interactions or stubbed services)

---

## 3. Cross-Browser & Device Matrix

> Section 2 (test cases) is in the Playwright specs under `web/tests/e2e/`; this section covers infrastructure.

### 3.1 Browsers

| Browser | Versions | Tier | Notes |
|---|---|---|---|
| Chrome | latest, latest -1 | **A — full E2E + manual** | 60% of Indian web |
| Samsung Internet | latest | **A — full E2E** | huge share on mid/low Android |
| Safari iOS | iOS 16+ | **A — full E2E** | iOS Pro user base + WebKit quirks |
| UC Browser | latest | **B — manual smoke** | Tier-2/3 long tail; renderer is quirky |
| Firefox | latest | **B — manual smoke** | small share; CSS regression check |
| Edge | latest | **B — manual smoke** | Chromium; 5-min smoke |
| Safari macOS | latest | **B — full E2E (Playwright WebKit)** | desktop iOS proxy |

Set in `playwright.config.ts`: `chromium`, `webkit`, `firefox` for E2E. Manual matrix done weekly via BrowserStack.

### 3.2 Devices

| Class | Devices | Why |
|---|---|---|
| **Premium iOS** | iPhone 12, 13, 14, 15 | safe-area, FaceID flows |
| **Premium Android** | Pixel 7/8, OnePlus 11 | Chrome canary surfaces |
| **Mid Android (volume)** | Samsung A-series (A14, A24, A34) | Samsung Internet quirks |
| **Low Android (volume)** | Redmi 9/10/11, Realme C-series | weakest CPU; Hindi rendering at 14px |
| **Low-end iOS** | iPhone SE (2020) | small viewport, older Safari |

The single most-critical device for our category: **a Redmi 9 on a 3G connection in Devanagari**. If the quiz works there, it works everywhere.

### 3.3 Network conditions

- **4G** — default
- **3G fast** — Lighthouse "Slow 4G" preset; quiz must complete; PDP must render under 4s
- **2G/Edge** — graceful degradation; show a "your connection is slow" notice; don't block
- **Offline** — service worker shows cached "offline" page; cart persists locally
- **Flaky** — packet-loss simulation; checkout must retry / not double-charge

Tests for these run via Playwright `context.route()` throttling; manual on real devices once a quarter.

---

## 5. Security Testing — manual + automated

> Automated scans run via [.github/workflows/security.yml](.github/workflows/security.yml). Manual security testing happens before every major release and quarterly.

### 5.1 OWASP Top 10 manual checks

| # | Concern | Test | Acceptance |
|---|---|---|---|
| **A01** Broken access control | Try `account.exportMyData` with another user's session id; try `orders.byPublicId` for another user's order | 401/403; `AuditLog` entry written |
| **A02** Cryptographic failures | Inspect `User.phone` in DB — must be ciphertext, not plaintext; force TLS 1.3; HSTS preload check | Pass |
| **A03** Injection | SQL: `' OR 1=1 --` in every text input; NoSQL irrelevant (Postgres); ReDoS in regex inputs | All pass |
| **A04** Insecure design | Coupon `firstOrderOnly` cannot be bypassed by registering twice from same phone | Phone hash uniqueness enforces |
| **A05** Security misconfig | `next.config.mjs` headers verified in production response; no debug pages exposed | Pass |
| **A06** Vulnerable components | Dependabot weekly + Snyk nightly | All high-severity patched within 7 days |
| **A07** Auth failures | OTP brute-force (see negative tests); session rotation on auth-event change; refresh-token reuse detection | Pass |
| **A08** Data integrity failures | Verify CI-built artifacts deploy unchanged; webhook signatures verified | Pass |
| **A09** Logging failures | Confirm phone, email, OTP, prescription text never appear in logs (grep nightly) | Zero hits |
| **A10** SSRF | Image proxy / fetch endpoints only fetch from allowlisted hosts | Allowlist enforced |

### 5.2 Auth bypass / IDOR / SSRF specific

- **IDOR**: enumerate `Order.publicId` (8-char alphabet, ~10^12 space) — verify rate limit on `orders.byPublicId` even with valid session
- **SSRF**: any user-supplied URL (prescription PDF upload by URL?) is fetched only via the storage service that allowlists `cdn.brand.in` and Razorpay endpoints
- **Path traversal**: file-upload paths use UUIDs; no user-supplied filenames
- **Server-Side Template Injection**: not applicable (no template engine with user input)

### 5.3 File upload abuse (prescriptions)

- Max size 5 MB enforced
- MIME sniff via magic bytes, not just `Content-Type`
- Only PDF / JPG / PNG accepted
- Stored on R2 private bucket, served via signed URLs (15 min TTL)
- Virus scan via ClamAV in worker before marking the file accessible
- Metadata stripping (EXIF) on images

### 5.4 Payment tampering

| Attack | Defence |
|---|---|
| User changes `totalPaise` in `checkout.place` request | Server re-prices from cart; ignores client-sent total |
| User submits captured signature for a different order | `verifyPaymentSignature` HMAC ties signature to order id |
| Coupon stacking via parallel requests | Coupon redemption count is updated in transaction; rate-limit on coupon-apply |
| Replay of webhook | `WebhookEvent.unique(source, externalId)` + `processedAt` check |
| Refund fraud | Refunds initiated only from admin tooling; immutable `Refund` row + audit |

### 5.5 PII exposure regression suite

A nightly grep job (also in `security.yml`) scans:

- Application logs (Axiom export) for plain phone / email / OTP patterns → 0 hits
- Sentry events for `user.email`, `cookies` → 0 hits
- Frontend bundle for any `process.env` leak → 0 secrets

---

## 6. Compliance QA

### 6.1 DPDP

| Check | How | Pass when |
|---|---|---|
| Consent banner shows on first visit | Playwright fresh context | Banner visible; reject loads no GA/Meta scripts |
| Granular consent works | Toggle analytics off in preferences | GA / Clarity / FB Pixel scripts not loaded |
| Consent withdrawal honored | Set `analytics: false` then refresh | GA cookies cleared; no events fire |
| DSAR export returns JSON | Authenticated `account.exportMyData` | Response includes decrypted PII; row written to `AuditLog` with action `EXPORT` |
| DSAR erasure cascades | `account.performErasure` then re-fetch | User PII null; orders preserved; consent records preserved; audit row `ERASURE` |
| Children blocked | Set `birthYear` to 2010 | `isAgeVerified=false`; protected actions disabled |

### 6.2 Telemedicine (NMC 2020)

| Check | How | Pass when |
|---|---|---|
| Doctor reg # visible | Open `/consult` and any doctor card | Reg # rendered; copyable |
| Telemed consent gate | Try to book without consent checkbox | Submit disabled |
| Consent recorded with policy hash | Book consult, query `ConsentRecord` | One row, scope=TELEMEDICINE, granteeText non-empty, policyHash set |
| Schedule H drug blocked first-time | Doctor tries to add sildenafil to a Rx | UI blocks with "requires in-person follow-up" |
| Recording disclosure | Start a consult that's flagged for recording | User sees disclosure pre-call AND in consent screen |
| Prescription retention | Inspect `Prescription.retentionUntil` | ≥ today + 3 years (we hold 7) |

### 6.3 ASCI claim audit

Every published headline / subhead / paid creative passes through the [BRAND.md §5](BRAND.md) banned-phrases list. The audit script (`web/scripts/copy-audit.ts`) flags any of:

- `cure`, `permanent`, `miracle`, `100% safe`, `guaranteed`, `proven`
- `[Schedule] item` near `cure | treat | restore`
- `before / after` with health-claim adjacency
- Any condition name in a paid creative title

CI runs the audit on `web/messages/*.json`, `web/content/learn/**.mdx`, and a feed of paid creative copy. Build fails on hits.

### 6.4 Accessibility

| Test | Tool | Frequency |
|---|---|---|
| axe-core component scan | `@axe-core/playwright` | every PR (E2E spec) |
| WAVE manual sweep | wave.webaim.org | monthly |
| NVDA screen-reader (Windows) | manual | monthly |
| VoiceOver (iOS Safari) | manual | monthly |
| Keyboard-only navigation | manual | monthly |
| Reduced motion | Playwright with `prefers-reduced-motion: reduce` | every PR (in spec) |
| Hindi readability | Native speaker review on low-end Android | quarterly + every Hindi-content PR |

Acceptance: zero **serious** or **critical** axe issues; ≤ 5 **moderate** issues open at any time, all triaged.

---

## 9. Bug Triage

### 9.1 Severity definitions

| Severity | Definition | Example |
|---|---|---|
| **P0** | Site-wide outage; data loss; security incident; regulator-impacting | Checkout 100% failing; PII leaked in logs; DPDP breach |
| **P1** | Major flow broken for a substantial user segment; ≥ 25% of users affected | OTP not delivering on Airtel; Hindi locale 500-error on home |
| **P2** | One feature degraded; workaround exists; < 25% of users affected | Doctor profile photo broken on Safari only |
| **P3** | Cosmetic; non-blocking | Off-by-1px alignment on iPhone SE |

### 9.2 SLA

| Severity | Acknowledge | Mitigate | Resolve | Post-mortem |
|---|---|---|---|---|
| P0 | 5 min | 30 min | 4 hr | required, within 7 days |
| P1 | 30 min | 4 hr | 1 day | required if user-facing |
| P2 | 1 day | 3 days | 1 week | optional |
| P3 | next standup | next sprint | next sprint | no |

### 9.3 Escalation path

```
Reporter → primary on-call → secondary on-call → eng manager → CTO
                                                       │
                                                       └─ DPO (if PII)
                                                          Medical Director (if clinical)
                                                          Legal (if regulatory exposure)
```

P0 pages everyone in the chain immediately. P1 pages primary; secondary at +15 min if no ack.

### 9.4 Bug template

```markdown
## Title
[short, action-oriented]

## Severity
P0 / P1 / P2 / P3

## Environment
- Build / commit: [shown in /api/healthz]
- URL: [exact URL where it occurred]
- Browser + version: [Chrome 120 / Safari 17 / etc.]
- Device + OS: [Redmi 9 / Android 11 / etc.]
- Network: [4G / 3G / WiFi]
- User: [hashed user id only — never PII]

## Steps to reproduce
1.
2.
3.

## Expected
[what should happen]

## Actual
[what happened]

## Evidence
- Screenshot / video link (private, no PII)
- Sentry event id
- Axiom log query link
- HAR file (if network issue)

## Hypothesis (optional)
[what you think is going on]

## Workaround (P1+)
[for support to communicate to users]
```

Open via the **Linear template** (Engineering → Bugs). Auto-routing tags: P0/P1 → primary on-call; security tag → DPO + security; clinical tag → Medical Director.

---

## 10. Post-Launch Quality Loop

| Cadence | Activity | Owner |
|---|---|---|
| Daily | Sentry + Better Stack triage; `#incidents` zero-bug check | primary on-call |
| Weekly | Bug review (Mon 11:00 IST); flake-rate review on Playwright | QA + Eng Manager |
| Weekly | Top 3 user-reported issues from support → ticketed | Support → Eng |
| Bi-weekly | Lighthouse + Core Web Vitals trend review | Frontend Eng |
| Monthly | Accessibility audit (manual + tooling) | QA |
| Monthly | DPO sample audit of `AuditLog` (50 random rows) | DPO |
| Monthly | Compliance copy audit (paid + organic creative shipped that month) | Legal |
| Quarterly | Pen-test + restore drill | Security |
| Quarterly | Cross-device manual matrix on BrowserStack | QA |
| Annually | Compliance review (DPDP, AYUSH, ASCI, Telemed) — full re-read with counsel | DPO + Legal + Medical |
| Annually | Full SOC2-style internal audit | CTO |

### 10.1 Quality KPIs (live on the Grafana dashboard)

- **Escaped defects** — bugs found in production / total fixed bugs (target < 5%)
- **Mean Time to Detect** — alert → first ack (target < 5 min P0)
- **Mean Time to Resolve** — alert → mitigation (target < 30 min P0)
- **Test flake rate** — flaky Playwright runs / total runs (target < 2%)
- **Accessibility issues open** — `serious + critical` (target 0)
- **Compliance copy violations** — caught in audit / month (target 0)
- **Pen-test findings** — open `high+critical` (target 0)

### 10.2 Quarterly QA retro

A 90-minute reflection session each quarter:

- What went into prod that shouldn't have, and why didn't tests catch it?
- Which tests caught regressions? Keep them. Which tests are flaky? Fix or delete.
- What manual checks happened repeatedly? Automate them.
- What new compliance / regulatory updates landed? Update test matrix.

The output is a 1-page note in `runbooks/qa-retros/{quarter}.md`.

---

## Companion artifacts (where the runnable QA lives)

- [`web/tests/e2e/`](web/tests/e2e/) — Playwright specs (Section 2 — 30+ Gherkin-style scenarios)
- [`web/tests/load/`](web/tests/load/) — k6 scripts (Section 4)
- [`web/playwright.config.ts`](web/playwright.config.ts)
- [`runbooks/06-pre-launch-checklist.md`](runbooks/06-pre-launch-checklist.md) — 100+ items (Section 7)
- [`runbooks/07-launch-plan.md`](runbooks/07-launch-plan.md) — T-30 → T+7 (Section 8)
- [`runbooks/08-bug-triage.md`](runbooks/08-bug-triage.md) — supplements §9 with the working-day procedure
