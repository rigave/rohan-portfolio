/** Small HTTP helpers shared by the local server and Vercel functions. */

export function sendJson(res, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...extraHeaders,
  };

  if (typeof res.writeHead === "function") {
    res.writeHead(status, headers);
  } else {
    res.statusCode = status;
    for (const [name, value] of Object.entries(headers)) res.setHeader(name, value);
  }
  res.end(body);
}

function bodyError(message, status) {
  return Object.assign(new Error(message), { status });
}

const BODY_LIMIT = 16 * 1024;

/** Parse a body that may already be an object, string, Buffer, or undefined. */
export function parseJsonBody(input, limit = BODY_LIMIT) {
  if (input === undefined || input === null) return {};
  if (Buffer.isBuffer(input)) return parseJsonBody(input.toString("utf8"), limit);
  if (typeof input === "string") {
    if (Buffer.byteLength(input) > limit) throw bodyError("Request body is too large.", 413);
    if (!input.trim()) return {};
    try {
      return JSON.parse(input);
    } catch {
      throw bodyError("Request body must be valid JSON.", 400);
    }
  }
  if (typeof input === "object") {
    let serialized;
    try {
      serialized = JSON.stringify(input);
    } catch {
      throw bodyError("Request body must be valid JSON.", 400);
    }
    if (serialized.length > limit) throw bodyError("Request body is too large.", 413);
    return input;
  }
  throw bodyError("Request body must be valid JSON.", 400);
}

/**
 * Read a JSON request body from either a Vercel pre-parsed `req.body`
 * or a plain Node `IncomingMessage` stream.
 */
export async function readRequestJson(req, limit = BODY_LIMIT) {
  if (req && req.body !== undefined && req.body !== null) {
    return parseJsonBody(req.body, limit);
  }
  if (!req || typeof req.on !== "function") return {};

  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(bodyError("Request body is too large.", 413));
        if (typeof req.destroy === "function") req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        resolve(parseJsonBody(Buffer.concat(chunks).toString("utf8"), limit));
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", (error) => reject(error));
  });
}
