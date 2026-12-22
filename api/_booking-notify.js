"use strict";
const { crypto, CLINIC_CONFIG, FETCH_TIMEOUT_MS, ALLOWED_LANGUAGES, getTodayPartsInTimezone, escapeHtml, sanitizeHeaderValue, sanitizeTelHref } = require("./_booking-utils");
function generateReference(demoMode) {
const timeZone = CLINIC_CONFIG.clinic.timezone || "Asia/Tashkent";
const year = getTodayPartsInTimezone(timeZone).year;
const num = crypto.randomInt(1000, 10000);
const prefix = CLINIC_CONFIG.clinic.bookingRefPrefix || "BSD";
return demoMode ? `${prefix}-DEMO-${year}-${num}` : `${prefix}-${year}-${num}`;
}
function getNotificationConfig() {
const resendApiKey = String(process.env.RESEND_API_KEY || "").trim();
const fromEmail = String(process.env.BOOKING_FROM_EMAIL || "").trim();
const toEmail = String(process.env.CLINIC_BOOKING_EMAIL || "").trim();
const clinicName = sanitizeHeaderValue(process.env.CLINIC_NAME || CLINIC_CONFIG.clinic.name);
const webhookUrl = String(process.env.BOOKING_WEBHOOK_URL || "").trim();
const webhookSecret = String(process.env.BOOKING_WEBHOOK_SECRET || "").trim();
const webhookPrimary = String(process.env.BOOKING_WEBHOOK_PRIMARY || "").toLowerCase() === "true";
const forceDemo = String(process.env.FORCE_DEMO_MODE || "").toLowerCase() === "true";
const hasAnyEmailVar = Boolean(resendApiKey || fromEmail || toEmail);
const hasAllEmailVars = Boolean(resendApiKey && fromEmail && toEmail);
return {
resendApiKey,
fromEmail,
toEmail,
clinicName,
webhookUrl,
webhookSecret,
webhookPrimary,
forceDemo,
hasAnyEmailVar,
hasAllEmailVars,
};
}
function isValidHttpsUrl(urlStr) {
try {
const parsed = new URL(urlStr);
return parsed.protocol === "https:";
} catch (_err) {
return false;
}
}
async function fetchWithTimeout(url, options, timeoutMs = FETCH_TIMEOUT_MS) {
const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), timeoutMs);
try {
return await fetch(url, { ...options, signal: controller.signal });
} finally {
clearTimeout(timer);
}
}
function buildEmailContent(record, clinicName) {
const subject = sanitizeHeaderValue(`New appointment request — ${record.treatment} — ${record.reference}`);
const telHref = sanitizeTelHref(record.phone);
const languageLabel = ALLOWED_LANGUAGES[record.language] || "English (EN)";
const text = [
`New appointment request — ${clinicName}`,
``,
`Booking reference: ${record.reference}`,
`Patient name: ${record.fullName}`,
`Phone number: ${record.phone}`,
`Treatment: ${record.treatment}`,
`Preferred date: ${record.preferredDateReadable} (${record.preferredDate})`,
`Preferred time: ${record.preferredTime}`,
`Visitor language: ${languageLabel}`,
`Source: Website chatbot`,
`Received (${record.timezone}): ${record.receivedAtFormatted}`,
``,
`This is an appointment request, not a confirmed appointment. Please contact the patient to confirm.`,
].join("\n");
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f8f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0b242b;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f8f7;padding:24px 12px;">
<tr>
<td align="center">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#ffffff;border:1px solid #dfe9e6;border-radius:16px;overflow:hidden;">
<tr>
<td style="background-color:#0d414f;padding:22px 24px;color:#ffffff;">
<div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#a8eee0;margin-bottom:6px;">${escapeHtml(clinicName)}</div>
<h1 style="margin:0;font-size:20px;line-height:1.3;font-weight:700;color:#ffffff;">New appointment request</h1>
<div style="margin-top:8px;display:inline-block;padding:4px 10px;border-radius:999px;background-color:rgba(255,255,255,0.16);font-size:13px;font-weight:600;color:#ffffff;">Ref: ${escapeHtml(record.reference)}</div>
</td>
</tr>
<tr>
<td style="padding:20px 24px 8px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#fef5e7;border:1px solid #f3d29b;border-radius:10px;">
<tr>
<td style="padding:12px 14px;font-size:13px;line-height:1.5;color:#78350f;">
<strong>Action needed:</strong> This is an appointment request, not a confirmed appointment. Please contact the patient to confirm.
</td>
</tr>
</table>
</td>
</tr>
<tr>
<td style="padding:12px 24px 20px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
<tr>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:13px;color:#4b6369;width:38%;">Booking reference</td>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:14px;font-weight:700;color:#0b242b;">${escapeHtml(record.reference)}</td>
</tr>
<tr>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:13px;color:#4b6369;">Patient name</td>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:14px;font-weight:600;color:#0b242b;">${escapeHtml(record.fullName)}</td>
</tr>
<tr>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:13px;color:#4b6369;">Phone number</td>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:14px;font-weight:700;">
<a href="${escapeHtml(telHref)}" style="color:#0d414f;text-decoration:underline;">${escapeHtml(record.phone)}</a>
</td>
</tr>
<tr>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:13px;color:#4b6369;">Treatment</td>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:14px;font-weight:600;color:#0b242b;">${escapeHtml(record.treatment)}</td>
</tr>
<tr>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:13px;color:#4b6369;">Preferred date</td>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:14px;font-weight:600;color:#0b242b;">${escapeHtml(record.preferredDateReadable)}</td>
</tr>
<tr>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:13px;color:#4b6369;">Preferred time</td>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:14px;font-weight:600;color:#0b242b;">${escapeHtml(record.preferredTime)}</td>
</tr>
<tr>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:13px;color:#4b6369;">Visitor language</td>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:14px;color:#0b242b;">${escapeHtml(languageLabel)}</td>
</tr>
<tr>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:13px;color:#4b6369;">Source</td>
<td style="padding:10px 0;border-bottom:1px solid #edf3f1;font-size:14px;color:#0b242b;">Website chatbot</td>
</tr>
<tr>
<td style="padding:10px 0;font-size:13px;color:#4b6369;">Received</td>
<td style="padding:10px 0;font-size:14px;color:#0b242b;">${escapeHtml(record.receivedAtFormatted)} (${escapeHtml(record.timezone)})</td>
</tr>
</table>
</td>
</tr>
<tr>
<td style="padding:0 24px 24px;">
<a href="${escapeHtml(telHref)}" style="display:inline-block;padding:12px 20px;border-radius:999px;background-color:#0d414f;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">Call patient</a>
</td>
</tr>
</table>
</td>
</tr>
</table>
</body>
</html>`;
return { subject, text, html };
}
async function sendResendEmail(cfg, record) {
const { subject, text, html } = buildEmailContent(record, cfg.clinicName);
const res = await fetchWithTimeout("https://api.resend.com/emails", {
method: "POST",
headers: {
Authorization: `Bearer ${cfg.resendApiKey}`,
"Content-Type": "application/json",
"Idempotency-Key": record.idempotencyKey,
},
body: JSON.stringify({
from: cfg.fromEmail,
to: [cfg.toEmail],
subject,
text,
html,
}),
});
if (!res.ok) {
let errorName = null;
try {
const errBody = await res.json();
if (errBody && typeof errBody.name === "string") errorName = errBody.name.slice(0, 60);
} catch (_ignore) {}
return { ok: false, statusCode: res.status, errorName };
}
return { ok: true, statusCode: res.status, errorName: null };
}
async function sendBookingWebhook(cfg, record) {
if (!cfg.webhookUrl) {
return { status: "skipped" };
}
if (!isValidHttpsUrl(cfg.webhookUrl)) {
return { status: "failed", reason: "invalid_https_url" };
}
let targetUrl = cfg.webhookUrl;
if (cfg.webhookSecret) {
try {
const parsedTarget = new URL(cfg.webhookUrl);
const isAppsScript =
parsedTarget.hostname === "script.google.com" &&
parsedTarget.pathname.startsWith("/macros/s/");
const existingSecret = parsedTarget.searchParams.get("secret");
if (isAppsScript && (!existingSecret || !existingSecret.trim())) {
parsedTarget.searchParams.set("secret", cfg.webhookSecret);
targetUrl = parsedTarget.toString();
}
} catch (_ignore) {}
}
const headers = {
"Content-Type": "application/json",
};
if (cfg.webhookSecret) {
headers["X-Booking-Secret"] = cfg.webhookSecret;
}
const body = {
reference: record.reference,
receivedAt: record.receivedAt,
clinicName: cfg.clinicName,
treatment: record.treatment,
preferredDate: record.preferredDate,
preferredTime: record.preferredTime,
fullName: record.fullName,
phone: record.phone,
consent: true,
source: record.source,
language: record.language || "en",
};
try {
const res = await fetchWithTimeout(targetUrl, {
method: "POST",
headers,
body: JSON.stringify(body),
redirect: "follow",
}, 8000);
if (!res.ok) {
return { status: "failed", statusCode: res.status, reason: "http_error" };
}
let raw = "";
let parsed = null;
try {
raw = await res.text();
if (raw) parsed = JSON.parse(raw);
} catch (_ignore) {}
if (parsed && typeof parsed === "object" && parsed.ok === false) {
const safeErr = typeof parsed.error === "string" ? parsed.error.slice(0, 80) : "webhook_rejected";
return { status: "failed", statusCode: res.status, reason: safeErr };
}
if (!parsed && /<html|<!doctype/i.test(raw)) {
const hint = raw.includes("doPost") ? "missing_doPost" : (raw.includes("accounts.google.com") ? "google_auth_redirect" : "html_response");
return { status: "failed", statusCode: res.status, reason: hint };
}
const emailSent = parsed && typeof parsed === "object" && typeof parsed.emailSent === "boolean" ? parsed.emailSent : null;
return { status: "sent", statusCode: res.status, emailSent };
} catch (_err) {
return { status: "failed", reason: "network_or_timeout" };
}
}
module.exports = { generateReference, getNotificationConfig, isValidHttpsUrl, fetchWithTimeout, buildEmailContent, sendResendEmail, sendBookingWebhook };
