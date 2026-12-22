window.__SmileChat = (function () {
const cfg = window.CLINIC_CONFIG;
const i18n = window.CLINIC_I18N;
const PROMPT_SESSION_KEY = "brightSmileDental_promptDismissed_v1";
const DEMO_REF_SESSION_KEY = "brightSmileDental_lastDemoRef_v1";
const UZ_WEEKDAYS = ["Yak", "Du", "Se", "Cho", "Pa", "Ju", "Sha"];
const UZ_MONTHS = ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"];
const TREATMENT_KEYWORDS = {
"check-up": [
"check-up", "checkup", "check up", "exam", "examination", "general", "routine",
"осмотр", "проверк", "диагностик", "консультаци", "прием врача",
"ko'rik", "korik", "tekshiruv", "ko'rish", "korish", "stomatolog ko'rigi",
],
hygiene: [
"cleaning", "clean", "hygiene", "hygienist", "scale", "polish", "stain", "plaque",
"чистк", "гигиен", "налет", "налёт", "камень", "полировк", "ультразвук",
"tozalash", "gigiyena", "gigiye", "tosh", "karash", "silliqlash",
],
whitening: [
"whitening", "whiten", "white", "bleach", "brighten", "brighter", "yellow",
"отбелив", "белые", "белее", "осветл", "желт", "жёлт",
"oqartir", "oq", "sarg'ish", "sargish", "yorqin",
],
invisalign: [
"invisalign", "aligner", "aligners", "brace", "braces", "straight", "straighten", "ortho",
"элайнер", "инвизилайн", "брекет", "выровн", "прикус", "ортодонт",
"elayner", "breket", "tekislash", "tishlam", "ortodont",
],
implants: [
"implant", "implants", "missing tooth", "missing teeth", "crown", "replace",
"имплант", "коронк", "нет зуба", "восстанов", "протез",
"implant", "toj", "tish yo'q", "tiklash", "protez",
],
emergency: [
"emergency", "urgent", "pain", "toothache", "ache", "swelling", "swollen", "bleeding", "broken", "chipped", "hurt", "hurts",
"срочн", "экстрен", "острая", "боль", "болит", "зубная боль", "опух", "отек", "отёк", "кровоточ", "сломал", "скол", "флюс", "невыносим",
"shoshilinch", "favqulodda", "og'riq", "ogriq", "og'riyapti", "ogriyapti", "og'riydi", "shish", "qon", "sindi", "sinib", "tez yordam", "zudlik",
],
};
let widget, windowEl, launcher, messagesEl, formEl, inputEl, feedbackEl;
let restartBtn, closeBtn, promptBubble, promptTrigger, promptClose;
let currentLang = (cfg.i18n && cfg.i18n.defaultLanguage) || "en";
let isOpen = false;
let hasInitialized = false;
let isTyping = false;
let isSubmitting = false;
let typingTimer = null;
let promptTimer = null;
let lastTriggerEl = null;
let activeControlsEl = null;
let lastSummaryRefs = null;
let pendingLangSync = false;
const SC = {
cfg, i18n, PROMPT_SESSION_KEY, DEMO_REF_SESSION_KEY, UZ_WEEKDAYS, UZ_MONTHS, TREATMENT_KEYWORDS,
widget: null, windowEl: null, launcher: null, messagesEl: null, formEl: null, inputEl: null, feedbackEl: null,
restartBtn: null, closeBtn: null, promptBubble: null, promptTrigger: null, promptClose: null,
currentLang, isOpen, hasInitialized, isTyping, isSubmitting,
typingTimer, promptTimer, lastTriggerEl, activeControlsEl, lastSummaryRefs,
pendingLangSync, state: null,
};
function generateIdempotencyKey() {
if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
return `bk_${crypto.randomUUID().replace(/-/g, "")}`;
}
const rand = Math.random().toString(36).slice(2, 12);
const ts = Date.now().toString(36);
return `bk_${ts}_${rand}`;
}
function createEmptyDraft() {
return {
treatmentId: null,
treatmentName: "",
treatmentPrice: "",
dateISO: "",
dateLabel: "",
time: "", // Canonical slot value sent to /api/bookings (e.g. "9:00 AM")
fullName: "",
phone: "",
idempotencyKey: SC.generateIdempotencyKey(),
};
}
function d() {
return SC.i18n[SC.currentLang] || SC.i18n.en;
}
function cb() {
return SC.d().chatbot;
}
function bk() {
return SC.d().chatbot.booking;
}
function interpolate(template, vars = {}) {
return String(template || "").replace(/\{(\w+)\}/g, (_match, key) =>
vars[key] !== undefined && vars[key] !== null ? String(vars[key]) : ""
);
}
function escapeHtml(str) {
return String(str || "").replace(/[&<>"']/g, (ch) => ({
"&": "&amp;",
"<": "&lt;",
">": "&gt;",
'"': "&quot;",
"'": "&#39;",
}[ch]));
}
function normalizeText(text) {
return String(text || "")
.toLowerCase()
.replace(/[\u2018\u2019\u02BC\u02BB\u02BD`]/g, "'")
.trim();
}
function getTreatmentDisplay(treatment) {
const tCopy = SC.d().treatments.items[treatment.id] || {};
const name = tCopy.name || treatment.name;
const description = tCopy.description || "";
const priceLabel =
treatment.priceFrom === null || treatment.priceFrom === undefined
? SC.d().priceFree
: SC.interpolate(SC.d().priceFrom, {
symbol: SC.cfg.clinic.currencySymbol || "$",
amount: treatment.priceFrom,
});
const duration = SC.interpolate(SC.d().durationLabel, { mins: treatment.durationMinutes || 30 });
return { id: treatment.id, name, description, priceLabel, duration };
}
function formatSlotLabel(canonicalSlot) {
if (SC.currentLang === "en") return canonicalSlot;
return (SC.cfg.hours.slotLabels24h && SC.cfg.hours.slotLabels24h[canonicalSlot]) || canonicalSlot;
}
function nowTimeLabel() {
const opts = { hour: "2-digit", minute: "2-digit" };
if (SC.currentLang === "uz") {
const now = new Date();
return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}
return new Date().toLocaleTimeString(SC.d().locale || "en-GB", opts);
}
function formatDateISO(dateObj) {
const y = dateObj.getFullYear();
const m = String(dateObj.getMonth() + 1).padStart(2, "0");
const day = String(dateObj.getDate()).padStart(2, "0");
return `${y}-${m}-${day}`;
}
function parseISODate(iso) {
const parts = String(iso).split("-").map(Number);
if (parts.length !== 3 || parts.some(isNaN)) return null;
const dt = new Date(parts[0], parts[1] - 1, parts[2]);
dt.setHours(0, 0, 0, 0);
return dt;
}
function formatReadableDate(iso, withYear = true) {
const dt = SC.parseISODate(iso);
if (!dt) return iso;
if (SC.currentLang === "uz") {
const wd = SC.UZ_WEEKDAYS[dt.getDay()];
const mon = SC.UZ_MONTHS[dt.getMonth()];
return withYear
? `${wd}, ${dt.getDate()}-${mon} ${dt.getFullYear()}`
: `${wd}, ${dt.getDate()}-${mon}`;
}
const opts = withYear
? { weekday: "short", day: "numeric", month: "short", year: "numeric" }
: { weekday: "short", day: "numeric", month: "short" };
return dt.toLocaleDateString(SC.d().locale || "en-GB", opts);
}
function getMaxBookingDateISO() {
const maxDays = (SC.cfg.bookingApi && SC.cfg.bookingApi.maxDaysAhead) || 90;
const maxDt = new Date();
maxDt.setHours(0, 0, 0, 0);
maxDt.setDate(maxDt.getDate() + maxDays);
return SC.formatDateISO(maxDt);
}
function getNextOpenDates(count) {
const results = [];
const cursor = new Date();
cursor.setHours(0, 0, 0, 0);
cursor.setDate(cursor.getDate() + 1);
let guard = 0;
while (results.length < count && guard < 30) {
if (!SC.cfg.hours.closedDaysOfWeek.includes(cursor.getDay())) {
const iso = SC.formatDateISO(cursor);
results.push({
iso,
label: SC.formatReadableDate(iso, false),
fullLabel: SC.formatReadableDate(iso, true),
});
}
cursor.setDate(cursor.getDate() + 1);
guard += 1;
}
return results;
}
function getSlotsForDate(iso) {
const dt = SC.parseISODate(iso);
if (!dt) return SC.cfg.hours.weekdaySlots;
if (dt.getDay() === SC.cfg.hours.saturdayDayOfWeek) {
return SC.cfg.hours.saturdaySlots;
}
return SC.cfg.hours.weekdaySlots;
}
function saveNonSensitiveDemoRef(reference, treatmentId, dateISO, time) {
try {
sessionStorage.setItem(
SC.DEMO_REF_SESSION_KEY,
JSON.stringify({ reference, treatmentId, dateISO, time, demoMode: true })
);
} catch (_err) {
}
}
function loadNonSensitiveDemoRef() {
try {
const raw = sessionStorage.getItem(SC.DEMO_REF_SESSION_KEY);
return raw ? JSON.parse(raw) : null;
} catch (_err) {
return null;
}
}
function validatePhone(value) {
const cleaned = value.trim();
const allowedChars = /^[+\d\s().-]+$/.test(cleaned);
const digitsOnly = cleaned.replace(/\D/g, "");
return (
allowedChars &&
cleaned.length >= 8 &&
cleaned.length <= 24 &&
digitsOnly.length >= 9 &&
digitsOnly.length <= 15
);
}
function validateName(value) {
const cleaned = value.trim();
return (
cleaned.length >= 2 &&
cleaned.length <= 80 &&
/[a-zA-Z\u00C0-\u024F\u0400-\u04FF]/.test(cleaned)
);
}
function findTreatmentById(id) {
return SC.cfg.treatments.find((t) => t.id === id) || null;
}
function findTreatmentInText(normalizedText) {
for (const t of SC.cfg.treatments) {
const localized = SC.getTreatmentDisplay(t);
if (normalizedText.includes(SC.normalizeText(t.name))) return t;
if (normalizedText.includes(SC.normalizeText(localized.name))) return t;
const kws = SC.TREATMENT_KEYWORDS[t.id] || [];
for (const kw of kws) {
if (normalizedText.includes(SC.normalizeText(kw))) return t;
}
}
return null;
}
Object.assign(SC, { generateIdempotencyKey, createEmptyDraft, d, cb, bk, interpolate, escapeHtml, normalizeText, getTreatmentDisplay, formatSlotLabel, nowTimeLabel, formatDateISO, parseISODate, formatReadableDate, getMaxBookingDateISO, getNextOpenDates, getSlotsForDate, saveNonSensitiveDemoRef, loadNonSensitiveDemoRef, validatePhone, validateName, findTreatmentById, findTreatmentInText });
SC.state = {
mode: "idle",
editingReturnToSummary: false,
consentChecked: false,
draft: SC.createEmptyDraft(),
};
return SC;
})();
