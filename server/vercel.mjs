/**
 * Vercel serverless entry glue: maps a Vercel Node request/response pair onto
 * the shared booking API, using Upstash Redis when its env vars are present.
 */
import { BOOKING_UNAVAILABLE_MESSAGE, createBookingApi } from "./booking-api.mjs";
import { readRequestJson, sendJson } from "./http-utils.mjs";
import { createUpstashStore, upstashConfigFromEnv } from "./upstash-store.mjs";

export function createStoreFromEnv(env = process.env) {
  const config = upstashConfigFromEnv(env);
  return config ? createUpstashStore(config) : null;
}

export async function handleVercelRequest(req, res, { pathname, method }) {
  const requestMethod = req.method ?? "GET";
  if (requestMethod !== method) {
    res.setHeader("Allow", method);
    return sendJson(res, 405, { ok: false, error: "Method not allowed." });
  }

  try {
    const body = method === "POST" ? await readRequestJson(req) : undefined;
    const url = new URL(req.url ?? "/", "http://localhost");
    if (req.query && typeof req.query === "object") {
      for (const [key, value] of Object.entries(req.query)) {
        if (value === undefined || url.searchParams.has(key)) continue;
        url.searchParams.set(key, Array.isArray(value) ? String(value[0]) : String(value));
      }
    }

    const api = createBookingApi({ store: createStoreFromEnv() });
    const result = await api.handle({
      method: requestMethod,
      pathname,
      searchParams: url.searchParams,
      body,
    });
    return sendJson(res, result.status, result.payload, result.headers);
  } catch (error) {
    if (error && error.status) {
      return sendJson(res, error.status, { ok: false, error: error.message });
    }
    console.error("Booking function error:", error);
    return sendJson(res, 503, { ok: false, error: BOOKING_UNAVAILABLE_MESSAGE });
  }
}
