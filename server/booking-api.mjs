/**
 * HTTP-agnostic API handler for health, slots and bookings.
 * Used by `server/index.mjs` (local Node server) and `server/vercel.mjs`.
 */
import { createBookingService } from "./booking-core.mjs";

export const BOOKING_SETUP_MESSAGE =
  "Online booking is not set up yet. Email rigave200@gmail.com to arrange a call.";
export const BOOKING_UNAVAILABLE_MESSAGE =
  "Online booking is temporarily unavailable. Email rigave200@gmail.com to arrange a call.";

export function createBookingApi({ store = null, now } = {}) {
  const service = store ? createBookingService({ store, now }) : null;

  function unavailable(error) {
    console.error("Booking storage error:", error);
    return { status: 503, payload: { ok: false, error: BOOKING_UNAVAILABLE_MESSAGE } };
  }

  async function handle({ method = "GET", pathname = "/", searchParams = null, body = undefined } = {}) {
    const allowed =
      pathname === "/api/health" || pathname === "/api/slots"
        ? "GET"
        : pathname === "/api/bookings"
          ? "POST"
          : "";

    if (allowed && method !== allowed) {
      return {
        status: 405,
        payload: { ok: false, error: "Method not allowed." },
        headers: { Allow: allowed },
      };
    }

    if (method === "GET" && pathname === "/api/health") {
      return { status: 200, payload: { ok: true, service: "rohan-portfolio-booking" } };
    }

    try {
      if (method === "GET" && pathname === "/api/slots") {
        if (!service) return { status: 503, payload: { ok: false, error: BOOKING_SETUP_MESSAGE } };
        const date =
          searchParams && typeof searchParams.get === "function" ? searchParams.get("date") ?? "" : "";
        return await service.getSlots(date);
      }
      if (method === "POST" && pathname === "/api/bookings") {
        if (!service) return { status: 503, payload: { ok: false, error: BOOKING_SETUP_MESSAGE } };
        return await service.createBooking(body);
      }
    } catch (error) {
      return unavailable(error);
    }

    return { status: 404, payload: { ok: false, error: "Unknown API route." } };
  }

  return { handle };
}
