/**
 * Local file store for `npm run server` (development or a single Node host).
 * Keeps every booking in a JSON array and writes atomically (temp file + rename).
 * The check-and-insert in claim() is synchronous, so concurrent local requests
 * cannot double-book a slot.
 */
import fs from "node:fs";
import path from "node:path";

export function createFileStore(dataFile) {
  function loadBookings() {
    try {
      const parsed = JSON.parse(fs.readFileSync(dataFile, "utf8"));
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      if (error && error.code === "ENOENT") return [];
      throw error;
    }
  }

  function saveBookings(list) {
    fs.mkdirSync(path.dirname(dataFile), { recursive: true });
    const temp = `${dataFile}.tmp`;
    fs.writeFileSync(temp, JSON.stringify(list, null, 2));
    fs.renameSync(temp, dataFile);
  }

  return {
    async listBooked(date) {
      return loadBookings()
        .filter((item) => item.date === date)
        .map((item) => item.time);
    },

    async claim(date, time, booking) {
      const bookings = loadBookings();
      if (bookings.some((item) => item.date === date && item.time === time)) return false;
      bookings.push(booking);
      saveBookings(bookings);
      return true;
    },
  };
}
