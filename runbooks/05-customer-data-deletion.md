# Runbook 05 — Customer Data Deletion (DSAR Erasure)

**Use when:** a user requests deletion of their data under DPDP §11(2)(d), or via the in-app self-serve flow.
**Owner:** Data Protection Officer.
**Legal max SLA:** 30 days. **Internal target:** 7 days.

## Two paths

| Path | When | Mechanism |
|---|---|---|
| **Self-serve** | User initiates from `/account` → "Delete my account" | Triggers `account.requestErasure` → DSAR row → automated execution by worker after 24h cooling-off |
| **Operator-assisted** | User emails `dpo@brand.in` or `grievance@brand.in` | DPO verifies identity → manually triggers `account.performErasure` from admin tooling |

## Identity verification (operator-assisted only)

Before deleting *anything*, verify:

1. Request comes from a phone number / email that matches the account.
2. If unsure, send an OTP to the registered phone; user must read it back.
3. If the user can't OTP (lost phone), require: full name, registered city, last order amount, last 4 digits of registered card if applicable. Two of three.

Document verification in the `DSARRequest.notes` field.

## What gets deleted vs preserved

| Data class | Action | Why |
|---|---|---|
| `User.phone / email / firstName / lastName` | **Delete** (set to null + `deletedAt`) | DPDP §11(2)(d) right to erasure |
| `Address.line1/line2/phone` | **Redact** to `[redacted]` | Same |
| `Session` | **Revoke all** | Immediate logout |
| `OtpCode` | **Delete all** | No longer needed |
| `QuizResponse` | **Soft-delete** | Sensitive personal data |
| `Review.userId` | **Anonymise** (set userId to null, preserve body) | Public reviews are about the product, not the person |
| `NotificationLog` | **Anonymise** (clear destinationHash) | Marketing record needed; PII not |
| `ConsentRecord` | **Preserve** | Legal record of what user consented to |
| `Order` (financial record) | **Preserve PII for retention period** | GST law requires invoice records 8 yr |
| `Payment` | **Preserve** | Same |
| `Consultation.notes` | **Preserve until `retentionUntil`** | Telemedicine 2020 §6.7 — minimum 3 yr |
| `Prescription.contentMd / fileKey` | **Preserve until `retentionUntil`** | Same — we hold 7 yr |
| `AuditLog` | **Preserve** | Required for forensic + regulatory review |

`account.performErasure` does the right thing automatically; this table documents the rationale.

## Mechanics

The user executes the self-serve flow:

```
/account → "Delete my account"
  → confirms via OTP
  → DSARRequest row created (kind: "erasure", status: "RECEIVED")
  → 24-hour cooling-off (user can cancel)
  → worker triggers account.performErasure
  → DSARRequest.status = "COMPLETED"
  → confirmation email sent (last comms before email is wiped)
```

Operator-assisted:

```
DPO opens Admin → DSAR Queue
  → verifies identity (notes the verification method)
  → clicks "Process Erasure"
  → calls account.performErasure(userId)
  → DSARRequest row updated
  → confirmation sent
```

## Communicating the result

Within 24 hours of completion, send the user (via still-valid contact at request time):

```
Subject: Your data deletion request is complete.

Hi [name],

Per your request on [date], we have deleted the following from our systems:

- Your profile (phone, email, name)
- All saved addresses
- Your assessment responses
- All app sessions

For legal reasons, we are required to retain the following for fixed periods:

- Order records: until [date — 8 years from last order, GST law]
- Prescription records (if any): until [date — 7 years, Telemedicine Practice Guidelines 2020]
- Consent records: indefinitely (legal record of what you consented to)
- Audit logs of system events: 7 years

These records are not used for any active processing — they exist solely to meet legal retention requirements. They will be permanently deleted after the dates above.

If you would like a copy of any data we still hold, reply to this email and we will provide it within 7 days.

Reference number: [DSARRequest.id]

— [Brand] Data Protection Officer · dpo@brand.in
```

Telemedicine retention disclosure is non-negotiable. Don't gloss over it.

## Edge cases

- **User has an active subscription** — cancel it first; then delete.
- **User has an in-flight order (placed but not delivered)** — pause deletion until order is delivered or cancelled. Communicate this back to the user.
- **User has a future-dated consultation** — cancel it; refund any consult fee; then delete.
- **User is also a doctor** — special process; coordinate with the Medical Director. NMC reg numbers and consultation history have separate retention.
- **Court order or regulatory hold** — do NOT delete. Mark `DSARRequest.status = "REJECTED"` with reason `"legal_hold"`. Notify user and counsel.

## Audit

Every step writes to `AuditLog`:

```ts
await audit({
  actorId: dpoUserId,
  targetUserId: subjectUserId,
  action: "ERASURE",
  resource: `user:${subjectUserId}`,
  metadata: { dsarId, verificationMethod, retentionExceptions: [...] },
});
```

## SLA tracking

The Admin DSAR dashboard shows:

- Open requests by age (today, 1d, 3d, 7d, 14d, > 14d)
- Average completion time (rolling 30d)
- Rejection rate + reasons

Quarterly DPO review: are we under 7 days median? Are rejections explainable?

## Annual destruction sweep

Every January, a script runs and **permanently destroys** records past their retention window:

- Orders > 8 years old
- Prescriptions past `retentionUntil`
- Audit logs > 7 years
- DSARRequest rows > 7 years (with metadata redacted, kept for trend reporting)

Script: `web/scripts/retention-sweep.ts`. Output reviewed by DPO; signed off in writing before destruction proceeds.
