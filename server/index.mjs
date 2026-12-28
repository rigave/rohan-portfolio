/**
 * Local / self-hosted Node server for the portfolio.
 *
 *   GET  /api/health            -> { ok: true }
 *   GET  /api/slots?date=...    -> open 30-minute call slots for that date (IST)
 *   POST /api/bookings          -> { name, email, date, time, topic? } -> books the slot
 *   GET  *                      -> serves the built site from dist/
 *
 * Bookings are stored in server/data/bookings.json (override with BOOKINGS_FILE).
 * Calls run Monday to Saturday, 11:00 to 17:30 IST, booked at least 2 hours ahead,
 * up to 30 days out. No dependencies: run with `npm run server`.
 *
 * On Vercel the same API is served by the serverless functions in api/*.js,
 * which use Upstash Redis instead of this file (see server/upstash-store.mjs).
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createBookingApi } from "./booking-api.mjs";
import { createFileStore } from "./file-store.mjs";
import { readRequestJson, sendJson } from "./http-utils.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");
const dataFile = process.env.BOOKINGS_FILE
  ? path.resolve(process.env.BOOKINGS_FILE)
  : path.join(__dirname, "data", "bookings.json");

const PORT = Number(process.env.PORT) || 8787;
const HOST = process.env.HOST || "127.0.0.1";

const api = createBookingApi({ store: createFileStore(dataFile) });

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

async function handleApi(req, res, url) {
  try {
    const body = req.method === "POST" && url.pathname === "/api/bookings" ? await readRequestJson(req) : undefined;
    const result = await api.handle({
      method: req.method,
      pathname: url.pathname,
      searchParams: url.searchParams,
      body,
    });
    sendJson(res, result.status, result.payload, result.headers);
  } catch (error) {
    if (error && error.status) {
      sendJson(res, error.status, { ok: false, error: error.message });
      return;
    }
    throw error;
  }
}

function serveStatic(req, res, url) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    res.end("Method not allowed");
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400);
    res.end("Bad request");
    return;
  }

  const relative = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.normalize(path.join(distDir, relative));
  if (filePath !== distDir && !filePath.startsWith(distDir + path.sep)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.stat(filePath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      if (path.extname(relative) === "") {
        const indexPath = path.join(distDir, "index.html");
        if (fs.existsSync(indexPath)) {
          sendFile(req, res, indexPath, ".html");
          return;
        }
      }
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found. Run `npm run build` first so dist/ exists.");
      return;
    }
    sendFile(req, res, filePath, path.extname(filePath).toLowerCase());
  });
}

function sendFile(req, res, filePath, extension) {
  const stats = fs.statSync(filePath);
  res.writeHead(200, {
    "Content-Type": MIME[extension] || "application/octet-stream",
    "Content-Length": stats.size,
    "Cache-Control": extension === ".html" ? "no-cache" : "public, max-age=3600",
    "X-Content-Type-Options": "nosniff",
  });
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  fs.createReadStream(filePath)
    .on("error", () => res.destroy())
    .pipe(res);
}

const server = http.createServer((req, res) => {
  let url;
  try {
    url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
  } catch {
    res.writeHead(400);
    res.end("Bad request");
    return;
  }

  if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
    handleApi(req, res, url).catch((error) => {
      console.error("API error:", error);
      if (!res.headersSent) {
        sendJson(res, 500, { ok: false, error: "Something went wrong on the server. Please try again." });
      } else {
        res.end();
      }
    });
    return;
  }

  serveStatic(req, res, url);
});

server.listen(PORT, HOST, () => {
  console.log(`Portfolio booking server on http://localhost:${PORT}`);
  console.log(`Static site: ${fs.existsSync(distDir) ? "dist/ found" : "dist/ not built yet (run npm run build)"}`);
  console.log(`Bookings file: ${path.relative(root, dataFile)}`);
});
