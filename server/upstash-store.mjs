/**
 * Vercel storage adapter: Upstash Redis over its REST API (no npm dependency).
 *
 * The Vercel Upstash Redis integration injects UPSTASH_REDIS_REST_URL and
 * UPSTASH_REDIS_REST_TOKEN. Older Vercel KV projects expose
 * KV_REST_API_URL and KV_REST_API_TOKEN; both pairs are accepted.
 *
 * Data model: one Redis hash per date, key `rohan-portfolio:bookings:YYYY-MM-DD`,
 * field = time ("11:00"), value = booking JSON. HSETNX makes slot claiming atomic.
 */
const KEY_PREFIX = "rohan-portfolio:bookings:";
const TIMEOUT_MS = 8000;

export function upstashConfigFromEnv(env = process.env) {
  const url = String(env.UPSTASH_REDIS_REST_URL || env.KV_REST_API_URL || "")
    .trim()
    .replace(/\/+$/, "");
  const token = String(env.UPSTASH_REDIS_REST_TOKEN || env.KV_REST_API_TOKEN || "").trim();
  return url && token ? { url, token } : null;
}

export function createUpstashStore({ url, token, fetchImpl = fetch }) {
  async function command(args) {
    const response = await fetchImpl(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(args),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || (data && data.error)) {
      const reason = data && data.error ? data.error : `HTTP ${response.status}`;
      throw new Error(`Upstash Redis request failed: ${reason}`);
    }
    return data ? data.result : null;
  }

  function keyFor(date) {
    return `${KEY_PREFIX}${date}`;
  }

  return {
    async listBooked(date) {
      const result = await command(["HKEYS", keyFor(date)]);
      return Array.isArray(result) ? result.map(String) : [];
    },

    async claim(date, time, booking) {
      const result = await command(["HSETNX", keyFor(date), time, JSON.stringify(booking)]);
      return Number(result) === 1;
    },
  };
}
