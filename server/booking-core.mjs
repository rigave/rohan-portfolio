/**
 * Booking rules and storage-agnostic service shared by the local Node server
 * (`server/index.mjs`) and the Vercel serverless functions (`api/*.js`).
 *
 * Calls run Monday to Saturday, 11:00 to 17:30 IST in 30-minute slots,
 * booked at least 2 hours ahead, up to 30 days out.
 */
import { randomUUID } from "node:crypto";

export const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
export const LEAD_MS = 2 * 60 * 60 * 1000;
export const HORIZON_DAYS = 30;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const SLOT_TIMES = [];
for (let minutes = 11 * 60; minutes <= 17 * 60 + 30; minutes += 30) {
  const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
  const mins = String(minutes % 60).padStart(2, "0");
  SLOT_TIMES.push(`${hours}:${mins}`);
}

export function istToday(now = Date.now()) {
  return new Date(now + IST_OFFSET_MS).toISOString().slice(0, 10);
}

export function addDays(date, days) {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

export function isRealDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function isSunday(date) {
  return new Date(`${date}T00:00:00Z`).getUTCDay() === 0;
}

export function slotMs(date, time) {
  return Date.parse(`${date}T${time}:00+05:30`);
}

export function windowError(date, now = Date.now()) {
  if (!isRealDate(date)) return "Pick a valid date.";
  const today = istToday(now);
  if (date < today) return "Pick a date from today onward.";
  if (date > addDays(today, HORIZON_DAYS)) {
    return `Pick a date within the next ${HORIZON_DAYS} days.`;
  }
  return "";
}

export function openSlots(date, bookedTimes = [], now = Date.now()) {
  if (isSunday(date)) return [];
  const taken = new Set(bookedTimes);
  return SLOT_TIMES.filter((time) => slotMs(date, time) > now + LEAD_MS && !taken.has(time));
}

/**
 * @param {object} options
 * @param {{ listBooked(date: string): Promise<string[]>, claim(date: string, time: string, booking: object): Promise<boolean> }} options.store
 * @param {() => number} [options.now]
 * @param {() => string} [options.newId]
 */
export function createBookingService({ store, now = () => Date.now(), newId = () => randomUUID() }) {
  async function getSlots(rawDate) {
    const date = typeof rawDate === "string" ? rawDate : "";
    const current = now();
    const error = windowError(date, current);
    if (error) return { status: 400, payload: { ok: false, error } };

    const closed = isSunday(date);
    const booked = closed ? [] : await store.listBooked(date);
    const slots = openSlots(date, booked, current);
    return {
      status: 200,
      payload: {
        ok: true,
        date,
        closed,
        timezone: "IST",
        horizonDays: HORIZON_DAYS,
        slots,
      },
    };
  }

  async function createBooking(rawBody) {
    const body = rawBody && typeof rawBody === "object" ? rawBody : {};
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const date = typeof body.date === "string" ? body.date : "";
    const time = typeof body.time === "string" ? body.time : "";
    const topic = typeof body.topic === "string" ? body.topic.trim() : "";
    const current = now();

    if (name.length < 2 || name.length > 80) {
      return { status: 400, payload: { ok: false, error: "Please share your name (2 to 80 characters)." } };
    }
    if (!EMAIL_RE.test(email) || email.length > 120) {
      return { status: 400, payload: { ok: false, error: "Please share a valid email address." } };
    }
    const dateError = windowError(date, current);
    if (dateError) return { status: 400, payload: { ok: false, error: dateError } };
    if (isSunday(date)) {
      return { status: 400, payload: { ok: false, error: "Calls are not booked on Sunday. Pick another date." } };
    }
    if (!SLOT_TIMES.includes(time)) {
      return { status: 400, payload: { ok: false, error: "Pick one of the listed call times." } };
    }
    if (slotMs(date, time) <= current + LEAD_MS) {
      return { status: 409, payload: { ok: false, error: "That time has passed. Pick a later slot." } };
    }
    if (topic.length > 300) {
      return { status: 400, payload: { ok: false, error: "Keep the topic note under 300 characters." } };
    }

    const booking = {
      id: newId(),
      date,
      time,
      name,
      email,
      topic,
      createdAt: new Date(current).toISOString(),
    };
    const claimed = await store.claim(date, time, booking);
    if (!claimed) {
      return { status: 409, payload: { ok: false, error: "That slot was just booked. Pick another time." } };
    }

    return {
      status: 201,
      payload: {
        ok: true,
        booking: { id: booking.id, date: booking.date, time: booking.time, email: booking.email },
      },
    };
  }

  return { getSlots, createBooking };
}
