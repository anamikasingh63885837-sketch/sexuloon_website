# [Brand] — API surface

The API is **tRPC** at `/api/trpc/{router}.{procedure}`, with REST escape hatches for webhooks.

Every procedure: input validated by Zod, output type-safe end-to-end. Auth is `Authorization: Bearer <accessToken>`. Refresh via `auth.refresh`.

## Auth (`/api/trpc/auth.*`)

| Procedure | Method | Auth | Input | Output | Rate limit | Notes |
|---|---|---|---|---|---|---|
| `auth.requestOtp` | POST mutation | none | `{ phone: string }` | `{ ok, ttl }` | 5/hr per phone, 30/hr per IP | Hashed phone in DB; OTP hashed at rest |
| `auth.verifyOtp` | POST mutation | none | `{ phone, code }` | `{ accessToken, refreshToken, accessExpiresIn, user }` | 10/hr per phone | Creates user lazily |
| `auth.refresh` | POST mutation | refresh token | `{ refreshToken }` | `{ accessToken }` | 60/hr per session | Token reuse → revoke session |
| `auth.logout` | POST mutation | yes | — | `{ ok }` | — | Revokes session |
| `auth.me` | GET query | yes | — | `User` | — | — |

## Catalog (`/api/trpc/catalog.*`)

| Procedure | Auth | Input | Cache |
|---|---|---|---|
| `catalog.productBySlug` | none | `{ slug }` | Redis 5m |
| `catalog.byConcern` | none | `{ concern }` | Redis 5m |
| `catalog.search` | none | `{ q }` | Postgres FTS, no cache |
| `catalog.pincodeCheck` | none | `{ pincode }` | client-cache 1h |

## Quiz (`/api/trpc/quiz.*`)

| Procedure | Auth | Input | Notes |
|---|---|---|---|
| `quiz.submit` | optional | `{ intent, answers }` | Returns resumeToken; sets red-flag; recommends product slug |
| `quiz.resume` | none | `{ token }` | 30-day expiring token |
| `quiz.myResponses` | yes | — | Last 5 |

## Cart (`/api/trpc/cart.*`)

| Procedure | Auth | Input |
|---|---|---|
| `cart.get` | optional | `{ guestToken? }` |
| `cart.addItem` | optional | `{ guestToken?, variantId, qty }` |
| `cart.setQty` | optional | `{ cartItemId, qty }` |
| `cart.applyCoupon` | optional | `{ cartId, code }` |
| `cart.clear` | yes | — |

## Checkout (`/api/trpc/checkout.*`)

| Procedure | Auth | Input | Side-effects |
|---|---|---|---|
| `checkout.quote` | yes | `{ cartId, couponCode?, paymentMethod?, deliveryTier? }` | none |
| `checkout.place` | yes | `{ cartId, address, paymentMethod, deliveryTier, couponCode?, subscribe, telemedConsentText }` | atomic stock reservation, encrypted address, Razorpay order created, telemed consent recorded |
| `checkout.capture` | yes | `{ orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature }` | verifies signature, marks paid, transitions order to CONFIRMED |

## Orders (`/api/trpc/orders.*`)

| Procedure | Auth | Input |
|---|---|---|
| `orders.list` | yes | `{ take? }` |
| `orders.byPublicId` | yes | `{ publicId }` |
| `orders.cancel` | yes | `{ orderId, reason? }` |

## Subscriptions (`/api/trpc/subscriptions.*`)

| Procedure | Auth | Input |
|---|---|---|
| `subscriptions.list` | yes | — |
| `subscriptions.pause` | yes | `{ subscriptionId, resumeOn? }` |
| `subscriptions.resume` | yes | `{ subscriptionId }` |
| `subscriptions.cancel` | yes | `{ subscriptionId, reason? }` |

## Consultations (`/api/trpc/consultations.*`)

| Procedure | Auth | Input | Notes |
|---|---|---|---|
| `consultations.doctors` | none | — | Public NMC reg # visible per Telemed 2020 |
| `consultations.slots` | none | `{ doctorId, date, channel }` | IST-aware |
| `consultations.book` | yes | `{ doctorId, scheduledAt, channel, telemedConsentText, recordingConsent }` | Records consent rows; conflict-checked |
| `consultations.myConsultations` | yes | — | — |
| `consultations.saveNotes` | doctor/admin | `{ consultationId, notes }` | Encrypts notes; PII access audit |

## Reviews (`/api/trpc/reviews.*`)

| Procedure | Auth | Input |
|---|---|---|
| `reviews.forProduct` | none | `{ productId, take? }` |
| `reviews.submit` | yes | `{ productId, rating, body, ... }` |
| `reviews.pending` | admin | — |
| `reviews.decide` | admin | `{ reviewId, decision, note? }` |
| `reviews.flagForRemoval` | admin | `{ reviewId, reason }` |

## Account / DPDP (`/api/trpc/account.*`)

| Procedure | Auth | Input | Notes |
|---|---|---|---|
| `account.profile` | yes | — | — |
| `account.updateProfile` | yes | `{ firstName?, locale?, birthYear? }` | Sets isAgeVerified |
| `account.setEmail` | yes | `{ email }` | Encrypted column + hash unique |
| `account.addresses` | yes | — | — |
| `account.exportMyData` | yes | — | DSAR §11 — full decrypted export |
| `account.requestErasure` | yes | — | Creates DSARRequest |
| `account.performErasure` | yes | — | Cascades; preserves financial + clinical retention |
| `account.setConsent` | yes | `{ scope, granted, policyText }` | Stores policy hash + grantee text |
| `account.consentHistory` | yes | — | — |
| `account.notificationPreferences` | yes | — | — |
| `account.setNotificationPreferences` | yes | partial booleans | Email/SMS/WhatsApp/push/marketing |

## Admin (`/api/trpc/admin.*`)

| Procedure | Auth | Input |
|---|---|---|
| `admin.recentOrders` | admin | — |
| `admin.setOrderStatus` | admin | `{ orderId, to }` |
| `admin.doctorCreate` | admin | doctor + NMC fields |
| `admin.inventoryAdjust` | admin | `{ inventoryItemId, delta, reason }` |
| `admin.invalidateProductCache` | admin | `{ slug, concern? }` |

## Webhooks (REST)

| Path | Method | Auth |
|---|---|---|
| `/api/webhooks/razorpay` | POST | HMAC-SHA256 signature header `X-Razorpay-Signature`; idempotency by `payment.id` |
| `/api/webhooks/shiprocket` | POST | HMAC-SHA256 signature header `X-Api-Signature`; idempotency by `awb:timestamp` |

Both insert into `WebhookEvent` first, then dispatch side-effects, then mark `processedAt`. Re-delivery is idempotent.

## Rate limits — defaults

| Kind | Limit | Window |
|---|---|---|
| `otp:request:phone` | 5 | 60 min |
| `otp:request:ip` | 30 | 60 min |
| `otp:resend` | 1 | 60 sec |
| `otp:verify` | 10 | 60 min |
| `auth.refresh` | 60 | 60 min per session |
| Other public mutations | 100 | 60 min per IP |

## Error envelope

tRPC errors:

```json
{
  "error": {
    "message": "Invalid coupon.",
    "code": -32600,
    "data": {
      "httpStatus": 400,
      "code": "BAD_REQUEST",
      "path": "checkout.quote",
      "zodError": null
    }
  }
}
```

Webhook responses always 200 (`ok`) on accepted, 401 on bad signature, 500 on internal error after persistence.
