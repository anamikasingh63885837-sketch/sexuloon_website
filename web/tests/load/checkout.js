// k6 — checkout API load. Run: `k6 run web/tests/load/checkout.js`
import http from "k6/http";
import { check, sleep } from "k6";

const BASE = __ENV.K6_BASE_URL ?? "https://staging.brand.in";
const TOKEN = __ENV.K6_TEST_TOKEN; // a long-lived test JWT for staging only

export const options = {
  scenarios: {
    rampup: {
      executor: "ramping-vus",
      stages: [
        { duration: "30s", target: 50 },
        { duration: "1m", target: 200 },
        { duration: "2m", target: 200 },
        { duration: "30s", target: 0 },
      ],
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.02"],
    http_req_duration: ["p(95)<800", "p(99)<1500"],
  },
};

function trpc(path, input) {
  const url = `${BASE}/api/trpc/${path}`;
  const headers = {
    "content-type": "application/json",
    authorization: `Bearer ${TOKEN}`,
  };
  return http.post(url, JSON.stringify({ json: input }), { headers });
}

export default function () {
  /** Add to cart */
  const add = trpc("cart.addItem", { variantId: "STHIR-30", qty: 1 });
  check(add, { "addItem 200": (r) => r.status === 200 });

  /** Quote */
  const quote = trpc("checkout.quote", { cartId: __ENV.K6_CART_ID, paymentMethod: "UPI", deliveryTier: "standard" });
  check(quote, { "quote 200": (r) => r.status === 200 });

  sleep(1);
}
