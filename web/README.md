# [Brand] Storefront — Full-stack Scaffold

Next.js 14 App Router storefront + tRPC backend scaffolded from `PRD.md`, `BRAND.md`, `UX_IA.md`, `DESIGN_SYSTEM.md` in the repo root. Brand name kept as `[Brand]` — see `BRAND.md §3.4` for trademark guardrails.

## Run

```bash
cd web
npm install
cp .env.example .env.local

# Database (Postgres 15+, Redis 7+)
npm run db:push               # creates schema
npm run db:seed               # seeds 3 SKUs + inventory

npm run dev                   # http://localhost:3000
npm run worker                # in a second terminal — BullMQ jobs
```

`npm run type-check` for TypeScript, `npm test` for Vitest, `npm run build && npm start` for prod.

> Backend choice: **Next.js Route Handlers + tRPC**, colocated in `web/`. NestJS would force a separate process and a serialization boundary that buys nothing here — the frontend is already Next.js, so end-to-end type safety is the simpler win. Workers run as a separate process (`npm run worker`) so they can scale independently of web traffic.

## Stack

Next.js 14 (App Router) · TypeScript strict · Tailwind + tokens · shadcn/Radix primitives · next-intl (en/hi) · Zustand (cart, quiz) · React Hook Form + Zod (checkout) · Framer Motion (available, not yet used) · Lucide icons.

## What's runnable

| Route | Status |
|---|---|
| `/[locale]` | Homepage — hero, how-it-works, featured (Sthir/Tej/Pravah), doctor panel, consult callout, learn teasers |
| `/[locale]/men/[concern]` | Category — concern hero, product grid, FAQs |
| `/[locale]/men/[concern]/[product]` | PDP — pack selector, sticky add-to-cart, ingredients table, COA link, mechanism, week-by-week, FAQs, anonymised reviews, doctor quote, compliance footer + JSON-LD |
| `/[locale]/quiz` | Multi-step assessment with conditional branching, red-flag screen + routing, anonymous result page with protocol-to-cart |
| `/[locale]/cart` | Cart with non-dismissable discreet banner |
| `/[locale]/checkout` | Address (RHF + Zod) → Delivery → Payment (UPI/Card/COD/Pay-later) → Review with subscription opt-in (default OFF) |
| `/[locale]/consult` | Channel + language + doctor + slot picker with Telemedicine 2020 + DPDP consent gate |
| `/[locale]/doctors` | Panel with NMC reg numbers |
| `/[locale]/learn` + `/[locale]/learn/[slug]` | Editorial layout, doctor byline, MedicalWebPage JSON-LD |
| `/[locale]/account` | Dashboard scaffold with prominent privacy/data section |
| `/[locale]/account/orders/confirmation` | Post-checkout |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | Auto-generated |

Both `en` and `hi` work. Locale switcher in the header.

## Compliance hooks landed

- **Discreet packaging banner** — non-dismissable on cart, repeated on PDP, checkout, confirmation
- **Bank-statement preview** — render of `WLNS RETAIL` on checkout review
- **AYUSH license chip + footer block** — every PDP, every page footer
- **Generic browser tab title** during quiz (`Health Assessment`) per UX_IA §5.2
- **DPDP consent banner** — granular toggles (essential / analytics / marketing); withdrawable; gates GA, Clarity, Meta Pixel
- **Telemedicine consent** — scroll-required checkbox on `/consult`
- **Doctor reg numbers** — visible on every doctor card
- **Compliance disclaimer** — every PDP footer + global footer
- **`/checkout`, `/cart`, `/account` blocked from indexing** via per-route `robots`
- **Anonymous quiz** — no login gate, persisted to `localStorage` only; soft phone-save is post-completion and skippable
- **Subscription opt-in** — collapsed, default OFF, surfaced separately at checkout review

## Backend (`src/server/`, `prisma/`, `worker/`)

| Concern | Where |
|---|---|
| Schema | [`prisma/schema.prisma`](prisma/schema.prisma) — 30 models incl. consent, audit, DSAR, inventory reservations, subscription cycles, webhook events, rate-limit counters |
| Encryption | [`src/server/services/encryption.ts`](src/server/services/encryption.ts) — AES-256-GCM column encryption + HMAC search hashes |
| Auth | [`src/server/services/otp.ts`](src/server/services/otp.ts) + [`jwt.ts`](src/server/services/jwt.ts) + [`trpc/routers/auth.ts`](src/server/trpc/routers/auth.ts) — phone-OTP, hashed at rest, rate-limited; HS256 JWT with refresh-reuse detection |
| Pricing | [`src/server/services/pricing.ts`](src/server/services/pricing.ts) — discounts, coupons (percent/flat/first-order/min-cart), inclusive GST per line, COD fee, free-shipping threshold |
| Inventory | [`src/server/services/inventory.ts`](src/server/services/inventory.ts) — `SELECT … FOR UPDATE` locks, atomic reservation, expiry sweep, return paths |
| Orders | [`src/server/services/orders.ts`](src/server/services/orders.ts) — explicit state machine; transitions guarded |
| Subscriptions | [`src/server/services/subscriptions.ts`](src/server/services/subscriptions.ts) — pause/resume/cancel, 48h pre-charge dispatcher, due-charge processor |
| Consultations | [`src/server/services/consultations.ts`](src/server/services/consultations.ts) — IST slot generation, conflict-checked booking, encrypted notes |
| Notifications | [`src/server/services/notifications.ts`](src/server/services/notifications.ts) — Resend / MSG91 / Gupshup, per-channel opt-in, `NotificationLog` row per send |
| Razorpay | [`src/server/services/razorpay.ts`](src/server/services/razorpay.ts) — order create, payment-signature verify, webhook-signature verify (timing-safe), subscription create |
| DPDP / DSAR | [`src/server/services/dsar.ts`](src/server/services/dsar.ts) + [`account.ts`](src/server/trpc/routers/account.ts) — export, erase, consent record/withdraw, audit |
| Caching | [`src/server/redis.ts`](src/server/redis.ts) — `withCache(key, ttl, loader)` + invalidation; PDP / category / pincode keys |
| Rate limiting | [`src/server/services/rate-limit.ts`](src/server/services/rate-limit.ts) — sliding-window via Redis multi |
| Webhooks | [`src/app/api/webhooks/razorpay/route.ts`](src/app/api/webhooks/razorpay/route.ts) + [`shiprocket/route.ts`](src/app/api/webhooks/shiprocket/route.ts) — HMAC verified, idempotent via `WebhookEvent` |
| Background jobs | [`src/server/queue/`](src/server/queue/) + [`worker/index.ts`](worker/index.ts) — BullMQ; abandoned-cart, refill reminders, consult follow-ups, reservation expiry, subscription pre-charge + processing, sitemap |
| Tests | [`src/server/services/__tests__/pricing.test.ts`](src/server/services/__tests__/pricing.test.ts) — Vitest; pricing engine smoke + COD + coupon |

Docs:

- [`docs/architecture.md`](docs/architecture.md) — ASCII system diagram + trust boundaries + India residency notes
- [`docs/openapi.md`](docs/openapi.md) — every tRPC procedure + REST webhook with auth, input, side-effects, rate limits
- [`docs/security-dpdp.md`](docs/security-dpdp.md) — full DPDP §5–§16 mapping, breach SOP, DSAR runbook, sensitive-data posture

## What's stubbed (out of scaffold scope)

- **Database not provisioned** — schema is complete and ready for `db push`/`migrate dev`. Need a real Postgres + Redis URL in `.env.local`.
- **Real Razorpay account** — keys are required for payment to clear; without them the service runs in dev-mode (returns fake order ids).
- **Real MSG91 / Resend / Gupshup** — without API keys the notification service logs and records to `NotificationLog` but doesn't dispatch.
- **Real Telemed video infra** (Twilio / Daily) — `Consultation.videoRoomId` is the integration point.
- **Real product imagery** — placeholder name-in-tinted-block on PDP/cart.
- **MDX articles** — `/learn` reads a typed array; swap for Contentlayer/MDX in production.
- **Address autocomplete + pincode RTO scoring** — heuristic.
- **Phase 2 locales** (Tamil/Telugu/Bengali/Marathi).
- **Frontend ↔ tRPC client wiring** — backend exposes typed router, but the existing UI calls the Zustand stores directly. Hooking the cart/checkout pages to `trpc.cart.*`, `trpc.checkout.*` is the next step.
- **Admin UI** — admin tRPC procedures exist; no admin-only React pages yet.
- **Tests beyond pricing** — only one example test landed; the harness (Vitest + path alias) is set up so adding more is mechanical.

## Folder structure

```
web/
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── account/
│   │   │   ├── cart/
│   │   │   ├── checkout/
│   │   │   ├── consult/
│   │   │   ├── doctors/
│   │   │   ├── learn/[slug]/
│   │   │   ├── men/[concern]/[product]/
│   │   │   ├── quiz/
│   │   │   ├── error.tsx · loading.tsx · not-found.tsx
│   │   │   └── layout.tsx · page.tsx
│   │   ├── globals.css · layout.tsx
│   │   ├── opengraph-image.tsx · robots.ts · sitemap.ts
│   ├── components/
│   │   ├── cart/ · checkout/ · consult/ · product/ · quiz/
│   │   ├── site/        — header, footer, trust strip, discreet banner, consent, analytics, doctor card
│   │   └── ui/          — primitives (button, input, badge, card, accordion, radio-card, progress, stepper)
│   ├── i18n/            — next-intl routing + request config
│   ├── lib/
│   │   ├── data/        — products, doctors, learn, quiz tree
│   │   ├── seo.ts · site.ts · utils.ts
│   ├── messages/        — en.json, hi.json
│   ├── store/           — cart.ts, quiz.ts (Zustand + persist)
│   └── middleware.ts
├── tailwind.config.ts · tsconfig.json · next.config.mjs · postcss.config.mjs
└── package.json
```

## Token mapping (Tailwind ← DESIGN_SYSTEM)

- Colors: `primary` (deep teal), `secondary` (terracotta), `accent` (turmeric), 10-step warm `neutral`, success/warning/error/info — all hex from §2.1
- Typography: heading via `--font-heading` (Cabinet Grotesk), body via Inter, Devanagari via Mukta on `[lang="hi"]`
- Spacing scale overrides Tailwind defaults to match §4.1 (`p-3` = 24px, `py-10` = 80px)
- Radius: `rounded-md` = 8px, `rounded-lg` = 12px, `rounded-xl` = 20px per §4.2
- Shadows: `shadow-elev-1…5` per §4.3
- Container: 720 / 960 / 1200 / 1280 max widths per §6.1

## Known shortcuts to clean before production

1. Zustand `persist` may flash a `0` cart count during hydration — wrap with a `useHasMounted` hook for clean SSR.
2. Mobile bottom nav (UX_IA §2.3) not implemented — header dropdown is the mobile nav for now.
3. Address state field is a free text input — replace with a `Select` of Indian states.
4. `Link href` casts use `as never` for routes outside the typed `next-intl` registry; tighten by extending the registry as more pages land.
5. Lucide icons are tree-shaken via `optimizePackageImports`; verify bundle size with `next build`.
6. Keep `[Brand]` placeholder until trademark search clears Class 5 / 35 / 44 (BRAND.md §3.4).
