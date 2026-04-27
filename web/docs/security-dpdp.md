# Security + DPDP

## Cryptography

| Concern | Implementation |
|---|---|
| Data in transit | TLS 1.3 only at the edge (Cloudflare/Vercel); internal mTLS Vercel→DB |
| Data at rest | Postgres encrypted volume + column-level AES-256-GCM on PII (`/// @encrypted` columns in schema) |
| Encryption key | `PII_ENCRYPTION_KEY` (32-byte base64). Loaded from Doppler / AWS Secrets Manager in prod. Rotatable via dual-key envelope on schema migration |
| Search-safe lookup of PII | `phoneHash`, `emailHash` = HMAC-SHA256(value, key). Stored unique; raw plaintext never queried |
| OTP | Generated 6-digit, hashed at rest with SHA-256, max 5 attempts, 5-min TTL |
| JWT | HS256 access (15m) + refresh (30d). Refresh hash stored server-side; reuse detection revokes session |
| Passwords | None — phone-OTP only at MVP |

## Input validation

Every tRPC procedure has a Zod input schema. Notable validators:

- Indian mobile: `^[6-9]\d{9}$` (no +91)
- Pincode: `^\d{6}$`
- OTP: `^\d{6}$`
- Order publicId: 8-char alphabet
- Coupon code: 2–20 chars

Output passes through superjson — no string-built JSON.

## Injection

- Prisma + parameterized `$queryRaw` only (FTS uses `websearch_to_tsquery` with bound params).
- React + `dangerouslySetInnerHTML` only used for typed JSON-LD.
- Email HTML rendered through a strict allow-list helper.

## CSRF + tokens

- All mutations require `Authorization: Bearer` (no cookie-only auth) → CSRF largely moot for tRPC.
- Webhook handlers verify HMAC signatures with `timingSafeEqual`.
- Razorpay payment signature verified before order capture.

## Rate limiting

Sliding-window counters in Redis. See `docs/openapi.md` for limits per endpoint. Per-phone *and* per-IP limits on OTP request to prevent both target abuse and enumeration.

## Audit log

Every PII access (consult notes, prescriptions, DSAR exports, login/logout, privilege use) writes a row to `AuditLog` with hashed IP/UA. Read-side: `audit.list` admin procedure (not yet implemented in this scaffold; SQL or Metabase suffices for MVP).

## Secrets

- `.env.local` for dev only.
- Production: Doppler / AWS Secrets Manager / Vercel encrypted env vars.
- No secret in any committed file. `.env.example` is the contract — actual values exist nowhere in the repo.

# DPDP Act 2023 — Compliance map

| DPDP Obligation | Where it lives |
|---|---|
| **Notice** (§5) | `/legal/privacy` static page; consent banner shown on first visit |
| **Granular consent** (§6) | `ConsentRecord` table; per-scope (CARE, ANALYTICS, MARKETING, RESEARCH, TELEMEDICINE, RECORDING); withdrawable |
| **Purpose limitation** (§7) | Sexual-health quiz/consult data tagged `CARE` scope only — separately consented before any analytics use |
| **Data minimization** | Only ask what's clinically needed; quiz can be completed anonymously; phone is the only mandatory PII; email optional |
| **Right to access** (§11) | `account.exportMyData` — decrypts all PII, returns JSON. Pre-prod: enable presigned-URL S3 export |
| **Right to correction** (§12) | `account.updateProfile`, `account.setEmail` |
| **Right to erasure** (§12) | `account.requestErasure` (queues), `account.performErasure` (cascades). Financial + clinical records preserved per legal retention |
| **Consent withdrawal** (§13) | `account.setConsent` with `granted: false`; downstream services check `latestConsent` before any non-care processing |
| **Children's data** (§9) | `User.isAgeVerified`; signup blocked under 18; verifiable parental consent path is Phase 2 |
| **DPO contact** (§10(8)) | Footer, `dpo@brand.in` |
| **Grievance officer** (IT Rules 2021 + DPDP §8(10)) | Footer, `grievance@brand.in` |
| **Breach notification** (§8(6)) | Internal SOP: log → triage → 72-hour Data Protection Board notification (template under `/legal/breach.md`) |
| **Cross-border** (§16) | All processing in `ap-south-1`; no transfers to outside-India regions |
| **Reasonable security safeguards** (§8(5)) | TLS, AES-256-GCM PII columns, hashed OTPs, rate limits, audit log, automated session revocation on token reuse |

## Sensitive personal data — additional posture

Sexual-health data is treated as the most-sensitive class even though DPDP itself doesn't yet enumerate categories the way GDPR does:

- Stored in `Consultation.notes`, `Prescription.contentMd`, `QuizResponse.answers` — first two are encrypted at column level; quiz answers (no PII binding) are not encrypted but never joined to user PII unless the user authenticated.
- Read access goes through services that emit `AuditLog` rows (`audit({ action: "PII_READ" | "CONSULT_NOTE_READ" | "PRESCRIPTION_READ" })`).
- Access tied to user role (`DOCTOR` for consult notes, `PATIENT` for own records).

## DSAR runbook

| Step | Owner | SLA |
|---|---|---|
| Receive request | DPO via dashboard or `dpo@brand.in` | < 24h |
| Validate identity | DPO | < 48h |
| Generate export / queue erasure | System (`account.exportMyData`) | < 5d |
| Notify user via WhatsApp + email | Worker | same-day on completion |
| Close request | DPO | < 30d total (target 7d) |

## Children (under 18)

- Birth-year captured at first profile update.
- `isAgeVerified` flips true only when ≥18.
- Quiz allows completion at any age, but recommendation step warns minors and routes to a non-purchase path. (Phase 2 will require verifiable parental consent for under-18 PII processing per DPDP §9.)
