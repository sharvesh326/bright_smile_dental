"use strict";
const { CLINIC_CONFIG, ALLOWED_FIELDS, ALLOWED_LANGUAGES, sanitizeHeaderValue, getTodayPartsInTimezone, formatPreferredDateReadable, parseStrictISODate } = require("./_booking-utils");
function validateBookingPayload(payload) {
const keys = Object.keys(payload);
for (const key of keys) {
if (!ALLOWED_FIELDS.has(key)) {
return { valid: false, status: 400, error: "Unexpected field in booking request." };
}
}
if (payload.website !== undefined) {
if (typeof payload.website !== "string" || payload.website.length > 200) {
return { valid: false, status: 400, error: "Invalid request." };
}
if (payload.website.trim() !== "") {
return { valid: false, status: 400, error: "Unable to process this request.", isSpam: true };
}
}
const allowedSource = CLINIC_CONFIG.bookingApi.allowedSource || "website-chatbot";
if (typeof payload.source !== "string" || payload.source !== allowedSource) {
return { valid: false, status: 400, error: "Invalid booking source." };
}
if (
typeof payload.idempotencyKey !== "string" ||
payload.idempotencyKey.length < 12 ||
payload.idempotencyKey.length > 100 ||
!/^[A-Za-z0-9_-]+$/.test(payload.idempotencyKey)
) {
return { valid: false, status: 400, error: "Missing or invalid booking reference key. Please retry." };
}
if (payload.consent !== true) {
return {
valid: false,
status: 400,
error: "Please confirm consent before submitting your appointment request.",
};
}
if (typeof payload.treatment !== "string" || payload.treatment.length > 100) {
return { valid: false, status: 400, error: "Please select a valid treatment." };
}
const treatmentInput = payload.treatment.trim();
const matchedTreatment = CLINIC_CONFIG.treatments.find(
(t) => t.id === treatmentInput || t.name.toLowerCase() === treatmentInput.toLowerCase()
);
if (!matchedTreatment) {
return { valid: false, status: 400, error: "Selected treatment is not available." };
}
let language = "en";
if (payload.language !== undefined) {
if (typeof payload.language !== "string" || !Object.prototype.hasOwnProperty.call(ALLOWED_LANGUAGES, payload.language)) {
return { valid: false, status: 400, error: "Unsupported language code." };
}
language = payload.language;
}
const parsedDate = parseStrictISODate(payload.preferredDate);
if (!parsedDate) {
return { valid: false, status: 400, error: "Please choose a valid preferred date." };
}
const timeZone = CLINIC_CONFIG.clinic.timezone || "Asia/Tashkent";
const todayParts = getTodayPartsInTimezone(timeZone);
const todayUtcNoon = Date.UTC(todayParts.year, todayParts.month - 1, todayParts.day, 12, 0, 0);
const maxDaysAhead = CLINIC_CONFIG.bookingApi.maxDaysAhead || 90;
const diffDays = Math.round((parsedDate.utcNoonMs - todayUtcNoon) / (24 * 60 * 60 * 1000));
if (diffDays < 0) {
return { valid: false, status: 400, error: "Preferred date cannot be in the past." };
}
if (diffDays > maxDaysAhead) {
return {
valid: false,
status: 400,
error: `Please choose a date within the next ${maxDaysAhead} days.`,
};
}
if (CLINIC_CONFIG.hours.closedDaysOfWeek.includes(parsedDate.dayOfWeek)) {
return {
valid: false,
status: 400,
error: "The clinic is closed on Sundays. Please pick Monday to Saturday.",
};
}
if (typeof payload.preferredTime !== "string" || payload.preferredTime.length > 20) {
return { valid: false, status: 400, error: "Please choose a valid appointment time." };
}
const allowedSlots =
parsedDate.dayOfWeek === CLINIC_CONFIG.hours.saturdayDayOfWeek
? CLINIC_CONFIG.hours.saturdaySlots
: CLINIC_CONFIG.hours.weekdaySlots;
const normalizedTime = payload.preferredTime.trim();
if (!allowedSlots.includes(normalizedTime)) {
return {
valid: false,
status: 400,
error: "Selected appointment time is not available for that date.",
};
}
if (typeof payload.fullName !== "string") {
return { valid: false, status: 400, error: "Please enter your full name." };
}
const fullName = sanitizeHeaderValue(payload.fullName);
if (fullName.length < 2 || fullName.length > 80 || !/[A-Za-z\u00C0-\u024F\u0400-\u04FF]/.test(fullName)) {
return { valid: false, status: 400, error: "Please enter a valid full name (2–80 characters)." };
}
if (typeof payload.phone !== "string") {
return { valid: false, status: 400, error: "Please enter your mobile number." };
}
const phone = sanitizeHeaderValue(payload.phone);
const digitsOnly = phone.replace(/\D/g, "");
if (
phone.length < 8 ||
phone.length > 24 ||
!/^[+\d\s().-]+$/.test(phone) ||
digitsOnly.length < 9 ||
digitsOnly.length > 15
) {
return {
valid: false,
status: 400,
error: `Please enter a valid mobile number (9–15 digits, e.g. ${CLINIC_CONFIG.clinic.phoneExample || "+998 90 123 45 67"}).`,
};
}
return {
valid: true,
booking: {
treatmentId: matchedTreatment.id,
treatment: matchedTreatment.name,
preferredDate: payload.preferredDate,
preferredDateReadable: formatPreferredDateReadable(payload.preferredDate),
preferredTime: normalizedTime,
fullName,
phone,
consent: true,
source: allowedSource,
language,
idempotencyKey: payload.idempotencyKey,
},
};
}
module.exports = { validateBookingPayload };
