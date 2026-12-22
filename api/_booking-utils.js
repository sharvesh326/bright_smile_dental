"use strict";
const crypto = require("crypto");
const CLINIC_CONFIG = require("../js/config.js");
const MAX_BODY_BYTES = 8192; // 8 KB strict cap
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = Number(process.env.RATE_LIMIT_MAX) > 0 ? Number(process.env.RATE_LIMIT_MAX) : 30; // per hashed IP per window (best-effort in-memory)
const IDEMPOTENCY_TTL_MS = 30 * 60 * 1000; // 30 minutes (best-effort in-memory)
const MAX_CACHE_ENTRIES = 500;
const FETCH_TIMEOUT_MS = 10000;
const ALLOWED_FIELDS = new Set([
"treatment",
"preferredDate",
"preferredTime",
"fullName",
"phone",
"consent",
"source",
"language", // optional visitor UI language: en | ru | uz
"idempotencyKey",
"website", // hidden honeypot field
]);
const ALLOWED_LANGUAGES = {
en: "English (EN)",
ru: "Russian (RU)",
uz: "Uzbek (UZ)",
};
const rateLimitStore = new Map();
const idempotencyStore = new Map();
const inFlightStore = new Map();
function pruneMap(map, maxEntries, now) {
for (const [key, entry] of map.entries()) {
if (entry && entry.expiresAt <= now) map.delete(key);
}
while (map.size > maxEntries) {
const oldestKey = map.keys().next().value;
map.delete(oldestKey);
}
}
function getClientHash(req) {
const fwd = String(req.headers["x-forwarded-for"] || "");
const ip = fwd.split(",")[0].trim() || String((req.socket && req.socket.remoteAddress) || "unknown");
return crypto.createHash("sha256").update(ip).digest("hex").slice(0, 16);
}
async function checkRateLimit(clientKey) {
const now = Date.now();
pruneMap(rateLimitStore, MAX_CACHE_ENTRIES, now);
const current = rateLimitStore.get(clientKey);
if (!current || current.expiresAt <= now) {
rateLimitStore.set(clientKey, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS });
return { allowed: true, retryAfterSec: 0 };
}
if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
return {
allowed: false,
retryAfterSec: Math.max(1, Math.ceil((current.expiresAt - now) / 1000)),
};
}
current.count += 1;
return { allowed: true, retryAfterSec: 0 };
}
async function getIdempotentResponse(key) {
const now = Date.now();
pruneMap(idempotencyStore, MAX_CACHE_ENTRIES, now);
const entry = idempotencyStore.get(key);
if (!entry || entry.expiresAt <= now) return null;
return entry.value;
}
async function setIdempotentResponse(key, status, payload) {
const now = Date.now();
pruneMap(idempotencyStore, MAX_CACHE_ENTRIES, now);
idempotencyStore.set(key, {
value: { status, payload },
expiresAt: now + IDEMPOTENCY_TTL_MS,
});
}
function logSafe(level, event, details = {}) {
const entry = {
ts: new Date().toISOString(),
service: "booking-api",
event,
...details,
};
const line = JSON.stringify(entry);
if (level === "error") console.error(line);
else if (level === "warn") console.warn(line);
else console.log(line);
}
function sendJson(res, status, body, extraHeaders = {}) {
res.statusCode = status;
res.setHeader("Content-Type", "application/json; charset=utf-8");
res.setHeader("Cache-Control", "no-store, max-age=0");
res.setHeader("X-Content-Type-Options", "nosniff");
for (const [k, v] of Object.entries(extraHeaders)) {
res.setHeader(k, v);
}
res.end(JSON.stringify(body));
}
function escapeHtml(value) {
return String(value || "").replace(/[&<>"']/g, (ch) => ({
"&": "&amp;",
"<": "&lt;",
">": "&gt;",
'"': "&quot;",
"'": "&#39;",
}[ch]));
}
function sanitizeHeaderValue(value) {
return String(value || "").replace(/[\r\n\x00-\x1F\x7F]+/g, " ").trim();
}
function sanitizeTelHref(phone) {
const cleaned = String(phone || "").replace(/[^\d+]/g, "");
return `tel:${cleaned}`;
}
async function readJsonBody(req) {
const contentType = String(req.headers["content-type"] || "").toLowerCase();
if (!contentType.includes("application/json")) {
return { errorStatus: 415, errorMessage: "Requests must use Content-Type: application/json." };
}
const contentLengthHeader = req.headers["content-length"];
if (contentLengthHeader !== undefined && Number(contentLengthHeader) > MAX_BODY_BYTES) {
return { errorStatus: 413, errorMessage: "Request body is too large." };
}
if (req.body !== undefined && req.body !== null) {
if (typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
const size = Buffer.byteLength(JSON.stringify(req.body), "utf8");
if (size > MAX_BODY_BYTES) {
return { errorStatus: 413, errorMessage: "Request body is too large." };
}
if (Array.isArray(req.body)) {
return { errorStatus: 400, errorMessage: "Invalid booking payload." };
}
return { data: req.body };
}
const rawFromBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from(String(req.body), "utf8");
if (rawFromBody.length > MAX_BODY_BYTES) {
return { errorStatus: 413, errorMessage: "Request body is too large." };
}
try {
const parsed = JSON.parse(rawFromBody.toString("utf8"));
if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
return { errorStatus: 400, errorMessage: "Invalid booking payload." };
}
return { data: parsed };
} catch (_err) {
return { errorStatus: 400, errorMessage: "Malformed JSON payload." };
}
}
const chunks = [];
let totalBytes = 0;
try {
for await (const chunk of req) {
const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
totalBytes += buf.length;
if (totalBytes > MAX_BODY_BYTES) {
return { errorStatus: 413, errorMessage: "Request body is too large." };
}
chunks.push(buf);
}
} catch (_err) {
return { errorStatus: 400, errorMessage: "Could not read request body." };
}
const rawText = Buffer.concat(chunks).toString("utf8").trim();
if (!rawText) {
return { errorStatus: 400, errorMessage: "Empty request body." };
}
try {
const parsed = JSON.parse(rawText);
if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
return { errorStatus: 400, errorMessage: "Invalid booking payload." };
}
return { data: parsed };
} catch (_err) {
return { errorStatus: 400, errorMessage: "Malformed JSON payload." };
}
}
function getTodayPartsInTimezone(timeZone) {
const parts = new Intl.DateTimeFormat("en-GB", {
timeZone,
year: "numeric",
month: "2-digit",
day: "2-digit",
}).formatToParts(new Date());
const map = {};
for (const p of parts) {
if (p.type !== "literal") map[p.type] = p.value;
}
return {
year: Number(map.year),
month: Number(map.month),
day: Number(map.day),
};
}
function formatReceivedAt(dateObj, timeZone) {
return new Intl.DateTimeFormat("en-GB", {
timeZone,
weekday: "short",
day: "numeric",
month: "short",
year: "numeric",
hour: "2-digit",
minute: "2-digit",
hour12: false,
timeZoneName: "short",
}).format(dateObj);
}
function formatPreferredDateReadable(isoDate) {
const [y, m, d] = isoDate.split("-").map(Number);
const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
return new Intl.DateTimeFormat("en-GB", {
timeZone: "UTC",
weekday: "short",
day: "numeric",
month: "short",
year: "numeric",
}).format(dt);
}
function parseStrictISODate(iso) {
if (typeof iso !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
const [y, m, d] = iso.split("-").map(Number);
if (m < 1 || m > 12 || d < 1 || d > 31) return null;
const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
return null;
}
return { year: y, month: m, day: d, dayOfWeek: dt.getUTCDay(), utcNoonMs: dt.getTime() };
}
module.exports = {
crypto,
CLINIC_CONFIG,
MAX_BODY_BYTES,
RATE_LIMIT_WINDOW_MS,
RATE_LIMIT_MAX_REQUESTS,
IDEMPOTENCY_TTL_MS,
MAX_CACHE_ENTRIES,
FETCH_TIMEOUT_MS,
ALLOWED_FIELDS,
ALLOWED_LANGUAGES,
rateLimitStore,
idempotencyStore,
inFlightStore,
getClientHash,
checkRateLimit,
getIdempotentResponse,
setIdempotentResponse,
logSafe,
sendJson,
escapeHtml,
sanitizeHeaderValue,
sanitizeTelHref,
readJsonBody,
getTodayPartsInTimezone,
formatReceivedAt,
formatPreferredDateReadable,
parseStrictISODate,
};
