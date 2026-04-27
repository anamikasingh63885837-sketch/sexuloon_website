// k6 — homepage load. Run: `k6 run web/tests/load/homepage.js`
import http from "k6/http";
import { check, sleep } from "k6";
import { Trend } from "k6/metrics";

const BASE = __ENV.K6_BASE_URL ?? "https://staging.brand.in";

export const options = {
  scenarios: {
    steady: {
      executor: "constant-arrival-rate",
      rate: 1000,
      timeUnit: "1s",
      duration: "2m",
      preAllocatedVUs: 200,
      maxVUs: 800,
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(50)<300", "p(95)<500", "p(99)<1000"],
  },
};

const ttfb = new Trend("ttfb_ms", true);

export default function () {
  const res = http.get(`${BASE}/en`, { headers: { "user-agent": "k6-brand-load/1.0" } });
  check(res, {
    "status 200": (r) => r.status === 200,
    "html present": (r) => typeof r.body === "string" && r.body.includes("Real doctors"),
  });
  ttfb.add(res.timings.waiting);
  sleep(0.05);
}
