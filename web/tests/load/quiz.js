// k6 — quiz submission load. Run: `k6 run web/tests/load/quiz.js`
import http from "k6/http";
import { check, sleep } from "k6";

const BASE = __ENV.K6_BASE_URL ?? "https://staging.brand.in";

export const options = {
  scenarios: {
    burst: {
      executor: "constant-vus",
      vus: 500,
      duration: "3m",
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<700"],
  },
};

const SAMPLE = {
  intent: "pe",
  answers: {
    intent: "pe",
    age: "22_30",
    frequency_pe: "sometimes",
    duration_pe: "1_3",
    duration_months: "3_12",
    sleep: "5_6",
    alcohol: "occ",
    smoke: "no",
    stress: "med",
    screen_cardiac: "no",
    screen_diabetes: "no",
    screen_meds: "no",
  },
};

export default function () {
  const res = http.post(`${BASE}/api/trpc/quiz.submit`, JSON.stringify({ json: SAMPLE }), {
    headers: { "content-type": "application/json" },
  });
  check(res, {
    "200 OK": (r) => r.status === 200,
    "redFlag false": (r) => {
      try {
        const j = r.json();
        return j.result.data.json.redFlagged === false;
      } catch {
        return false;
      }
    },
  });
  sleep(0.2);
}
