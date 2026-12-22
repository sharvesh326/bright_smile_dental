(function (SC) {
function showGreeting(delay = 220) {
SC.state.mode = "idle";
SC.state.editingReturnToSummary = false;
SC.state.consentChecked = false;
SC.isSubmitting = false;
SC.lastSummaryRefs = null;
SC.state.draft = SC.createEmptyDraft();
SC.updateComposerPlaceholder();
SC.botSay({
text: SC.cb().greeting,
chips: SC.mainQuickReplyChips(),
delay,
});
}
function showPricesFlow() {
SC.state.mode = "idle";
SC.updateComposerPlaceholder();
const copy = SC.cb();
const rows = SC.cfg.treatments
.map((t) => {
const info = SC.getTreatmentDisplay(t);
return `
<div class="chat-list-row">
<span class="chat-list-label">${SC.escapeHtml(info.name)}</span>
<span class="chat-list-value">${SC.escapeHtml(info.priceLabel)}</span>
</div>`;
})
.join("");
SC.botSay({
text: copy.prices.intro,
htmlCard: `<div class="chat-card" aria-label="${SC.escapeHtml(copy.prices.cardAria)}">${rows}</div>`,
chips: [
{ label: copy.quickReplies.book, variant: "primary", onClick: () => { SC.appendUserMessage(copy.quickReplies.book); SC.startBookingFlow(); } },
{ label: copy.quickReplies.hours, onClick: () => { SC.appendUserMessage(copy.quickReplies.hours); SC.showHoursFlow(); } },
{ label: copy.quickReplies.contact, onClick: () => { SC.appendUserMessage(copy.quickReplies.contact); SC.showContactFlow(); } },
],
});
}
function showHoursFlow() {
SC.state.mode = "idle";
SC.updateComposerPlaceholder();
const copy = SC.cb();
const rows = SC.cfg.hours.rows
.map((r) => {
const localized = (SC.d().hours.rows && SC.d().hours.rows[r.id]) || r;
return `
<div class="chat-list-row">
<span class="chat-list-label">${SC.escapeHtml(localized.days)}</span>
<span class="chat-list-value">${SC.escapeHtml(localized.time)}</span>
</div>`;
})
.join("");
SC.botSay({
text: copy.hours.intro,
htmlCard: `<div class="chat-card" aria-label="${SC.escapeHtml(copy.hours.cardAria)}">${rows}</div>`,
chips: [
{ label: copy.quickReplies.book, variant: "primary", onClick: () => { SC.appendUserMessage(copy.quickReplies.book); SC.startBookingFlow(); } },
{ label: copy.quickReplies.location, onClick: () => { SC.appendUserMessage(copy.quickReplies.location); SC.showLocationFlow(); } },
],
});
}
function showLocationFlow() {
SC.state.mode = "idle";
SC.updateComposerPlaceholder();
const copy = SC.cb();
const card = `
<div class="chat-card" aria-label="${SC.escapeHtml(copy.location.cardAria)}">
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(copy.location.addressLabel)}</span><span class="chat-list-value">${SC.escapeHtml(SC.cfg.clinic.addressLine1)}</span></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(copy.location.cityLabel)}</span><span class="chat-list-value">${SC.escapeHtml(SC.cfg.clinic.addressLine2)}</span></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(copy.location.metroLabel)}</span><span class="chat-list-value">${SC.escapeHtml(copy.location.metroValue)}</span></div>
</div>`;
SC.botSay({
text: SC.interpolate(copy.location.intro, {
clinic: SC.cfg.clinic.name,
address: SC.cfg.clinic.fullAddress,
}),
htmlCard: card,
chips: [
{ label: copy.quickReplies.book, variant: "primary", onClick: () => { SC.appendUserMessage(copy.quickReplies.book); SC.startBookingFlow(); } },
{ label: copy.quickReplies.hours, onClick: () => { SC.appendUserMessage(copy.quickReplies.hours); SC.showHoursFlow(); } },
],
});
}
function showContactFlow() {
SC.state.mode = "idle";
SC.updateComposerPlaceholder();
const copy = SC.cb();
const card = `
<div class="chat-card" aria-label="${SC.escapeHtml(copy.contact.cardAria)}">
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(copy.contact.phoneLabel)}</span><a class="chat-list-value" href="${SC.escapeHtml(SC.cfg.clinic.phoneHref)}">${SC.escapeHtml(SC.cfg.clinic.phoneDisplay)}</a></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(copy.contact.emailLabel)}</span><a class="chat-list-value" href="${SC.escapeHtml(SC.cfg.clinic.emailHref)}">${SC.escapeHtml(SC.cfg.clinic.email)}</a></div>
</div>`;
SC.botSay({
text: SC.interpolate(copy.contact.intro, {
hoursSummary: SC.d().hours.summary,
}),
htmlCard: card,
chips: [
{ label: copy.quickReplies.book, variant: "primary", onClick: () => { SC.appendUserMessage(copy.quickReplies.book); SC.startBookingFlow(); } },
{ label: copy.quickReplies.mainMenu, variant: "muted", onClick: () => { SC.appendUserMessage(copy.quickReplies.mainMenu); SC.showMainMenuPrompt(); } },
],
});
}
function showEmergencyFlow() {
SC.state.mode = "idle";
SC.updateComposerPlaceholder();
const copy = SC.cb();
const emergencyNum = SC.cfg.clinic.emergencyNumber || "103";
const card = `
<div class="chat-card chat-card-urgent" aria-label="${SC.escapeHtml(copy.emergency.cardAria)}">
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(copy.emergency.callNowLabel)}</span><a class="chat-list-value" href="${SC.escapeHtml(SC.cfg.clinic.phoneHref)}">${SC.escapeHtml(SC.cfg.clinic.phoneDisplay)}</a></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(copy.emergency.outOfHoursLabel)}</span><a class="chat-list-value" href="tel:${SC.escapeHtml(emergencyNum)}">${SC.escapeHtml(SC.interpolate(copy.emergency.outOfHoursValue, { emergencyNumber: emergencyNum }))}</a></div>
</div>`;
SC.botSay({
text: copy.emergency.paragraphs.map((p) =>
SC.interpolate(p, { emergencyNumber: emergencyNum })
),
htmlCard: card,
chips: [
{ label: copy.quickReplies.bookEmergency, variant: "primary", onClick: () => { SC.appendUserMessage(copy.quickReplies.bookEmergency); SC.startBookingFlow("emergency"); } },
{ label: copy.quickReplies.hours, onClick: () => { SC.appendUserMessage(copy.quickReplies.hours); SC.showHoursFlow(); } },
],
});
}
function showCancelFlow() {
SC.state.mode = "idle";
SC.updateComposerPlaceholder();
const copy = SC.cb();
const card = `
<div class="chat-card" aria-label="${SC.escapeHtml(copy.cancel.cardAria)}">
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(copy.cancel.noticeLabel)}</span><span class="chat-list-value">${SC.escapeHtml(copy.cancel.noticeValue)}</span></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(copy.cancel.phoneLabel)}</span><a class="chat-list-value" href="${SC.escapeHtml(SC.cfg.clinic.phoneHref)}">${SC.escapeHtml(SC.cfg.clinic.phoneDisplay)}</a></div>
</div>`;
SC.botSay({
text: copy.cancel.intro,
htmlCard: card,
chips: [
{ label: copy.quickReplies.bookNew, variant: "primary", onClick: () => { SC.appendUserMessage(copy.quickReplies.bookNew); SC.startBookingFlow(); } },
{ label: copy.quickReplies.mainMenu, variant: "muted", onClick: () => { SC.appendUserMessage(copy.quickReplies.mainMenu); SC.showMainMenuPrompt(); } },
],
});
}
function showTreatmentDetailFlow(treatment) {
SC.state.mode = "idle";
SC.updateComposerPlaceholder();
const copy = SC.cb();
const info = SC.getTreatmentDisplay(treatment);
const bookLabel = SC.interpolate(copy.quickReplies.bookTreatment, { treatment: info.name });
const card = `
<div class="chat-card">
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(info.name)}</span><span class="chat-list-value">${SC.escapeHtml(info.priceLabel)}</span></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(copy.treatmentDetail.durationLabel)}</span><span class="chat-list-value">${SC.escapeHtml(info.duration)}</span></div>
</div>`;
SC.botSay({
text: info.description,
htmlCard: card,
chips: [
{ label: bookLabel, variant: "primary", onClick: () => { SC.appendUserMessage(bookLabel); SC.startBookingFlow(treatment.id); } },
{ label: copy.quickReplies.allPrices, onClick: () => { SC.appendUserMessage(copy.quickReplies.allPrices); SC.showPricesFlow(); } },
],
});
}
function showSavedDemoRefFlow() {
SC.state.mode = "idle";
const copy = SC.cb();
const latest = SC.loadNonSensitiveDemoRef();
if (!latest) {
SC.botSay({
text: copy.savedDemo.noneText,
chips: SC.mainQuickReplyChips(),
});
return;
}
const treatmentObj = SC.findTreatmentById(latest.treatmentId);
const treatmentName = treatmentObj ? SC.getTreatmentDisplay(treatmentObj).name : latest.treatmentId || "";
const dateLabel = latest.dateISO ? SC.formatReadableDate(latest.dateISO, true) : "";
const timeLabel = latest.time ? SC.formatSlotLabel(latest.time) : "";
const card = `
<div class="chat-card chat-card-demo">
<span class="chat-demo-pill">${SC.escapeHtml(copy.savedDemo.pill)}</span>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(copy.savedDemo.refLabel)}</span><span class="chat-list-value">${SC.escapeHtml(latest.reference)}</span></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(copy.savedDemo.treatmentLabel)}</span><span class="chat-list-value">${SC.escapeHtml(treatmentName)}</span></div>
<div class="chat-list-row"><span class="chat-list-label">${SC.escapeHtml(copy.savedDemo.whenLabel)}</span><span class="chat-list-value">${SC.escapeHtml(dateLabel)} · ${SC.escapeHtml(timeLabel)}</span></div>
</div>`;
SC.botSay({
text: copy.savedDemo.intro,
htmlCard: card,
chips: SC.mainQuickReplyChips(),
});
}
function showUnknownFlow() {
SC.state.mode = "idle";
SC.updateComposerPlaceholder();
SC.botSay({
text: SC.cb().unknownReply,
chips: SC.mainQuickReplyChips(),
});
}
function showMainMenuPrompt() {
SC.state.mode = "idle";
SC.state.editingReturnToSummary = false;
SC.updateComposerPlaceholder();
SC.botSay({
text: SC.cb().mainMenuPrompt,
chips: SC.mainQuickReplyChips(),
});
}
Object.assign(SC, { showGreeting, showPricesFlow, showHoursFlow, showLocationFlow, showContactFlow, showEmergencyFlow, showCancelFlow, showTreatmentDetailFlow, showSavedDemoRefFlow, showUnknownFlow, showMainMenuPrompt });
})(window.__SmileChat);
