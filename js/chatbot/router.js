(function (SC) {
function updateComposerPlaceholder() {
if (!SC.inputEl) return;
const p = SC.bk().placeholders;
const raw = p[SC.state.mode] || p.idle;
SC.inputEl.placeholder = SC.interpolate(raw, { phoneExample: SC.cfg.clinic.phoneExample });
}
function focusInputSoon() {
setTimeout(() => {
if (SC.isOpen && SC.inputEl && window.innerWidth > 640) {
SC.inputEl.focus();
}
}, SC.cfg.chatbot.typingDelayMs + 80);
}
function handleQuickAction(action) {
switch (action) {
case "book": SC.startBookingFlow(); break;
case "prices": SC.showPricesFlow(); break;
case "hours": SC.showHoursFlow(); break;
case "location": SC.showLocationFlow(); break;
case "contact": SC.showContactFlow(); break;
case "emergency": SC.showEmergencyFlow(); break;
default: SC.showMainMenuPrompt();
}
}
function matchesAny(text, phrases) {
return phrases.some((p) => text.includes(p));
}
function handleUserMessage(rawText) {
if (SC.isSubmitting) return;
const text = rawText.trim();
if (!text) {
SC.showInputFeedback(SC.cb().emptyFeedback);
return;
}
SC.showInputFeedback("");
const norm = SC.normalizeText(text);
const isConfirmWord = /^(yes|confirm|ok|okay|looks good|book it|send|да|подтверждаю|ок|отправить|хорошо|верно|ha|tasdiqlayman|yubor|mayli|yaxshi|to'g'ri|togri)$/.test(norm);
if (SC.state.mode === "book_summary" && isConfirmWord) {
if (!SC.state.consentChecked) {
if (SC.lastSummaryRefs && SC.lastSummaryRefs.consentErr) {
SC.lastSummaryRefs.consentErr.textContent = SC.bk().consentRequired;
SC.lastSummaryRefs.consentErr.hidden = false;
SC.scrollToBottom();
}
return;
}
SC.submitBookingToBackend();
return;
}
SC.appendUserMessage(text);
const isEmergency = SC.matchesAny(norm, SC.TREATMENT_KEYWORDS.emergency);
if (isEmergency) {
SC.showEmergencyFlow();
return;
}
if (/^(restart|reset|start over|home|menu|заново|сначала|меню|главное меню|boshidan|menyu|asosiy menyu)$/.test(norm)) {
SC.showGreeting(240);
return;
}
if (SC.state.mode === "book_name") {
if (!SC.validateName(text)) {
SC.botSay({ text: SC.bk().invalidName });
return;
}
SC.state.draft.fullName = text;
SC.state.draft.idempotencyKey = SC.generateIdempotencyKey();
if (SC.state.editingReturnToSummary) {
SC.state.editingReturnToSummary = false;
SC.askForConfirmation();
} else {
SC.askForPhone();
}
return;
}
if (SC.state.mode === "book_phone") {
if (!SC.validatePhone(text)) {
SC.askForPhone(true);
return;
}
SC.state.draft.phone = text;
SC.state.draft.idempotencyKey = SC.generateIdempotencyKey();
SC.state.editingReturnToSummary = false;
SC.askForConfirmation();
return;
}
if (SC.state.mode === "book_treatment") {
const matched = SC.findTreatmentInText(norm);
if (matched) {
const info = SC.getTreatmentDisplay(matched);
SC.state.draft.treatmentId = matched.id;
SC.state.draft.treatmentName = info.name;
SC.state.draft.treatmentPrice = info.priceLabel;
SC.state.draft.idempotencyKey = SC.generateIdempotencyKey();
if (SC.state.editingReturnToSummary) {
SC.state.editingReturnToSummary = false;
SC.askForConfirmation();
} else {
SC.askForDate();
}
return;
}
}
if (SC.state.mode === "book_time") {
const slots = SC.getSlotsForDate(SC.state.draft.dateISO);
const compactNorm = norm.replace(/\s+/g, "");
const foundSlot = slots.find((s) => {
const s24 = SC.formatSlotLabel(s).toLowerCase();
return (
norm.includes(s.toLowerCase()) ||
compactNorm.includes(s.replace(/\s+/g, "").toLowerCase()) ||
norm.includes(s24)
);
});
if (foundSlot) {
SC.state.draft.time = foundSlot;
SC.state.draft.idempotencyKey = SC.generateIdempotencyKey();
if (SC.state.editingReturnToSummary) {
SC.state.editingReturnToSummary = false;
SC.askForConfirmation();
} else {
SC.askForName();
}
return;
}
}
if (SC.state.mode === "book_summary" && SC.matchesAny(norm, ["edit", "change", "измен", "o'zgartir", "ozgartir"])) {
SC.askWhichFieldToEdit();
return;
}
const wantsBook = SC.matchesAny(norm, [
"book", "appointment", "schedule", "reserve", "slot", "visit",
"запис", "заброн", "бронь", "прием", "приём", "визит", "слот", "окошк",
"yozil", "qabul", "bron", "band", "uchrashuv", "ko'rikka", "korikka",
]);
const wantsPrice = SC.matchesAny(norm, [
"price", "prices", "cost", "costs", "fee", "fees", "how much", "$", "usd", "dollar", "dollars", "quote", "expensive", "pay", "free",
"цена", "цены", "цене", "стоимость", "стоит", "сколько", "прайс", "доллар", "оплат", "бесплатн", "дорог", "тариф", "расценк",
"narx", "narxi", "narxlar", "qancha", "necha", "pul", "dollar", "to'lov", "tolov", "bepul", "qimmat", "arzon", "xarajat",
]);
const wantsHours = SC.matchesAny(norm, [
"hour", "hours", "open", "opening", "close", "closing", "timing", "times", "when", "saturday", "sunday", "weekend", "evening", "late",
"час", "часы", "время", "график", "расписан", "работает", "работаете", "открыт", "открыто", "закрыт", "закрыто", "когда", "суббот", "воскресен", "выходн", "вечер", "будн",
"vaqt", "vaqti", "soat", "ish vaqti", "ochiq", "yopiq", "ishlay", "ishlaysiz", "qachon", "shanba", "yakshanba", "dam olish", "kechqurun", "kechki",
]);
const wantsLocation = SC.matchesAny(norm, [
"location", "address", "where", "map", "direction", "directions", "tashkent", "amir temur", "metro", "uzbekistan", "find you",
"адрес", "где", "находит", "локац", "карта", "карте", "ташкент", "амир", "темур", "метро", "добраться", "узбекистан", "проспект",
"manzil", "qayerda", "qayerga", "joylash", "xarita", "toshkent", "amir temur", "metro", "borish", "o'zbekiston", "ozbekiston", "ko'cha", "kocha",
]);
const wantsCancel = SC.matchesAny(norm, [
"cancel", "cancellation", "reschedule", "rebook", "move my", "change my", "refund",
"отмен", "перенес", "перезапис", "изменить запись", "возврат",
"bekor", "ko'chir", "kochir", "o'zgartir", "ozgartir", "qaytar",
]);
const wantsHuman = SC.matchesAny(norm, [
"human", "reception", "receptionist", "staff", "person", "speak", "talk", "call", "phone", "email", "number", "agent", "someone", "contact",
"человек", "ресепшн", "администратор", "персонал", "поговорить", "позвонить", "телефон", "номер", "почта", "контакт", "связаться", "оператор",
"odam", "qabulxona", "administrator", "xodim", "gaplash", "qo'ng'iroq", "qongiroq", "telefon", "raqam", "pochta", "aloqa", "bog'lan", "boglan",
]);
const wantsSaved = SC.matchesAny(norm, [
"my booking", "reference", "confirmation", "saved booking",
"моя запись", "номер заявки", "подтвержден",
"mening yozilishim", "so'rov raqami", "tasdiqlash raqami",
]);
const matchedTreatment = SC.findTreatmentInText(norm);
if (wantsSaved) SC.showSavedDemoRefFlow();
else if (wantsCancel) SC.showCancelFlow();
else if (matchedTreatment && wantsBook) SC.startBookingFlow(matchedTreatment.id);
else if (matchedTreatment && !wantsHours && !wantsLocation) SC.showTreatmentDetailFlow(matchedTreatment);
else if (wantsPrice) SC.showPricesFlow();
else if (wantsHours) SC.showHoursFlow();
else if (wantsLocation) SC.showLocationFlow();
else if (wantsHuman) SC.showContactFlow();
else if (wantsBook) SC.startBookingFlow();
else if (/^(hi|hello|hey|hiya|good morning|good afternoon|good evening|привет|здравствуй|здравствуйте|добрый|salom|assalom|assalomu|xayrli)/.test(norm)) {
SC.botSay({
text: SC.cb().helloReply,
chips: SC.mainQuickReplyChips(),
});
} else if (SC.matchesAny(norm, ["thank", "thanks", "cheers", "appreciate", "спасибо", "благодар", "rahmat", "raxmat", "tashakkur"])) {
SC.botSay({
text: SC.cb().thanksReply,
chips: SC.mainQuickReplyChips(),
});
} else {
SC.showUnknownFlow();
}
}
function hidePromptBubble(persist = false) {
if (SC.promptTimer) {
clearTimeout(SC.promptTimer);
SC.promptTimer = null;
}
if (SC.promptBubble) SC.promptBubble.hidden = true;
if (persist) {
try {
sessionStorage.setItem(SC.PROMPT_SESSION_KEY, "1");
} catch (_err) {
}
}
}
function schedulePromptBubble() {
let dismissed = false;
try {
dismissed = sessionStorage.getItem(SC.PROMPT_SESSION_KEY) === "1";
} catch (_err) {
dismissed = false;
}
if (dismissed || SC.isOpen) return;
SC.promptTimer = setTimeout(() => {
if (!SC.isOpen && SC.promptBubble) {
SC.promptBubble.hidden = false;
}
}, SC.cfg.chatbot.promptDelayMs);
}
function openChat(options = {}) {
if (!SC.windowEl) return;
SC.lastTriggerEl = document.activeElement;
SC.hidePromptBubble(true);
SC.isOpen = true;
SC.windowEl.hidden = false;
SC.launcher.classList.add("is-open");
SC.launcher.setAttribute("aria-expanded", "true");
SC.launcher.setAttribute("aria-label", SC.cb().closeAria);
SC.widget.classList.add("is-chat-open");
document.body.classList.add("chat-is-open");
if (!SC.hasInitialized) {
SC.hasInitialized = true;
if (options.startBooking) {
SC.state.mode = "idle";
SC.messagesEl.innerHTML = "";
const greetWrap = document.createElement("div");
greetWrap.className = "chat-msg chat-msg-bot";
greetWrap.innerHTML = `
<div class="chat-bubble"><p>${SC.escapeHtml(SC.cb().greeting)}</p></div>
<span class="chat-msg-time">${SC.nowTimeLabel()}</span>
`;
SC.messagesEl.appendChild(greetWrap);
SC.startBookingFlow(options.treatmentId || null);
} else if (options.action) {
SC.messagesEl.innerHTML = "";
SC.handleQuickAction(options.action);
} else {
SC.showGreeting(180);
}
} else if (options.startBooking) {
SC.startBookingFlow(options.treatmentId || null);
} else if (options.action) {
SC.handleQuickAction(options.action);
}
SC.scrollToBottom();
setTimeout(() => {
if (window.innerWidth > 640 && SC.inputEl) {
SC.inputEl.focus();
} else if (SC.closeBtn) {
SC.closeBtn.focus();
}
}, 60);
}
function closeChat() {
if (!SC.windowEl || !SC.isOpen) return;
SC.isOpen = false;
SC.windowEl.hidden = true;
SC.launcher.classList.remove("is-open");
SC.launcher.setAttribute("aria-expanded", "false");
SC.launcher.setAttribute("aria-label", SC.cb().openAria);
SC.widget.classList.remove("is-chat-open");
document.body.classList.remove("chat-is-open");
SC.showInputFeedback("");
if (SC.lastTriggerEl && typeof SC.lastTriggerEl.focus === "function" && SC.lastTriggerEl !== document.body) {
SC.lastTriggerEl.focus();
} else if (SC.launcher) {
SC.launcher.focus();
}
}
function restartConversation() {
if (SC.typingTimer) {
clearTimeout(SC.typingTimer);
SC.typingTimer = null;
}
SC.messagesEl.innerHTML = "";
SC.activeControlsEl = null;
SC.lastSummaryRefs = null;
SC.isSubmitting = false;
SC.showInputFeedback("");
SC.showGreeting(160);
}
function setLanguage(lang) {
if (!SC.i18n[lang]) return;
SC.currentLang = lang;
if (SC.isSubmitting) {
SC.pendingLangSync = true;
return;
}
SC.syncChromeText();
if (SC.hasInitialized && SC.messagesEl) {
SC.restartConversation();
}
}
function init(initialLang) {
if (initialLang && SC.i18n[initialLang]) {
SC.currentLang = initialLang;
}
SC.widget = document.getElementById("chat-widget");
SC.windowEl = document.getElementById("chat-window");
SC.launcher = document.getElementById("chat-launcher");
SC.messagesEl = document.getElementById("chat-messages");
SC.formEl = document.getElementById("chat-form");
SC.inputEl = document.getElementById("chat-input");
SC.feedbackEl = document.getElementById("chat-input-feedback");
SC.restartBtn = document.getElementById("chat-restart-btn");
SC.closeBtn = document.getElementById("chat-close-btn");
SC.promptBubble = document.getElementById("chat-prompt-bubble");
SC.promptTrigger = document.getElementById("chat-prompt-trigger");
SC.promptClose = document.getElementById("chat-prompt-close");
SC.syncChromeText();
SC.launcher.addEventListener("click", () => {
if (SC.isOpen) SC.closeChat();
else SC.openChat();
});
SC.closeBtn.addEventListener("click", SC.closeChat);
SC.restartBtn.addEventListener("click", SC.restartConversation);
SC.promptTrigger.addEventListener("click", () => SC.openChat());
SC.promptClose.addEventListener("click", () => SC.hidePromptBubble(true));
SC.formEl.addEventListener("submit", (e) => {
e.preventDefault();
if (SC.isTyping || SC.isSubmitting) return;
const value = SC.inputEl.value;
if (!value.trim()) {
SC.showInputFeedback(SC.cb().emptyFeedback);
SC.inputEl.focus();
return;
}
SC.inputEl.value = "";
SC.handleUserMessage(value);
});
SC.inputEl.addEventListener("input", () => {
if (SC.inputEl.value.trim()) SC.showInputFeedback("");
});
document.addEventListener("keydown", (e) => {
if (e.key === "Escape" && SC.isOpen) {
SC.closeChat();
}
});
SC.schedulePromptBubble();
}
Object.assign(SC, { updateComposerPlaceholder, focusInputSoon, handleQuickAction, matchesAny, handleUserMessage, hidePromptBubble, schedulePromptBubble, openChat, closeChat, restartConversation, setLanguage, init });
window.SmileAssistant = {
init: SC.init,
setLanguage: SC.setLanguage,
open: SC.openChat,
openBooking: (treatmentId = null) => SC.openChat({ startBooking: true, treatmentId }),
openAction: (action) => SC.openChat({ action }),
close: SC.closeChat,
restart: SC.restartConversation,
};
})(window.__SmileChat);
