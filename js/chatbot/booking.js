(function (SC) {
function startBookingFlow(preselectedTreatmentId = null) {
SC.state.draft = SC.createEmptyDraft();
SC.state.consentChecked = false;
SC.state.editingReturnToSummary = false;
SC.isSubmitting = false;
if (preselectedTreatmentId) {
const chosen = SC.findTreatmentById(preselectedTreatmentId);
if (chosen) {
const info = SC.getTreatmentDisplay(chosen);
SC.state.draft.treatmentId = chosen.id;
SC.state.draft.treatmentName = info.name;
SC.state.draft.treatmentPrice = info.priceLabel;
SC.askForDate(
SC.interpolate(SC.bk().preselectedDate, {
treatment: info.name,
price: info.priceLabel,
})
);
return;
}
}
SC.askForTreatment();
}
function askForTreatment() {
const b = SC.bk();
SC.state.mode = "book_treatment";
SC.updateComposerPlaceholder();
SC.botSay({
stepLabel: SC.state.editingReturnToSummary ? b.editStepTreatment : b.step1,
text: b.askTreatment,
chips: SC.cfg.treatments.map((t) => {
const info = SC.getTreatmentDisplay(t);
return {
label: info.name,
meta: info.priceLabel,
onClick: () => SC.handleTreatmentSelected(t),
};
}),
});
}
function handleTreatmentSelected(treatment) {
const info = SC.getTreatmentDisplay(treatment);
SC.appendUserMessage(`${info.name} (${info.priceLabel})`);
SC.state.draft.treatmentId = treatment.id;
SC.state.draft.treatmentName = info.name;
SC.state.draft.treatmentPrice = info.priceLabel;
SC.state.draft.idempotencyKey = SC.generateIdempotencyKey();
if (SC.state.editingReturnToSummary) {
SC.state.editingReturnToSummary = false;
SC.askForConfirmation();
return;
}
SC.askForDate();
}
function askForDate(customText) {
const b = SC.bk();
SC.state.mode = "book_date";
SC.updateComposerPlaceholder();
const dates = SC.getNextOpenDates(4);
SC.botSay({
stepLabel: SC.state.editingReturnToSummary ? b.editStepDate : b.step2,
text: customText || b.askDate,
chips: dates.map((dt) => ({
label: dt.label,
onClick: () => SC.handleDateSelected(dt.iso),
})),
datePicker: true,
});
}
function handleDateSelected(iso) {
const label = SC.formatReadableDate(iso, true);
SC.appendUserMessage(label);
SC.state.draft.dateISO = iso;
SC.state.draft.dateLabel = label;
SC.state.draft.idempotencyKey = SC.generateIdempotencyKey();
const availableSlots = SC.getSlotsForDate(iso);
if (SC.state.draft.time && !availableSlots.includes(SC.state.draft.time)) {
SC.state.draft.time = "";
SC.state.editingReturnToSummary = false;
SC.askForTime(SC.bk().saturdayTimeChanged);
return;
}
if (SC.state.editingReturnToSummary) {
SC.state.editingReturnToSummary = false;
SC.askForConfirmation();
return;
}
SC.askForTime();
}
function askForTime(customText) {
const b = SC.bk();
SC.state.mode = "book_time";
SC.updateComposerPlaceholder();
const slots = SC.getSlotsForDate(SC.state.draft.dateISO);
SC.botSay({
stepLabel: SC.state.editingReturnToSummary ? b.editStepTime : b.step3,
text: customText || SC.interpolate(b.askTime, { date: SC.state.draft.dateLabel }),
chips: slots.map((canonicalSlot) => ({
label: SC.formatSlotLabel(canonicalSlot),
onClick: () => SC.handleTimeSelected(canonicalSlot),
})),
});
}
function handleTimeSelected(canonicalSlot) {
SC.appendUserMessage(SC.formatSlotLabel(canonicalSlot));
SC.state.draft.time = canonicalSlot;
SC.state.draft.idempotencyKey = SC.generateIdempotencyKey();
if (SC.state.editingReturnToSummary) {
SC.state.editingReturnToSummary = false;
SC.askForConfirmation();
return;
}
SC.askForName();
}
function askForName() {
const b = SC.bk();
SC.state.mode = "book_name";
SC.updateComposerPlaceholder();
SC.botSay({
stepLabel: SC.state.editingReturnToSummary ? b.editStepName : b.step4,
text: b.askName,
chips: SC.state.editingReturnToSummary
? [{ label: b.cancelEdit, variant: "muted", onClick: () => { SC.state.editingReturnToSummary = false; SC.askForConfirmation(); } }]
: [],
});
SC.focusInputSoon();
}
function askForPhone(retry = false) {
const b = SC.bk();
SC.state.mode = "book_phone";
SC.updateComposerPlaceholder();
SC.botSay({
stepLabel: SC.state.editingReturnToSummary ? b.editStepPhone : b.step5,
text: retry
? SC.interpolate(b.invalidPhone, { phoneExample: SC.cfg.clinic.phoneExample })
: SC.interpolate(b.askPhone, { name: SC.state.draft.fullName }),
chips: SC.state.editingReturnToSummary
? [{ label: b.cancelEdit, variant: "muted", onClick: () => { SC.state.editingReturnToSummary = false; SC.askForConfirmation(); } }]
: [],
});
SC.focusInputSoon();
}
function askForConfirmation() {
const b = SC.bk();
SC.state.mode = "book_summary";
SC.updateComposerPlaceholder();
const treatmentObj = SC.findTreatmentById(SC.state.draft.treatmentId);
const treatmentInfo = treatmentObj
? SC.getTreatmentDisplay(treatmentObj)
: { name: SC.state.draft.treatmentName, priceLabel: SC.state.draft.treatmentPrice };
const displayTime = SC.formatSlotLabel(SC.state.draft.time);
const card = `
<div class="chat-card" aria-label="${SC.escapeHtml(b.summaryAria)}">
<div class="chat-summary-title">${SC.escapeHtml(b.summaryTitle)}</div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(b.labels.treatment)}</span><span class="chat-list-value">${SC.escapeHtml(treatmentInfo.name)}</span></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(b.labels.price)}</span><span class="chat-list-value">${SC.escapeHtml(treatmentInfo.priceLabel)}</span></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(b.labels.date)}</span><span class="chat-list-value">${SC.escapeHtml(SC.state.draft.dateLabel)}</span></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(b.labels.time)}</span><span class="chat-list-value">${SC.escapeHtml(displayTime)}</span></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(b.labels.name)}</span><span class="chat-list-value">${SC.escapeHtml(SC.state.draft.fullName)}</span></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(b.labels.phone)}</span><span class="chat-list-value">${SC.escapeHtml(SC.state.draft.phone)}</span></div>
<label class="chat-consent-wrap" for="chat-consent-checkbox">
<input type="checkbox" id="chat-consent-checkbox" ${SC.state.consentChecked ? "checked" : ""} />
<span class="chat-consent-text">
${SC.escapeHtml(b.consentText)}
<a href="#privacy" id="chat-privacy-jump">${SC.escapeHtml(b.privacyLink)}</a>
</span>
</label>
<!-- Hidden honeypot field for basic bot protection -->
<div class="chat-honeypot" aria-hidden="true">
<label for="chat-hp-website">Website</label>
<input type="text" id="chat-hp-website" name="website" tabindex="-1" autocomplete="off" />
</div>
<div class="chat-consent-error" id="chat-consent-error" hidden></div>
<div class="chat-api-error" id="chat-api-error" role="alert" hidden></div>
</div>`;
SC.botSay({
stepLabel: b.editStepSummary,
text: b.summaryIntro,
htmlCard: card,
chips: [
{
id: "chat-confirm-submit-btn",
label: b.confirmBtn,
variant: "primary",
disabled: !SC.state.consentChecked,
onClick: () => SC.submitBookingToBackend(),
},
{
id: "chat-edit-details-btn",
label: b.editBtn,
onClick: () => {
if (SC.isSubmitting) return;
SC.askWhichFieldToEdit();
},
},
{
id: "chat-start-over-btn",
label: b.startOverBtn,
variant: "muted",
onClick: () => {
if (SC.isSubmitting) return;
SC.appendUserMessage(b.startOverUserMsg);
SC.showGreeting(240);
},
},
],
afterRender: (msgWrap) => {
const checkbox = msgWrap.querySelector("#chat-consent-checkbox");
const consentErr = msgWrap.querySelector("#chat-consent-error");
const apiErr = msgWrap.querySelector("#chat-api-error");
const hpInput = msgWrap.querySelector("#chat-hp-website");
const privacyJump = msgWrap.querySelector("#chat-privacy-jump");
const submitBtn = document.getElementById("chat-confirm-submit-btn");
const editBtn = document.getElementById("chat-edit-details-btn");
const startOverBtn = document.getElementById("chat-start-over-btn");
SC.lastSummaryRefs = { checkbox, consentErr, apiErr, hpInput, submitBtn, editBtn, startOverBtn };
if (checkbox) {
checkbox.addEventListener("change", () => {
SC.state.consentChecked = checkbox.checked;
if (consentErr) consentErr.hidden = true;
if (submitBtn && !SC.isSubmitting) {
submitBtn.disabled = !SC.state.consentChecked;
}
});
}
if (privacyJump) {
privacyJump.addEventListener("click", () => {
if (window.innerWidth <= 640) SC.closeChat();
});
}
},
});
}
function askWhichFieldToEdit() {
const b = SC.bk();
SC.appendUserMessage(b.editUserMsg);
SC.lastSummaryRefs = null;
SC.state.mode = "book_edit_pick";
SC.botSay({
text: b.editPickPrompt,
chips: [
{ label: b.editFields.treatment, onClick: () => { SC.state.editingReturnToSummary = true; SC.appendUserMessage(b.editFields.treatment); SC.askForTreatment(); } },
{ label: b.editFields.date, onClick: () => { SC.state.editingReturnToSummary = true; SC.appendUserMessage(b.editFields.date); SC.askForDate(); } },
{ label: b.editFields.time, onClick: () => { SC.state.editingReturnToSummary = true; SC.appendUserMessage(b.editFields.time); SC.askForTime(); } },
{ label: b.editFields.name, onClick: () => { SC.state.editingReturnToSummary = true; SC.appendUserMessage(b.editFields.name); SC.askForName(); } },
{ label: b.editFields.phone, onClick: () => { SC.state.editingReturnToSummary = true; SC.appendUserMessage(b.editFields.phone); SC.askForPhone(); } },
{ label: b.editFields.back, variant: "muted", onClick: () => SC.askForConfirmation() },
],
});
}
function setSummaryLoadingState(loading, labelText) {
const b = SC.bk();
SC.isSubmitting = loading;
if (!SC.lastSummaryRefs) return;
const { submitBtn, editBtn, startOverBtn, checkbox } = SC.lastSummaryRefs;
if (submitBtn) {
submitBtn.disabled = loading ? true : !SC.state.consentChecked;
submitBtn.classList.toggle("is-loading", loading);
submitBtn.innerHTML = loading
? `<span class="chat-spinner" aria-hidden="true"></span><span>${SC.escapeHtml(b.sending)}</span>`
: `<span>${SC.escapeHtml(labelText || b.confirmBtn)}</span>`;
}
if (editBtn) editBtn.disabled = loading;
if (startOverBtn) startOverBtn.disabled = loading;
if (checkbox) checkbox.disabled = loading;
}
function showSummaryApiError(message) {
if (!SC.lastSummaryRefs || !SC.lastSummaryRefs.apiErr) return;
const { apiErr } = SC.lastSummaryRefs;
const alreadyHasPhone = message.includes(SC.cfg.clinic.phoneDisplay);
if (alreadyHasPhone) {
const escaped = SC.escapeHtml(message);
const linked = escaped.replace(
SC.escapeHtml(SC.cfg.clinic.phoneDisplay),
`<a href="${SC.escapeHtml(SC.cfg.clinic.phoneHref)}">${SC.escapeHtml(SC.cfg.clinic.phoneDisplay)}</a>`
);
apiErr.innerHTML = linked;
} else {
apiErr.innerHTML = `${SC.escapeHtml(message)} <br />${SC.escapeHtml(SC.bk().callUsPrefix)} <a href="${SC.escapeHtml(SC.cfg.clinic.phoneHref)}">${SC.escapeHtml(SC.cfg.clinic.phoneDisplay)}</a>.`;
}
apiErr.hidden = false;
SC.scrollToBottom();
}
Object.assign(SC, { startBookingFlow, askForTreatment, handleTreatmentSelected, askForDate, handleDateSelected, askForTime, handleTimeSelected, askForName, askForPhone, askForConfirmation, askWhichFieldToEdit, setSummaryLoadingState, showSummaryApiError });
})(window.__SmileChat);
