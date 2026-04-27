import { test as base, type APIRequestContext } from "@playwright/test";

type Session = {
  phone: string;
  accessToken: string;
  refreshToken: string;
  userId: string;
};

type Fixtures = {
  /** A logged-in customer session via dev-only OTP bypass (when E2E_DEV_OTP is set). */
  customerSession: Session;
  /** Helper for tRPC calls bypassing UI. */
  trpc: (path: string, input?: unknown, token?: string) => Promise<unknown>;
};

export const test = base.extend<Fixtures>({
  customerSession: async ({ request }, use) => {
    const phone = `9${String(Math.floor(100000000 + Math.random() * 900000000))}`;
    const code = process.env.E2E_DEV_OTP ?? "123456";

    await trpcCall(request, "auth.requestOtp", { phone });
    const verify = (await trpcCall(request, "auth.verifyOtp", { phone, code })) as {
      result: {
        data: {
          json: {
            accessToken: string;
            refreshToken: string;
            user: { id: string };
          };
        };
      };
    };
    const data = verify.result.data.json;
    await use({
      phone,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      userId: data.user.id,
    });
  },

  trpc: async ({ request }, use) => {
    await use(async (path, input, token) => trpcCall(request, path, input, token));
  },
});

async function trpcCall(
  request: APIRequestContext,
  path: string,
  input: unknown,
  token?: string
) {
  const isQuery = path.startsWith("get") || path.endsWith("Query");
  const url = `/api/trpc/${path}`;
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (token) headers["authorization"] = `Bearer ${token}`;
  const res = isQuery
    ? await request.get(`${url}?input=${encodeURIComponent(JSON.stringify({ json: input }))}`, { headers })
    : await request.post(url, {
        headers,
        data: { json: input },
      });
  if (!res.ok()) throw new Error(`tRPC ${path} failed: ${res.status()} ${await res.text()}`);
  return res.json();
}

export { expect } from "@playwright/test";
