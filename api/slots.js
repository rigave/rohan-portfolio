import { handleVercelRequest } from "../server/vercel.mjs";

export default function handler(req, res) {
  return handleVercelRequest(req, res, { pathname: "/api/slots", method: "GET" });
}
