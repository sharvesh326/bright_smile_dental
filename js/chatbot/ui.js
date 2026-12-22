(function (SC) {
function syncChromeText() {
const copy = SC.cb();
const nameEl = document.getElementById("chat-assistant-name");
const subEl = document.getElementById("chat-assistant-sub");
const promptTextEl = document.getElementById("chat-prompt-text");
const privacyTextEl = document.getElementById("chat-privacy-strip-text");
const launcherLabelEl = document.getElementById("chat-launcher-label");
const inputSrEl = document.getElementById("chat-input-sr-label");
const sendBtnEl = document.getElementById("chat-send-btn");
if (nameEl) nameEl.textContent = copy.name;
if (subEl) subEl.textContent = copy.subtitle;
if (promptTextEl) promptTextEl.textContent = copy.promptBubbleText;
if (privacyTextEl) privacyTextEl.textContent = copy.privacyStrip;
if (launcherLabelEl) launcherLabelEl.textContent = copy.launcherLabel;
if (inputSrEl) inputSrEl.textContent = copy.inputSrLabel;
if (SC.restartBtn) {
SC.restartBtn.setAttribute("aria-label", copy.restartAria);
SC.restartBtn.setAttribute("title", copy.restartTitle);
}
if (SC.closeBtn) {
SC.closeBtn.setAttribute("aria-label", copy.closeAria);
SC.closeBtn.setAttribute("title", copy.closeTitle);
}
if (sendBtnEl) {
sendBtnEl.setAttribute("aria-label", copy.sendAria);
}
if (SC.promptClose) {
SC.promptClose.setAttribute("aria-label", copy.dismissPromptAria);
}
if (SC.launcher) {
SC.launcher.setAttribute("aria-label", SC.isOpen ? copy.closeAria : copy.openAria);
}
SC.updateComposerPlaceholder();
}
function scrollToBottom() {
requestAnimationFrame(() => {
if (SC.messagesEl) {
SC.messagesEl.scrollTop = SC.messagesEl.scrollHeight;
}
});
}
function clearActiveControls() {
if (SC.activeControlsEl && SC.activeControlsEl.parentNode) {
SC.activeControlsEl.parentNode.removeChild(SC.activeControlsEl);
}
SC.activeControlsEl = null;
}
function showInputFeedback(msg) {
if (!SC.feedbackEl) return;
if (!msg) {
SC.feedbackEl.hidden = true;
SC.feedbackEl.textContent = "";
SC.inputEl.classList.remove("is-invalid");
return;
}
SC.feedbackEl.textContent = msg;
SC.feedbackEl.hidden = false;
SC.inputEl.classList.remove("is-invalid");
void SC.inputEl.offsetWidth;
SC.inputEl.classList.add("is-invalid");
}
function appendUserMessage(text) {
SC.clearActiveControls();
SC.lastSummaryRefs = null;
const wrap = document.createElement("div");
wrap.className = "chat-msg chat-msg-user";
wrap.innerHTML = `
<div class="chat-bubble">${SC.escapeHtml(text)}</div>
<span class="chat-msg-time">${SC.nowTimeLabel()}</span>
`;
SC.messagesEl.appendChild(wrap);
SC.scrollToBottom();
}
function createTypingIndicator() {
const el = document.createElement("div");
el.className = "chat-typing";
el.setAttribute("aria-label", SC.cb().typingAria);
el.innerHTML = `
<span class="chat-typing-dot"></span>
<span class="chat-typing-dot"></span>
<span class="chat-typing-dot"></span>
`;
return el;
}
function botSay({
text,
htmlCard = "",
stepLabel = "",
chips = [],
datePicker = false,
delay = SC.cfg.chatbot.typingDelayMs,
afterRender = null,
}) {
SC.clearActiveControls();
if (SC.typingTimer) {
clearTimeout(SC.typingTimer);
SC.typingTimer = null;
}
const existingTyping = SC.messagesEl.querySelector(".chat-typing");
if (existingTyping) existingTyping.remove();
const typingEl = SC.createTypingIndicator();
SC.messagesEl.appendChild(typingEl);
SC.isTyping = true;
SC.scrollToBottom();
SC.typingTimer = setTimeout(() => {
SC.typingTimer = null;
SC.isTyping = false;
typingEl.remove();
const msgWrap = document.createElement("div");
msgWrap.className = "chat-msg chat-msg-bot";
const paragraphs = Array.isArray(text) ? text : [text];
const textHtml = paragraphs
.filter(Boolean)
.map((p) => `<p>${SC.escapeHtml(p)}</p>`)
.join("");
const stepHtml = stepLabel ? `<span class="chat-step-pill">${SC.escapeHtml(stepLabel)}</span>` : "";
msgWrap.innerHTML = `
<div class="chat-bubble">
${stepHtml}
${textHtml}
</div>
${htmlCard}
<span class="chat-msg-time">${SC.nowTimeLabel()}</span>
`;
SC.messagesEl.appendChild(msgWrap);
let controls = null;
if (chips.length > 0 || datePicker) {
controls = document.createElement("div");
controls.className = "chat-controls";
if (chips.length > 0) {
chips.forEach((chip) => {
const btn = document.createElement("button");
btn.type = "button";
btn.className = "chat-chip";
if (chip.variant === "primary") btn.classList.add("chat-chip-primary");
if (chip.variant === "muted") btn.classList.add("chat-chip-muted");
if (chip.id) btn.id = chip.id;
if (chip.disabled) btn.disabled = true;
const labelSpan = document.createElement("span");
labelSpan.textContent = chip.label;
btn.appendChild(labelSpan);
if (chip.meta) {
const metaSpan = document.createElement("span");
metaSpan.className = "chat-chip-price";
metaSpan.textContent = chip.meta;
btn.appendChild(metaSpan);
}
btn.addEventListener("click", () => {
if (btn.disabled) return;
if (typeof chip.onClick === "function") chip.onClick(btn);
});
controls.appendChild(btn);
});
}
if (datePicker) {
controls.appendChild(SC.buildDatePickerControl());
}
SC.messagesEl.appendChild(controls);
SC.activeControlsEl = controls;
}
if (typeof afterRender === "function") {
afterRender(msgWrap, controls);
}
SC.scrollToBottom();
}, delay);
}
function buildDatePickerControl() {
const b = SC.bk();
const wrap = document.createElement("div");
wrap.className = "chat-date-picker-wrap";
const todayISO = SC.formatDateISO(new Date());
const maxISO = SC.getMaxBookingDateISO();
const maxDays = (SC.cfg.bookingApi && SC.cfg.bookingApi.maxDaysAhead) || 90;
wrap.innerHTML = `
<label class="chat-date-label" for="chat-inline-date">${SC.escapeHtml(SC.interpolate(b.datePickerLabel, { maxDays }))}</label>
<div class="chat-date-row">
<input type="date" id="chat-inline-date" class="chat-date-input" min="${todayISO}" max="${maxISO}" value="${SC.state.draft.dateISO || ""}" />
<button type="button" class="chat-date-submit">${SC.escapeHtml(b.dateSelectBtn)}</button>
</div>
<div class="chat-date-error" hidden></div>
`;
const dateInput = wrap.querySelector(".chat-date-input");
const submitBtn = wrap.querySelector(".chat-date-submit");
const errorEl = wrap.querySelector(".chat-date-error");
const confirmDate = () => {
const val = dateInput.value;
if (!val) {
errorEl.textContent = b.dateErrEmpty;
errorEl.hidden = false;
return;
}
const picked = SC.parseISODate(val);
const today = SC.parseISODate(todayISO);
const maxDt = SC.parseISODate(maxISO);
if (!picked || picked < today) {
errorEl.textContent = b.dateErrPast;
errorEl.hidden = false;
return;
}
if (maxDt && picked > maxDt) {
errorEl.textContent = SC.interpolate(b.dateErrMax, { maxDays });
errorEl.hidden = false;
return;
}
if (SC.cfg.hours.closedDaysOfWeek.includes(picked.getDay())) {
errorEl.textContent = b.dateErrSunday;
errorEl.hidden = false;
return;
}
errorEl.hidden = true;
SC.handleDateSelected(val);
};
submitBtn.addEventListener("click", confirmDate);
dateInput.addEventListener("keydown", (e) => {
if (e.key === "Enter") {
e.preventDefault();
confirmDate();
}
});
return wrap;
}
function mainQuickReplyChips() {
const qr = SC.cb().quickReplies;
const items = [
{ label: qr.book, action: "book" },
{ label: qr.prices, action: "prices" },
{ label: qr.hours, action: "hours" },
{ label: qr.location, action: "location" },
{ label: qr.contact, action: "contact" },
];
return items.map((item) => ({
label: item.label,
variant: item.action === "book" ? "primary" : "default",
onClick: () => {
SC.appendUserMessage(item.label);
SC.handleQuickAction(item.action);
},
}));
}
Object.assign(SC, { syncChromeText, scrollToBottom, clearActiveControls, showInputFeedback, appendUserMessage, createTypingIndicator, botSay, buildDatePickerControl, mainQuickReplyChips });
})(window.__SmileChat);
