(function (SC) {
function localizeServerError(status, serverError) {
const b = SC.bk();
const vars = { phone: SC.cfg.clinic.phoneDisplay };
if (status === 429) return SC.interpolate(b.errRateLimit, vars);
if (status === 503) return SC.interpolate(b.errUnavailable, vars);
if (status === 502 || status === 500) return SC.interpolate(b.errGeneric, vars);
if (SC.currentLang === "en" && serverError) return serverError;
return SC.interpolate(b.errGeneric, vars);
}
async function submitBookingToBackend() {
if (SC.isSubmitting) return;
const b = SC.bk();
if (!SC.state.consentChecked || (SC.lastSummaryRefs && SC.lastSummaryRefs.checkbox && !SC.lastSummaryRefs.checkbox.checked)) {
if (SC.lastSummaryRefs && SC.lastSummaryRefs.consentErr) {
SC.lastSummaryRefs.consentErr.textContent = b.consentRequired;
SC.lastSummaryRefs.consentErr.hidden = false;
SC.scrollToBottom();
}
return;
}
if (SC.lastSummaryRefs && SC.lastSummaryRefs.consentErr) SC.lastSummaryRefs.consentErr.hidden = true;
if (SC.lastSummaryRefs && SC.lastSummaryRefs.apiErr) SC.lastSummaryRefs.apiErr.hidden = true;
const honeypotValue = SC.lastSummaryRefs && SC.lastSummaryRefs.hpInput ? SC.lastSummaryRefs.hpInput.value : "";
const endpoint = (SC.cfg.bookingApi && SC.cfg.bookingApi.endpoint) || "/api/bookings";
const payload = {
treatment: SC.state.draft.treatmentId,
preferredDate: SC.state.draft.dateISO,
preferredTime: SC.state.draft.time,
fullName: SC.state.draft.fullName,
phone: SC.state.draft.phone,
consent: true,
source: (SC.cfg.bookingApi && SC.cfg.bookingApi.allowedSource) || "website-chatbot",
language: SC.currentLang,
idempotencyKey: SC.state.draft.idempotencyKey,
website: honeypotValue,
};
SC.setSummaryLoadingState(true);
try {
const response = await fetch(endpoint, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(payload),
});
let data = null;
try {
data = await response.json();
} catch (_parseErr) {
data = null;
}
if (!response.ok || !data || !data.ok) {
const errMsg = SC.localizeServerError(response.status, data && data.error);
SC.setSummaryLoadingState(false, b.retryBtn);
SC.showSummaryApiError(errMsg);
if (SC.pendingLangSync) {
SC.pendingLangSync = false;
SC.syncChromeText();
}
return;
}
SC.isSubmitting = false;
const snapshot = { ...SC.state.draft };
const reference = String(data.reference || "");
const isDemo = Boolean(data.demoMode);
const displayTime = SC.formatSlotLabel(snapshot.time);
if (isDemo) {
SC.saveNonSensitiveDemoRef(reference, snapshot.treatmentId, snapshot.dateISO, snapshot.time);
}
SC.clearActiveControls();
if (SC.lastSummaryRefs && SC.lastSummaryRefs.checkbox) {
SC.lastSummaryRefs.checkbox.disabled = true;
}
SC.lastSummaryRefs = null;
SC.state.mode = "idle";
SC.state.editingReturnToSummary = false;
SC.state.consentChecked = false;
SC.state.draft = SC.createEmptyDraft();
SC.updateComposerPlaceholder();
SC.appendUserMessage(b.confirmUserMsg);
const copy = SC.cb();
if (isDemo) {
const card = `
<div class="chat-card chat-card-demo" aria-label="${SC.escapeHtml(b.demoPill)}">
<span class="chat-demo-pill">${SC.escapeHtml(b.demoPill)}</span>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(b.labels.treatment)}</span><span class="chat-list-value">${SC.escapeHtml(snapshot.treatmentName)}</span></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(b.labels.date)} &amp; ${SC.escapeHtml(b.labels.time)}</span><span class="chat-list-value">${SC.escapeHtml(snapshot.dateLabel)} · ${SC.escapeHtml(displayTime)}</span></div>
<span class="chat-ref-badge">${SC.escapeHtml(SC.interpolate(b.demoRefLabel, { ref: reference }))}</span>
</div>`;
SC.botSay({
delay: 180,
text: [
SC.interpolate(b.demoConfirm1, {
name: snapshot.fullName,
treatment: snapshot.treatmentName,
date: snapshot.dateLabel,
time: displayTime,
ref: reference,
}),
b.demoConfirm2,
],
htmlCard: card,
chips: [
{ label: copy.quickReplies.bookAnother, onClick: () => { SC.appendUserMessage(copy.quickReplies.bookAnother); SC.startBookingFlow(); } },
{ label: copy.quickReplies.mainMenu, variant: "muted", onClick: () => { SC.appendUserMessage(copy.quickReplies.mainMenu); SC.showMainMenuPrompt(); } },
],
});
} else {
const confirmationText = SC.interpolate(b.realConfirm, {
name: snapshot.fullName,
treatment: snapshot.treatmentName,
date: snapshot.dateLabel,
time: displayTime,
ref: reference,
});
const card = `
<div class="chat-card chat-card-success" aria-label="${SC.escapeHtml(b.realTitle)}">
<div class="chat-summary-title">${SC.escapeHtml(b.realTitle)}</div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(b.labels.treatment)}</span><span class="chat-list-value">${SC.escapeHtml(snapshot.treatmentName)}</span></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(b.labels.date)} &amp; ${SC.escapeHtml(b.labels.time)}</span><span class="chat-list-value">${SC.escapeHtml(snapshot.dateLabel)} · ${SC.escapeHtml(displayTime)}</span></div>
<span class="chat-ref-badge">${SC.escapeHtml(SC.interpolate(b.realRefLabel, { ref: reference }))}</span>
</div>`;
SC.botSay({
delay: 180,
text: confirmationText,
htmlCard: card,
chips: [
{ label: copy.quickReplies.bookAnother, onClick: () => { SC.appendUserMessage(copy.quickReplies.bookAnother); SC.startBookingFlow(); } },
{ label: copy.quickReplies.mainMenu, variant: "muted", onClick: () => { SC.appendUserMessage(copy.quickReplies.mainMenu); SC.showMainMenuPrompt(); } },
],
});
}
if (SC.pendingLangSync) {
SC.pendingLangSync = false;
SC.syncChromeText();
}
} catch (_networkErr) {
SC.setSummaryLoadingState(false, b.retryBtn);
SC.showSummaryApiError(b.errNetwork);
if (SC.pendingLangSync) {
SC.pendingLangSync = false;
SC.syncChromeText();
}
}
}
Object.assign(SC, { localizeServerError, submitBookingToBackend });
})(window.__SmileChat);
