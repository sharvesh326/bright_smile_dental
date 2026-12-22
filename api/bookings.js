"use strict";
const { CLINIC_CONFIG, inFlightStore, getClientHash, checkRateLimit, getIdempotentResponse, setIdempotentResponse, logSafe, sendJson, readJsonBody, formatReceivedAt } = require("./_booking-utils");
const { validateBookingPayload } = require("./_booking-validate");
const { generateReference, getNotificationConfig, sendResendEmail, sendBookingWebhook } = require("./_booking-notify");
module.exports = async function handler(req, res) {
const startedAt = Date.now();
const clinicPhone = CLINIC_CONFIG.clinic.phoneDisplay;
if (req.method !== "POST") {
return sendJson(
res,
405,
{ ok: false, error: "Method not allowed. Use POST." },
{ Allow: "POST" }
);
}
const clientKey = getClientHash(req);
const rl = await checkRateLimit(clientKey);
if (!rl.allowed) {
logSafe("warn", "rate_limited", { clientKey, retryAfterSec: rl.retryAfterSec });
return sendJson(
res,
429,
{
ok: false,
error: `Too many requests. Please wait a few minutes or call ${clinicPhone}.`,
clinicPhone,
},
{ "Retry-After": String(rl.retryAfterSec) }
);
}
const bodyResult = await readJsonBody(req);
if (bodyResult.errorStatus) {
return sendJson(res, bodyResult.errorStatus, {
ok: false,
error: bodyResult.errorMessage,
});
}
const validation = validateBookingPayload(bodyResult.data);
if (!validation.valid) {
if (validation.isSpam) {
logSafe("warn", "honeypot_triggered", { clientKey });
}
return sendJson(res, validation.status, {
ok: false,
error: validation.error,
});
}
const booking = validation.booking;
const cached = await getIdempotentResponse(booking.idempotencyKey);
if (cached) {
logSafe("info", "idempotent_replay", {
treatmentId: booking.treatmentId,
reference: cached.payload.reference,
demoMode: Boolean(cached.payload.demoMode),
});
return sendJson(res, cached.status, cached.payload);
}
if (inFlightStore.has(booking.idempotencyKey)) {
const shared = await inFlightStore.get(booking.idempotencyKey);
return sendJson(res, shared.status, shared.payload);
}
const processPromise = (async () => {
const notifCfg = getNotificationConfig();
const timeZone = CLINIC_CONFIG.clinic.timezone || "Asia/Tashkent";
const now = new Date();
const receivedAt = now.toISOString();
const receivedAtFormatted = formatReceivedAt(now, timeZone);
const isDemoMode =
notifCfg.forceDemo ||
(!notifCfg.hasAnyEmailVar && !(notifCfg.webhookPrimary && notifCfg.webhookUrl));
if (isDemoMode) {
const reference = generateReference(true);
const payload = {
ok: true,
demoMode: true,
reference,
receivedAt,
receivedAtFormatted,
clinicPhone,
message: "Demo mode: booking validated. No real clinic has received this request.",
};
await setIdempotentResponse(booking.idempotencyKey, 200, payload);
logSafe("info", "booking_demo", {
reference,
treatmentId: booking.treatmentId,
language: booking.language,
latencyMs: Date.now() - startedAt,
});
return { status: 200, payload };
}
if (!notifCfg.hasAllEmailVars && !(notifCfg.webhookPrimary && notifCfg.webhookUrl)) {
logSafe("error", "email_config_incomplete", {
hasApiKey: Boolean(notifCfg.resendApiKey),
hasFrom: Boolean(notifCfg.fromEmail),
hasTo: Boolean(notifCfg.toEmail),
});
return {
status: 503,
payload: {
ok: false,
error: `Online booking notifications are temporarily unavailable. Please call ${clinicPhone} to arrange your visit.`,
clinicPhone,
},
};
}
const reference = generateReference(false);
const record = {
...booking,
reference,
receivedAt,
receivedAtFormatted,
timezone: timeZone,
};
let emailOk = false;
let emailStatusCode = null;
let emailErrorName = null;
if (notifCfg.hasAllEmailVars) {
try {
const emailRes = await sendResendEmail(notifCfg, record);
emailOk = emailRes.ok;
emailStatusCode = emailRes.statusCode;
emailErrorName = emailRes.errorName || null;
} catch (_err) {
emailOk = false;
emailStatusCode = 0;
emailErrorName = "network_or_timeout";
}
}
const webhookRes = await sendBookingWebhook(notifCfg, record);
if (webhookRes.status === "failed") {
logSafe("warn", "webhook_failed", {
reference,
treatmentId: booking.treatmentId,
statusCode: webhookRes.statusCode || null,
reason: webhookRes.reason || "http_error",
});
}
const succeeded = emailOk || (notifCfg.webhookPrimary && webhookRes.status === "sent");
if (!succeeded) {
logSafe("error", "booking_notification_failed", {
reference,
treatmentId: booking.treatmentId,
emailStatusCode,
emailErrorName,
webhookStatus: webhookRes.status,
latencyMs: Date.now() - startedAt,
});
return {
status: 502,
payload: {
ok: false,
error: `We couldn’t send your request right now. Please try again or call our clinic on ${clinicPhone}.`,
clinicPhone,
},
};
}
const payload = {
ok: true,
demoMode: false,
reference,
receivedAt,
receivedAtFormatted,
clinicPhone,
webhookStatus: webhookRes.status,
};
await setIdempotentResponse(booking.idempotencyKey, 200, payload);
logSafe("info", "booking_sent", {
reference,
treatmentId: booking.treatmentId,
language: booking.language,
emailOk,
webhookStatus: webhookRes.status,
webhookEmailSent: typeof webhookRes.emailSent === "boolean" ? webhookRes.emailSent : null,
latencyMs: Date.now() - startedAt,
});
return { status: 200, payload };
})();
inFlightStore.set(booking.idempotencyKey, processPromise);
try {
const result = await processPromise;
return sendJson(res, result.status, result.payload);
} catch (_err) {
logSafe("error", "unexpected_handler_error", { latencyMs: Date.now() - startedAt });
return sendJson(res, 500, {
ok: false,
error: `Something went wrong while sending your request. Please try again or call ${clinicPhone}.`,
clinicPhone,
});
} finally {
inFlightStore.delete(booking.idempotencyKey);
}
};
