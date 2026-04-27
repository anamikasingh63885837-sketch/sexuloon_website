# Runbook 06 — Pre-Launch Checklist

**Use:** counted by the Launch Manager from T-30 to T-1; every item gates the next phase.
**Owner:** Launch Manager. Each line has a sign-off owner.
**Total:** 120 items across 12 sections.

> Mark `[x]` when verified by name (e.g., `[x] @rohan 2026-04-25`). Empty `[ ]` blocks the launch.

## A · Domain · DNS · Email (10)

- [ ] `brand.in` registered, locked at registrar, 2FA on registrar account
- [ ] Cloudflare nameservers set; DNSSEC enabled
- [ ] All required A / CNAME records resolve (`apex`, `www`, `api`, `cdn`, `admin`, `status`) — verify with `dig +short`
- [ ] SSL: TLS 1.3 only; no TLS 1.0 / 1.1; verified via SSL Labs (A grade min)
- [ ] HSTS preload submitted; `max-age=63072000; includeSubDomains; preload` confirmed
- [ ] SPF record published and validating: `v=spf1 include:_spf.resend.com -all`
- [ ] DKIM signed by Resend on a test send; DKIM_PASS in headers
- [ ] DMARC at `p=quarantine` with rua/ruf email landing in inbox
- [ ] MTA-STS policy file at `mta-sts.brand.in/.well-known/mta-sts.txt`
- [ ] TLS-RPT email landing in inbox

## B · Legal pages (10)

- [ ] `/legal/terms` published, reviewed by counsel, dated
- [ ] `/legal/privacy` (DPDP-compliant; sensitive-personal-data notice included)
- [ ] `/legal/refund` matches product money-back policy
- [ ] `/legal/shipping` matches Shiprocket SLAs and COD posture
- [ ] `/legal/disclaimers` (Magic Remedies Act, AYUSH, ASCI)
- [ ] `/legal/dpdp` (data principal rights, DPO contact, grievance officer)
- [ ] `/legal/telemed` (telemedicine consent text — exact text used at consult)
- [ ] CIN, GSTIN, registered office, customer-care number visible in footer + on contact page (Consumer Protection E-commerce Rules 2020)
- [ ] Country of origin visible on every product page
- [ ] Grievance Officer name + email + phone in footer (IT Rules 2021 + DPDP)

## C · Compliance (10)

- [ ] AYUSH license number visible on every PDP eyebrow + footer + label
- [ ] Manufacturer name + license + GMP cert in footer
- [ ] Per-batch COA accessible from each PDP
- [ ] Disclaimer footer on every PDP and each Learn article
- [ ] All published copy passed through banned-phrases audit (zero hits)
- [ ] Doctor profiles render NMC reg #
- [ ] Telemedicine consent screen mandatory before any consult
- [ ] DPDP consent banner shows on first visit; granular preferences work
- [ ] DSAR self-serve (export + erase) reachable from `/account`
- [ ] CERT-In / DPDP breach SOP documented and printed for the war-room

## D · Product · Inventory (10)

- [ ] All MVP SKUs created with correct slug, name, AYUSH lic, GST rate, pack-size variants
- [ ] All variants have `priceINRPaise` and `packDays` set; strike-through where genuine
- [ ] Initial inventory loaded; reorder levels set
- [ ] Photography shot, edited, AVIF/WebP'd, alt text written, no stock-photo bedroom imagery
- [ ] Ingredients table on every PDP with mg + source + tested-for
- [ ] FAQs minimum 6 per PDP, doctor-reviewed
- [ ] Timeline / week-by-week table per PDP
- [ ] Doctor quote + photo + reg # per PDP
- [ ] Cross-sell rules empty by default (no algorithmic upsell at launch)
- [ ] Stock-out behaviour tested: PDP shows "Notify me", no orphan adds

## E · Payments · Logistics (12)

- [ ] Razorpay live keys stored in Doppler; test transaction on production amount of ₹1
- [ ] Razorpay webhook URL `https://brand.in/api/webhooks/razorpay` configured + signature secret in env
- [ ] Razorpay Payment Aggregator (PA) status confirmed for category — live, not under review
- [ ] UPI tested with at least 2 banks (HDFC, SBI, ICICI, Axis)
- [ ] Card tested with 3DS challenge flow
- [ ] COD test order from a real pincode (Mumbai + Tier-2)
- [ ] Pay-later (Simpl / LazyPay) test flow if enabled
- [ ] Shiprocket integration tested with real pincode → AWB generated → tracking URL works
- [ ] Shiprocket webhook URL `https://brand.in/api/webhooks/shiprocket` + signature
- [ ] Pincode allowlist loaded; 0001-99-prefixes excluded
- [ ] COD high-RTO pincodes blocked + UPI-only message displayed
- [ ] Refund SOP tested: Razorpay refund → `Refund` row → audit log

## F · Auth · Sessions (8)

- [ ] MSG91 OTP delivers within 10s on Airtel, Jio, Vi (test on each)
- [ ] OTP rate limits trigger as designed (per-phone, per-IP, resend cooldown)
- [ ] JWT secrets rotated since dev; `PII_ENCRYPTION_KEY` is 32-byte production value
- [ ] Refresh-token reuse detection tested (manual replay attempt revokes session)
- [ ] Auto-logout after 5 min idle on shared-device toggle
- [ ] `/api/healthz` returns 200 + DB + Redis OK
- [ ] CSRF moot (Bearer-only); HSTS verified
- [ ] SameSite=Strict on the auth cookie if used

## G · Notifications (10)

- [ ] Resend sending domain verified; first transactional email landed in Gmail / Outlook / Apple Mail (no spam)
- [ ] MSG91 DLT registration complete for OTP + transactional templates
- [ ] Gupshup WhatsApp Business approved under "Health & Wellness" category
- [ ] Welcome W1 email triggered on quiz completion
- [ ] Order-confirmed email + WhatsApp triggered on first order
- [ ] Out-for-delivery WhatsApp triggered by Shiprocket webhook
- [ ] Day-21 follow-up email + WhatsApp scheduled correctly
- [ ] Refill reminder R1 + R2 sequence runs against a seeded subscription
- [ ] STOP keyword in WhatsApp opts-out + flips `NotificationPreference.whatsapp = false`
- [ ] Tab-title and subject lines never include SKU / condition (per UX_IA §5.4)

## H · Observability · Backups (10)

- [ ] Sentry DSN bound for prod; first error captured + redacted (no email/phone)
- [ ] Axiom dataset created; Pino logs flowing; nightly grep for PII = 0 hits
- [ ] Better Stack on-call schedule live; pager test successful
- [ ] Grafana Cloud dashboards: order funnel, payment health, consult queue, error budget — populated
- [ ] Status page `status.brand.in` linked + accessible
- [ ] Neon snapshots verified; PITR window 30 days
- [ ] Restore drill executed once on staging; sign-off in `runbooks/restore-drill-2026-04-XX.md`
- [ ] R2 versioning + cross-bucket replication enabled
- [ ] Object lock on audit-log cold archive
- [ ] Logs region-residency confirmed (ap-south-1 or India-only datacentre)

## I · Security (10)

- [ ] Cloudflare WAF rules from `infra/cloudflare.tf` applied; visible in dashboard
- [ ] Bot-management Super Bot Fight Mode on
- [ ] CSP headers landing on every response; nonce per request
- [ ] HSTS preload submitted at hstspreload.org
- [ ] Pen-test (CERT-In empanelled) executed; all `high+critical` closed; report archived
- [ ] CodeQL clean; Snyk no `high+critical` open; Dependabot up-to-date
- [ ] Gitleaks pre-commit hook installed locally for all engineers
- [ ] Branch protection on `main`, `develop`; signed commits required; force-push disabled
- [ ] Secrets in Doppler / Vercel encrypted; no `.env` committed (gitleaks check)
- [ ] Annual key-rotation plan calendared; quarterly review

## J · Operations · Support (10)

- [ ] Customer-support helpdesk (Freshdesk / Zoho) + macros for top FAQs
- [ ] WhatsApp Business front desk live; office-hours auto-reply set; SLA = 4 business hours
- [ ] Email aliases: `care@`, `dpo@`, `grievance@`, `dmarc@`, `tlsrpt@`, `support@`
- [ ] Support team trained on category-specific phrasing (banned phrases avoided)
- [ ] Support team trained on red-flag escalation (chest pain, suicidal ideation → emergency message + doctor flag)
- [ ] Refund SOP documented for support team
- [ ] Order-cancellation SOP documented
- [ ] Privacy / DSAR SOP for support → DPO handoff
- [ ] On-call rotation set (eng + medical director) with PagerDuty schedule
- [ ] War-room Slack channel `#launch-day` pre-staffed with eng + ops + medical + legal

## K · Doctor panel (8)

- [ ] At least 4 doctors onboarded (BAMS + MBBS mix; matched to MVP SKU classes)
- [ ] All NMC reg numbers verified on the NMC online roll
- [ ] All signed contracts including code-of-ethics + scope-of-practice + recording disclosure
- [ ] All doctors trained on diagnostic protocol + red-flag referral
- [ ] All doctors verified on telemed platform; first test consults completed
- [ ] Doctor-side admin tooling tested for note-saving + Rx draft (where applicable)
- [ ] Doctor availability schedules in Postgres for first 4 weeks
- [ ] Backup-doctor cover plan if a panel doctor is unreachable

## L · Soft-launch group + analytics + final polish (12)

- [ ] 100 closed-beta users invited (founder network + Reddit + small Hindi YouTube)
- [ ] Free-product allocation for beta budgeted
- [ ] Beta feedback channel (Slack or Discord) staffed
- [ ] GA4 + Meta Pixel + Microsoft Clarity firing only after consent (verify via incognito)
- [ ] Conversions API server-side firing on `purchase`, `quiz_complete`, `consult_booked`
- [ ] Sitemap submitted in Google Search Console (en + hi)
- [ ] Bing Webmaster Tools verified
- [ ] Robots.txt verified; `noindex` on `/checkout`, `/cart`, `/account`, `/quiz/result/*`
- [ ] Lighthouse: ≥ 90 perf, ≥ 95 a11y, ≥ 95 SEO on home + PDP + quiz + learn-article
- [ ] Manual Hindi review on a Redmi 9 / 360px viewport
- [ ] Cross-browser smoke matrix (Chrome, Safari iOS, Samsung Internet, Firefox) signed off
- [ ] Press kit drafted (founder bios, doctor bios, photography, fact sheet)

---

## Sign-off matrix

A pre-launch is considered complete only when each section has the corresponding owner's name + date next to the section title in the team's launch tracker:

| Section | Owner |
|---|---|
| A Domain | DevOps |
| B Legal | Legal Counsel |
| C Compliance | DPO + Medical Director |
| D Product | Product Manager + Brand |
| E Payments / Logistics | Eng + Ops |
| F Auth | Security |
| G Notifications | Growth + Eng |
| H Observability | DevOps |
| I Security | Security + CTO |
| J Support | Customer Success |
| K Doctors | Medical Director |
| L Polish | Launch Manager |

A missing sign-off in any section delays the launch. No exceptions.
