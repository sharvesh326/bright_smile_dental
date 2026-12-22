/**
 * ============================================================================
 * SMILE ASSISTANT — TRILINGUAL CHATBOT (EN / RU / UZ) & SECURE BOOKING CLIENT
 * ============================================================================
 * Sends confirmed appointment requests to `POST /api/bookings` (including the
 * visitor's selected language: en | ru | uz).
 * Never stores API keys, secrets, or personal data in real mode.
 * Demo mode responses clearly state no real clinic has received the request.
 */

window.SmileAssistant = (function () {
  const cfg = window.CLINIC_CONFIG;
  const i18n = window.CLINIC_I18N;
  const PROMPT_SESSION_KEY = "brightSmileDental_promptDismissed_v1";
  const DEMO_REF_SESSION_KEY = "brightSmileDental_lastDemoRef_v1";

  // Guaranteed crisp Uzbek Latin date labels (independent of OS Intl support)
  const UZ_WEEKDAYS = ["Yak", "Du", "Se", "Cho", "Pa", "Ju", "Sha"];
  const UZ_MONTHS = ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"];

  // Trilingual treatment keywords (normalized: lowercase + straight apostrophes)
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

  // DOM references
  let widget, windowEl, launcher, messagesEl, formEl, inputEl, feedbackEl;
  let restartBtn, closeBtn, promptBubble, promptTrigger, promptClose;

  // Language & conversation state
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

  // Booking FSM state (5 steps: treatment -> date -> time -> name -> phone -> summary+consent)
  const state = {
    mode: "idle", // idle | book_treatment | book_date | book_time | book_name | book_phone | book_summary | book_edit_pick
    editingReturnToSummary: false,
    consentChecked: false,
    draft: createEmptyDraft(),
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
      idempotencyKey: generateIdempotencyKey(),
    };
  }

  /* ------------------------------------------------------------------------
     I18N & FORMATTING HELPERS
     ------------------------------------------------------------------------ */
  function d() {
    return i18n[currentLang] || i18n.en;
  }

  function cb() {
    return d().chatbot;
  }

  function bk() {
    return d().chatbot.booking;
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
    const tCopy = d().treatments.items[treatment.id] || {};
    const name = tCopy.name || treatment.name;
    const description = tCopy.description || "";
    const priceLabel =
      treatment.priceFrom === null || treatment.priceFrom === undefined
        ? d().priceFree
        : interpolate(d().priceFrom, {
            symbol: cfg.clinic.currencySymbol || "$",
            amount: treatment.priceFrom,
          });
    const duration = interpolate(d().durationLabel, { mins: treatment.durationMinutes || 30 });
    return { id: treatment.id, name, description, priceLabel, duration };
  }

  function formatSlotLabel(canonicalSlot) {
    if (currentLang === "en") return canonicalSlot;
    return (cfg.hours.slotLabels24h && cfg.hours.slotLabels24h[canonicalSlot]) || canonicalSlot;
  }

  function nowTimeLabel() {
    const opts = { hour: "2-digit", minute: "2-digit" };
    if (currentLang === "uz") {
      const now = new Date();
      return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    }
    return new Date().toLocaleTimeString(d().locale || "en-GB", opts);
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
    const dt = parseISODate(iso);
    if (!dt) return iso;
    if (currentLang === "uz") {
      const wd = UZ_WEEKDAYS[dt.getDay()];
      const mon = UZ_MONTHS[dt.getMonth()];
      return withYear
        ? `${wd}, ${dt.getDate()}-${mon} ${dt.getFullYear()}`
        : `${wd}, ${dt.getDate()}-${mon}`;
    }
    const opts = withYear
      ? { weekday: "short", day: "numeric", month: "short", year: "numeric" }
      : { weekday: "short", day: "numeric", month: "short" };
    return dt.toLocaleDateString(d().locale || "en-GB", opts);
  }

  function getMaxBookingDateISO() {
    const maxDays = (cfg.bookingApi && cfg.bookingApi.maxDaysAhead) || 90;
    const maxDt = new Date();
    maxDt.setHours(0, 0, 0, 0);
    maxDt.setDate(maxDt.getDate() + maxDays);
    return formatDateISO(maxDt);
  }

  function getNextOpenDates(count) {
    const results = [];
    const cursor = new Date();
    cursor.setHours(0, 0, 0, 0);
    cursor.setDate(cursor.getDate() + 1);

    let guard = 0;
    while (results.length < count && guard < 30) {
      if (!cfg.hours.closedDaysOfWeek.includes(cursor.getDay())) {
        const iso = formatDateISO(cursor);
        results.push({
          iso,
          label: formatReadableDate(iso, false),
          fullLabel: formatReadableDate(iso, true),
        });
      }
      cursor.setDate(cursor.getDate() + 1);
      guard += 1;
    }
    return results;
  }

  function getSlotsForDate(iso) {
    const dt = parseISODate(iso);
    if (!dt) return cfg.hours.weekdaySlots;
    if (dt.getDay() === cfg.hours.saturdayDayOfWeek) {
      return cfg.hours.saturdaySlots;
    }
    return cfg.hours.weekdaySlots;
  }

  function saveNonSensitiveDemoRef(reference, treatmentId, dateISO, time) {
    // Only non-sensitive demo metadata is kept in sessionStorage (NO name or phone!).
    try {
      sessionStorage.setItem(
        DEMO_REF_SESSION_KEY,
        JSON.stringify({ reference, treatmentId, dateISO, time, demoMode: true })
      );
    } catch (_err) {
      // Ignore storage restrictions gracefully
    }
  }

  function loadNonSensitiveDemoRef() {
    try {
      const raw = sessionStorage.getItem(DEMO_REF_SESSION_KEY);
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
    // Allow Latin, accented Latin, and Cyrillic characters (for RU/UZ names)
    return (
      cleaned.length >= 2 &&
      cleaned.length <= 80 &&
      /[a-zA-Z\u00C0-\u024F\u0400-\u04FF]/.test(cleaned)
    );
  }

  function findTreatmentById(id) {
    return cfg.treatments.find((t) => t.id === id) || null;
  }

  function findTreatmentInText(normalizedText) {
    for (const t of cfg.treatments) {
      const localized = getTreatmentDisplay(t);
      if (normalizedText.includes(normalizeText(t.name))) return t;
      if (normalizedText.includes(normalizeText(localized.name))) return t;
      const kws = TREATMENT_KEYWORDS[t.id] || [];
      for (const kw of kws) {
        if (normalizedText.includes(normalizeText(kw))) return t;
      }
    }
    return null;
  }

  function syncChromeText() {
    const copy = cb();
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

    if (restartBtn) {
      restartBtn.setAttribute("aria-label", copy.restartAria);
      restartBtn.setAttribute("title", copy.restartTitle);
    }
    if (closeBtn) {
      closeBtn.setAttribute("aria-label", copy.closeAria);
      closeBtn.setAttribute("title", copy.closeTitle);
    }
    if (sendBtnEl) {
      sendBtnEl.setAttribute("aria-label", copy.sendAria);
    }
    if (promptClose) {
      promptClose.setAttribute("aria-label", copy.dismissPromptAria);
    }
    if (launcher) {
      launcher.setAttribute("aria-label", isOpen ? copy.closeAria : copy.openAria);
    }
    updateComposerPlaceholder();
  }

  /* ------------------------------------------------------------------------
     RENDERING
     ------------------------------------------------------------------------ */
  function scrollToBottom() {
    requestAnimationFrame(() => {
      if (messagesEl) {
        messagesEl.scrollTop = messagesEl.scrollHeight;
      }
    });
  }

  function clearActiveControls() {
    if (activeControlsEl && activeControlsEl.parentNode) {
      activeControlsEl.parentNode.removeChild(activeControlsEl);
    }
    activeControlsEl = null;
  }

  function showInputFeedback(msg) {
    if (!feedbackEl) return;
    if (!msg) {
      feedbackEl.hidden = true;
      feedbackEl.textContent = "";
      inputEl.classList.remove("is-invalid");
      return;
    }
    feedbackEl.textContent = msg;
    feedbackEl.hidden = false;
    inputEl.classList.remove("is-invalid");
    void inputEl.offsetWidth;
    inputEl.classList.add("is-invalid");
  }

  function appendUserMessage(text) {
    clearActiveControls();
    lastSummaryRefs = null;
    const wrap = document.createElement("div");
    wrap.className = "chat-msg chat-msg-user";
    wrap.innerHTML = `
      <div class="chat-bubble">${escapeHtml(text)}</div>
      <span class="chat-msg-time">${nowTimeLabel()}</span>
    `;
    messagesEl.appendChild(wrap);
    scrollToBottom();
  }

  function createTypingIndicator() {
    const el = document.createElement("div");
    el.className = "chat-typing";
    el.setAttribute("aria-label", cb().typingAria);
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
    delay = cfg.chatbot.typingDelayMs,
    afterRender = null,
  }) {
    clearActiveControls();
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }

    const existingTyping = messagesEl.querySelector(".chat-typing");
    if (existingTyping) existingTyping.remove();

    const typingEl = createTypingIndicator();
    messagesEl.appendChild(typingEl);
    isTyping = true;
    scrollToBottom();

    typingTimer = setTimeout(() => {
      typingTimer = null;
      isTyping = false;
      typingEl.remove();

      const msgWrap = document.createElement("div");
      msgWrap.className = "chat-msg chat-msg-bot";

      const paragraphs = Array.isArray(text) ? text : [text];
      const textHtml = paragraphs
        .filter(Boolean)
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");

      const stepHtml = stepLabel ? `<span class="chat-step-pill">${escapeHtml(stepLabel)}</span>` : "";

      msgWrap.innerHTML = `
        <div class="chat-bubble">
          ${stepHtml}
          ${textHtml}
        </div>
        ${htmlCard}
        <span class="chat-msg-time">${nowTimeLabel()}</span>
      `;
      messagesEl.appendChild(msgWrap);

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
          controls.appendChild(buildDatePickerControl());
        }

        messagesEl.appendChild(controls);
        activeControlsEl = controls;
      }

      if (typeof afterRender === "function") {
        afterRender(msgWrap, controls);
      }

      scrollToBottom();
    }, delay);
  }

  function buildDatePickerControl() {
    const b = bk();
    const wrap = document.createElement("div");
    wrap.className = "chat-date-picker-wrap";

    const todayISO = formatDateISO(new Date());
    const maxISO = getMaxBookingDateISO();
    const maxDays = (cfg.bookingApi && cfg.bookingApi.maxDaysAhead) || 90;

    wrap.innerHTML = `
      <label class="chat-date-label" for="chat-inline-date">${escapeHtml(interpolate(b.datePickerLabel, { maxDays }))}</label>
      <div class="chat-date-row">
        <input type="date" id="chat-inline-date" class="chat-date-input" min="${todayISO}" max="${maxISO}" value="${state.draft.dateISO || ""}" />
        <button type="button" class="chat-date-submit">${escapeHtml(b.dateSelectBtn)}</button>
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
      const picked = parseISODate(val);
      const today = parseISODate(todayISO);
      const maxDt = parseISODate(maxISO);
      if (!picked || picked < today) {
        errorEl.textContent = b.dateErrPast;
        errorEl.hidden = false;
        return;
      }
      if (maxDt && picked > maxDt) {
        errorEl.textContent = interpolate(b.dateErrMax, { maxDays });
        errorEl.hidden = false;
        return;
      }
      if (cfg.hours.closedDaysOfWeek.includes(picked.getDay())) {
        errorEl.textContent = b.dateErrSunday;
        errorEl.hidden = false;
        return;
      }
      errorEl.hidden = true;
      handleDateSelected(val);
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
    const qr = cb().quickReplies;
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
        appendUserMessage(item.label);
        handleQuickAction(item.action);
      },
    }));
  }

  /* ------------------------------------------------------------------------
     STANDARD INFORMATION FLOWS
     ------------------------------------------------------------------------ */
  function showGreeting(delay = 220) {
    state.mode = "idle";
    state.editingReturnToSummary = false;
    state.consentChecked = false;
    isSubmitting = false;
    lastSummaryRefs = null;
    state.draft = createEmptyDraft();
    updateComposerPlaceholder();
    botSay({
      text: cb().greeting,
      chips: mainQuickReplyChips(),
      delay,
    });
  }

  function showPricesFlow() {
    state.mode = "idle";
    updateComposerPlaceholder();
    const copy = cb();
    const rows = cfg.treatments
      .map((t) => {
        const info = getTreatmentDisplay(t);
        return `
        <div class="chat-list-row">
          <span class="chat-list-label">${escapeHtml(info.name)}</span>
          <span class="chat-list-value">${escapeHtml(info.priceLabel)}</span>
        </div>`;
      })
      .join("");

    botSay({
      text: copy.prices.intro,
      htmlCard: `<div class="chat-card" aria-label="${escapeHtml(copy.prices.cardAria)}">${rows}</div>`,
      chips: [
        { label: copy.quickReplies.book, variant: "primary", onClick: () => { appendUserMessage(copy.quickReplies.book); startBookingFlow(); } },
        { label: copy.quickReplies.hours, onClick: () => { appendUserMessage(copy.quickReplies.hours); showHoursFlow(); } },
        { label: copy.quickReplies.contact, onClick: () => { appendUserMessage(copy.quickReplies.contact); showContactFlow(); } },
      ],
    });
  }

  function showHoursFlow() {
    state.mode = "idle";
    updateComposerPlaceholder();
    const copy = cb();
    const rows = cfg.hours.rows
      .map((r) => {
        const localized = (d().hours.rows && d().hours.rows[r.id]) || r;
        return `
        <div class="chat-list-row">
          <span class="chat-list-label">${escapeHtml(localized.days)}</span>
          <span class="chat-list-value">${escapeHtml(localized.time)}</span>
        </div>`;
      })
      .join("");

    botSay({
      text: copy.hours.intro,
      htmlCard: `<div class="chat-card" aria-label="${escapeHtml(copy.hours.cardAria)}">${rows}</div>`,
      chips: [
        { label: copy.quickReplies.book, variant: "primary", onClick: () => { appendUserMessage(copy.quickReplies.book); startBookingFlow(); } },
        { label: copy.quickReplies.location, onClick: () => { appendUserMessage(copy.quickReplies.location); showLocationFlow(); } },
      ],
    });
  }

  function showLocationFlow() {
    state.mode = "idle";
    updateComposerPlaceholder();
    const copy = cb();
    const card = `
      <div class="chat-card" aria-label="${escapeHtml(copy.location.cardAria)}">
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(copy.location.addressLabel)}</span><span class="chat-list-value">${escapeHtml(cfg.clinic.addressLine1)}</span></div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(copy.location.cityLabel)}</span><span class="chat-list-value">${escapeHtml(cfg.clinic.addressLine2)}</span></div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(copy.location.metroLabel)}</span><span class="chat-list-value">${escapeHtml(copy.location.metroValue)}</span></div>
      </div>`;

    botSay({
      text: interpolate(copy.location.intro, {
        clinic: cfg.clinic.name,
        address: cfg.clinic.fullAddress,
      }),
      htmlCard: card,
      chips: [
        { label: copy.quickReplies.book, variant: "primary", onClick: () => { appendUserMessage(copy.quickReplies.book); startBookingFlow(); } },
        { label: copy.quickReplies.hours, onClick: () => { appendUserMessage(copy.quickReplies.hours); showHoursFlow(); } },
      ],
    });
  }

  function showContactFlow() {
    state.mode = "idle";
    updateComposerPlaceholder();
    const copy = cb();
    const card = `
      <div class="chat-card" aria-label="${escapeHtml(copy.contact.cardAria)}">
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(copy.contact.phoneLabel)}</span><a class="chat-list-value" href="${escapeHtml(cfg.clinic.phoneHref)}">${escapeHtml(cfg.clinic.phoneDisplay)}</a></div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(copy.contact.emailLabel)}</span><a class="chat-list-value" href="${escapeHtml(cfg.clinic.emailHref)}">${escapeHtml(cfg.clinic.email)}</a></div>
      </div>`;

    botSay({
      text: interpolate(copy.contact.intro, {
        hoursSummary: d().hours.summary,
      }),
      htmlCard: card,
      chips: [
        { label: copy.quickReplies.book, variant: "primary", onClick: () => { appendUserMessage(copy.quickReplies.book); startBookingFlow(); } },
        { label: copy.quickReplies.mainMenu, variant: "muted", onClick: () => { appendUserMessage(copy.quickReplies.mainMenu); showMainMenuPrompt(); } },
      ],
    });
  }

  function showEmergencyFlow() {
    state.mode = "idle";
    updateComposerPlaceholder();
    const copy = cb();
    const emergencyNum = cfg.clinic.emergencyNumber || "103";
    const card = `
      <div class="chat-card chat-card-urgent" aria-label="${escapeHtml(copy.emergency.cardAria)}">
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(copy.emergency.callNowLabel)}</span><a class="chat-list-value" href="${escapeHtml(cfg.clinic.phoneHref)}">${escapeHtml(cfg.clinic.phoneDisplay)}</a></div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(copy.emergency.outOfHoursLabel)}</span><a class="chat-list-value" href="tel:${escapeHtml(emergencyNum)}">${escapeHtml(interpolate(copy.emergency.outOfHoursValue, { emergencyNumber: emergencyNum }))}</a></div>
      </div>`;

    botSay({
      text: copy.emergency.paragraphs.map((p) =>
        interpolate(p, { emergencyNumber: emergencyNum })
      ),
      htmlCard: card,
      chips: [
        { label: copy.quickReplies.bookEmergency, variant: "primary", onClick: () => { appendUserMessage(copy.quickReplies.bookEmergency); startBookingFlow("emergency"); } },
        { label: copy.quickReplies.hours, onClick: () => { appendUserMessage(copy.quickReplies.hours); showHoursFlow(); } },
      ],
    });
  }

  function showCancelFlow() {
    state.mode = "idle";
    updateComposerPlaceholder();
    const copy = cb();
    const card = `
      <div class="chat-card" aria-label="${escapeHtml(copy.cancel.cardAria)}">
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(copy.cancel.noticeLabel)}</span><span class="chat-list-value">${escapeHtml(copy.cancel.noticeValue)}</span></div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(copy.cancel.phoneLabel)}</span><a class="chat-list-value" href="${escapeHtml(cfg.clinic.phoneHref)}">${escapeHtml(cfg.clinic.phoneDisplay)}</a></div>
      </div>`;

    botSay({
      text: copy.cancel.intro,
      htmlCard: card,
      chips: [
        { label: copy.quickReplies.bookNew, variant: "primary", onClick: () => { appendUserMessage(copy.quickReplies.bookNew); startBookingFlow(); } },
        { label: copy.quickReplies.mainMenu, variant: "muted", onClick: () => { appendUserMessage(copy.quickReplies.mainMenu); showMainMenuPrompt(); } },
      ],
    });
  }

  function showTreatmentDetailFlow(treatment) {
    state.mode = "idle";
    updateComposerPlaceholder();
    const copy = cb();
    const info = getTreatmentDisplay(treatment);
    const bookLabel = interpolate(copy.quickReplies.bookTreatment, { treatment: info.name });
    const card = `
      <div class="chat-card">
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(info.name)}</span><span class="chat-list-value">${escapeHtml(info.priceLabel)}</span></div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(copy.treatmentDetail.durationLabel)}</span><span class="chat-list-value">${escapeHtml(info.duration)}</span></div>
      </div>`;

    botSay({
      text: info.description,
      htmlCard: card,
      chips: [
        { label: bookLabel, variant: "primary", onClick: () => { appendUserMessage(bookLabel); startBookingFlow(treatment.id); } },
        { label: copy.quickReplies.allPrices, onClick: () => { appendUserMessage(copy.quickReplies.allPrices); showPricesFlow(); } },
      ],
    });
  }

  function showSavedDemoRefFlow() {
    state.mode = "idle";
    const copy = cb();
    const latest = loadNonSensitiveDemoRef();
    if (!latest) {
      botSay({
        text: copy.savedDemo.noneText,
        chips: mainQuickReplyChips(),
      });
      return;
    }

    const treatmentObj = findTreatmentById(latest.treatmentId);
    const treatmentName = treatmentObj ? getTreatmentDisplay(treatmentObj).name : latest.treatmentId || "";
    const dateLabel = latest.dateISO ? formatReadableDate(latest.dateISO, true) : "";
    const timeLabel = latest.time ? formatSlotLabel(latest.time) : "";

    const card = `
      <div class="chat-card chat-card-demo">
        <span class="chat-demo-pill">${escapeHtml(copy.savedDemo.pill)}</span>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(copy.savedDemo.refLabel)}</span><span class="chat-list-value">${escapeHtml(latest.reference)}</span></div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(copy.savedDemo.treatmentLabel)}</span><span class="chat-list-value">${escapeHtml(treatmentName)}</span></div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(copy.savedDemo.whenLabel)}</span><span class="chat-list-value">${escapeHtml(dateLabel)} · ${escapeHtml(timeLabel)}</span></div>
      </div>`;

    botSay({
      text: copy.savedDemo.intro,
      htmlCard: card,
      chips: mainQuickReplyChips(),
    });
  }

  function showUnknownFlow() {
    state.mode = "idle";
    updateComposerPlaceholder();
    botSay({
      text: cb().unknownReply,
      chips: mainQuickReplyChips(),
    });
  }

  function showMainMenuPrompt() {
    state.mode = "idle";
    state.editingReturnToSummary = false;
    updateComposerPlaceholder();
    botSay({
      text: cb().mainMenuPrompt,
      chips: mainQuickReplyChips(),
    });
  }

  /* ------------------------------------------------------------------------
     BOOKING FLOW (5 privacy-minimised steps -> Summary + Consent -> API)
     ------------------------------------------------------------------------ */
  function startBookingFlow(preselectedTreatmentId = null) {
    state.draft = createEmptyDraft();
    state.consentChecked = false;
    state.editingReturnToSummary = false;
    isSubmitting = false;

    if (preselectedTreatmentId) {
      const chosen = findTreatmentById(preselectedTreatmentId);
      if (chosen) {
        const info = getTreatmentDisplay(chosen);
        state.draft.treatmentId = chosen.id;
        state.draft.treatmentName = info.name;
        state.draft.treatmentPrice = info.priceLabel;
        askForDate(
          interpolate(bk().preselectedDate, {
            treatment: info.name,
            price: info.priceLabel,
          })
        );
        return;
      }
    }
    askForTreatment();
  }

  function askForTreatment() {
    const b = bk();
    state.mode = "book_treatment";
    updateComposerPlaceholder();
    botSay({
      stepLabel: state.editingReturnToSummary ? b.editStepTreatment : b.step1,
      text: b.askTreatment,
      chips: cfg.treatments.map((t) => {
        const info = getTreatmentDisplay(t);
        return {
          label: info.name,
          meta: info.priceLabel,
          onClick: () => handleTreatmentSelected(t),
        };
      }),
    });
  }

  function handleTreatmentSelected(treatment) {
    const info = getTreatmentDisplay(treatment);
    appendUserMessage(`${info.name} (${info.priceLabel})`);
    state.draft.treatmentId = treatment.id;
    state.draft.treatmentName = info.name;
    state.draft.treatmentPrice = info.priceLabel;
    state.draft.idempotencyKey = generateIdempotencyKey();

    if (state.editingReturnToSummary) {
      state.editingReturnToSummary = false;
      askForConfirmation();
      return;
    }
    askForDate();
  }

  function askForDate(customText) {
    const b = bk();
    state.mode = "book_date";
    updateComposerPlaceholder();
    const dates = getNextOpenDates(4);
    botSay({
      stepLabel: state.editingReturnToSummary ? b.editStepDate : b.step2,
      text: customText || b.askDate,
      chips: dates.map((dt) => ({
        label: dt.label,
        onClick: () => handleDateSelected(dt.iso),
      })),
      datePicker: true,
    });
  }

  function handleDateSelected(iso) {
    const label = formatReadableDate(iso, true);
    appendUserMessage(label);
    state.draft.dateISO = iso;
    state.draft.dateLabel = label;
    state.draft.idempotencyKey = generateIdempotencyKey();

    const availableSlots = getSlotsForDate(iso);
    if (state.draft.time && !availableSlots.includes(state.draft.time)) {
      state.draft.time = "";
      state.editingReturnToSummary = false;
      askForTime(bk().saturdayTimeChanged);
      return;
    }

    if (state.editingReturnToSummary) {
      state.editingReturnToSummary = false;
      askForConfirmation();
      return;
    }
    askForTime();
  }

  function askForTime(customText) {
    const b = bk();
    state.mode = "book_time";
    updateComposerPlaceholder();
    const slots = getSlotsForDate(state.draft.dateISO);
    botSay({
      stepLabel: state.editingReturnToSummary ? b.editStepTime : b.step3,
      text: customText || interpolate(b.askTime, { date: state.draft.dateLabel }),
      chips: slots.map((canonicalSlot) => ({
        label: formatSlotLabel(canonicalSlot),
        onClick: () => handleTimeSelected(canonicalSlot),
      })),
    });
  }

  function handleTimeSelected(canonicalSlot) {
    appendUserMessage(formatSlotLabel(canonicalSlot));
    state.draft.time = canonicalSlot;
    state.draft.idempotencyKey = generateIdempotencyKey();

    if (state.editingReturnToSummary) {
      state.editingReturnToSummary = false;
      askForConfirmation();
      return;
    }
    askForName();
  }

  function askForName() {
    const b = bk();
    state.mode = "book_name";
    updateComposerPlaceholder();
    botSay({
      stepLabel: state.editingReturnToSummary ? b.editStepName : b.step4,
      text: b.askName,
      chips: state.editingReturnToSummary
        ? [{ label: b.cancelEdit, variant: "muted", onClick: () => { state.editingReturnToSummary = false; askForConfirmation(); } }]
        : [],
    });
    focusInputSoon();
  }

  function askForPhone(retry = false) {
    const b = bk();
    state.mode = "book_phone";
    updateComposerPlaceholder();
    botSay({
      stepLabel: state.editingReturnToSummary ? b.editStepPhone : b.step5,
      text: retry
        ? interpolate(b.invalidPhone, { phoneExample: cfg.clinic.phoneExample })
        : interpolate(b.askPhone, { name: state.draft.fullName }),
      chips: state.editingReturnToSummary
        ? [{ label: b.cancelEdit, variant: "muted", onClick: () => { state.editingReturnToSummary = false; askForConfirmation(); } }]
        : [],
    });
    focusInputSoon();
  }

  function askForConfirmation() {
    const b = bk();
    state.mode = "book_summary";
    updateComposerPlaceholder();

    const treatmentObj = findTreatmentById(state.draft.treatmentId);
    const treatmentInfo = treatmentObj
      ? getTreatmentDisplay(treatmentObj)
      : { name: state.draft.treatmentName, priceLabel: state.draft.treatmentPrice };
    const displayTime = formatSlotLabel(state.draft.time);

    const card = `
      <div class="chat-card" aria-label="${escapeHtml(b.summaryAria)}">
        <div class="chat-summary-title">${escapeHtml(b.summaryTitle)}</div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(b.labels.treatment)}</span><span class="chat-list-value">${escapeHtml(treatmentInfo.name)}</span></div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(b.labels.price)}</span><span class="chat-list-value">${escapeHtml(treatmentInfo.priceLabel)}</span></div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(b.labels.date)}</span><span class="chat-list-value">${escapeHtml(state.draft.dateLabel)}</span></div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(b.labels.time)}</span><span class="chat-list-value">${escapeHtml(displayTime)}</span></div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(b.labels.name)}</span><span class="chat-list-value">${escapeHtml(state.draft.fullName)}</span></div>
        <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(b.labels.phone)}</span><span class="chat-list-value">${escapeHtml(state.draft.phone)}</span></div>

        <label class="chat-consent-wrap" for="chat-consent-checkbox">
          <input type="checkbox" id="chat-consent-checkbox" ${state.consentChecked ? "checked" : ""} />
          <span class="chat-consent-text">
            ${escapeHtml(b.consentText)}
            <a href="#privacy" id="chat-privacy-jump">${escapeHtml(b.privacyLink)}</a>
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

    botSay({
      stepLabel: b.editStepSummary,
      text: b.summaryIntro,
      htmlCard: card,
      chips: [
        {
          id: "chat-confirm-submit-btn",
          label: b.confirmBtn,
          variant: "primary",
          disabled: !state.consentChecked,
          onClick: () => submitBookingToBackend(),
        },
        {
          id: "chat-edit-details-btn",
          label: b.editBtn,
          onClick: () => {
            if (isSubmitting) return;
            askWhichFieldToEdit();
          },
        },
        {
          id: "chat-start-over-btn",
          label: b.startOverBtn,
          variant: "muted",
          onClick: () => {
            if (isSubmitting) return;
            appendUserMessage(b.startOverUserMsg);
            showGreeting(240);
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

        lastSummaryRefs = { checkbox, consentErr, apiErr, hpInput, submitBtn, editBtn, startOverBtn };

        if (checkbox) {
          checkbox.addEventListener("change", () => {
            state.consentChecked = checkbox.checked;
            if (consentErr) consentErr.hidden = true;
            if (submitBtn && !isSubmitting) {
              submitBtn.disabled = !state.consentChecked;
            }
          });
        }

        if (privacyJump) {
          privacyJump.addEventListener("click", () => {
            if (window.innerWidth <= 640) closeChat();
          });
        }
      },
    });
  }

  function askWhichFieldToEdit() {
    const b = bk();
    appendUserMessage(b.editUserMsg);
    lastSummaryRefs = null;
    state.mode = "book_edit_pick";
    botSay({
      text: b.editPickPrompt,
      chips: [
        { label: b.editFields.treatment, onClick: () => { state.editingReturnToSummary = true; appendUserMessage(b.editFields.treatment); askForTreatment(); } },
        { label: b.editFields.date, onClick: () => { state.editingReturnToSummary = true; appendUserMessage(b.editFields.date); askForDate(); } },
        { label: b.editFields.time, onClick: () => { state.editingReturnToSummary = true; appendUserMessage(b.editFields.time); askForTime(); } },
        { label: b.editFields.name, onClick: () => { state.editingReturnToSummary = true; appendUserMessage(b.editFields.name); askForName(); } },
        { label: b.editFields.phone, onClick: () => { state.editingReturnToSummary = true; appendUserMessage(b.editFields.phone); askForPhone(); } },
        { label: b.editFields.back, variant: "muted", onClick: () => askForConfirmation() },
      ],
    });
  }

  function setSummaryLoadingState(loading, labelText) {
    const b = bk();
    isSubmitting = loading;
    if (!lastSummaryRefs) return;
    const { submitBtn, editBtn, startOverBtn, checkbox } = lastSummaryRefs;
    if (submitBtn) {
      submitBtn.disabled = loading ? true : !state.consentChecked;
      submitBtn.classList.toggle("is-loading", loading);
      submitBtn.innerHTML = loading
        ? `<span class="chat-spinner" aria-hidden="true"></span><span>${escapeHtml(b.sending)}</span>`
        : `<span>${escapeHtml(labelText || b.confirmBtn)}</span>`;
    }
    if (editBtn) editBtn.disabled = loading;
    if (startOverBtn) startOverBtn.disabled = loading;
    if (checkbox) checkbox.disabled = loading;
  }

  function showSummaryApiError(message) {
    if (!lastSummaryRefs || !lastSummaryRefs.apiErr) return;
    const { apiErr } = lastSummaryRefs;
    const alreadyHasPhone = message.includes(cfg.clinic.phoneDisplay);
    if (alreadyHasPhone) {
      const escaped = escapeHtml(message);
      const linked = escaped.replace(
        escapeHtml(cfg.clinic.phoneDisplay),
        `<a href="${escapeHtml(cfg.clinic.phoneHref)}">${escapeHtml(cfg.clinic.phoneDisplay)}</a>`
      );
      apiErr.innerHTML = linked;
    } else {
      apiErr.innerHTML = `${escapeHtml(message)} <br />${escapeHtml(bk().callUsPrefix)} <a href="${escapeHtml(cfg.clinic.phoneHref)}">${escapeHtml(cfg.clinic.phoneDisplay)}</a>.`;
    }
    apiErr.hidden = false;
    scrollToBottom();
  }

  function localizeServerError(status, serverError) {
    const b = bk();
    const vars = { phone: cfg.clinic.phoneDisplay };
    if (status === 429) return interpolate(b.errRateLimit, vars);
    if (status === 503) return interpolate(b.errUnavailable, vars);
    if (status === 502 || status === 500) return interpolate(b.errGeneric, vars);
    if (currentLang === "en" && serverError) return serverError;
    return interpolate(b.errGeneric, vars);
  }

  async function submitBookingToBackend() {
    if (isSubmitting) return;
    const b = bk();

    if (!state.consentChecked || (lastSummaryRefs && lastSummaryRefs.checkbox && !lastSummaryRefs.checkbox.checked)) {
      if (lastSummaryRefs && lastSummaryRefs.consentErr) {
        lastSummaryRefs.consentErr.textContent = b.consentRequired;
        lastSummaryRefs.consentErr.hidden = false;
        scrollToBottom();
      }
      return;
    }

    if (lastSummaryRefs && lastSummaryRefs.consentErr) lastSummaryRefs.consentErr.hidden = true;
    if (lastSummaryRefs && lastSummaryRefs.apiErr) lastSummaryRefs.apiErr.hidden = true;

    const honeypotValue = lastSummaryRefs && lastSummaryRefs.hpInput ? lastSummaryRefs.hpInput.value : "";
    const endpoint = (cfg.bookingApi && cfg.bookingApi.endpoint) || "/api/bookings";

    const payload = {
      treatment: state.draft.treatmentId,
      preferredDate: state.draft.dateISO,
      preferredTime: state.draft.time,
      fullName: state.draft.fullName,
      phone: state.draft.phone,
      consent: true,
      source: (cfg.bookingApi && cfg.bookingApi.allowedSource) || "website-chatbot",
      language: currentLang,
      idempotencyKey: state.draft.idempotencyKey,
      website: honeypotValue,
    };

    setSummaryLoadingState(true);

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
        const errMsg = localizeServerError(response.status, data && data.error);
        setSummaryLoadingState(false, b.retryBtn);
        showSummaryApiError(errMsg);
        if (pendingLangSync) {
          pendingLangSync = false;
          syncChromeText();
        }
        return;
      }

      // Submission succeeded!
      isSubmitting = false;
      const snapshot = { ...state.draft };
      const reference = String(data.reference || "");
      const isDemo = Boolean(data.demoMode);
      const displayTime = formatSlotLabel(snapshot.time);

      if (isDemo) {
        saveNonSensitiveDemoRef(reference, snapshot.treatmentId, snapshot.dateISO, snapshot.time);
      }

      clearActiveControls();
      if (lastSummaryRefs && lastSummaryRefs.checkbox) {
        lastSummaryRefs.checkbox.disabled = true;
      }
      lastSummaryRefs = null;

      state.mode = "idle";
      state.editingReturnToSummary = false;
      state.consentChecked = false;
      state.draft = createEmptyDraft();
      updateComposerPlaceholder();

      appendUserMessage(b.confirmUserMsg);

      const copy = cb();
      if (isDemo) {
        const card = `
          <div class="chat-card chat-card-demo" aria-label="${escapeHtml(b.demoPill)}">
            <span class="chat-demo-pill">${escapeHtml(b.demoPill)}</span>
            <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(b.labels.treatment)}</span><span class="chat-list-value">${escapeHtml(snapshot.treatmentName)}</span></div>
            <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(b.labels.date)} &amp; ${escapeHtml(b.labels.time)}</span><span class="chat-list-value">${escapeHtml(snapshot.dateLabel)} · ${escapeHtml(displayTime)}</span></div>
            <span class="chat-ref-badge">${escapeHtml(interpolate(b.demoRefLabel, { ref: reference }))}</span>
          </div>`;

        botSay({
          delay: 180,
          text: [
            interpolate(b.demoConfirm1, {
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
            { label: copy.quickReplies.bookAnother, onClick: () => { appendUserMessage(copy.quickReplies.bookAnother); startBookingFlow(); } },
            { label: copy.quickReplies.mainMenu, variant: "muted", onClick: () => { appendUserMessage(copy.quickReplies.mainMenu); showMainMenuPrompt(); } },
          ],
        });
      } else {
        const confirmationText = interpolate(b.realConfirm, {
          name: snapshot.fullName,
          treatment: snapshot.treatmentName,
          date: snapshot.dateLabel,
          time: displayTime,
          ref: reference,
        });

        const card = `
          <div class="chat-card chat-card-success" aria-label="${escapeHtml(b.realTitle)}">
            <div class="chat-summary-title">${escapeHtml(b.realTitle)}</div>
            <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(b.labels.treatment)}</span><span class="chat-list-value">${escapeHtml(snapshot.treatmentName)}</span></div>
            <div class="chat-list-row"><span class="chat-list-label">${escapeHtml(b.labels.date)} &amp; ${escapeHtml(b.labels.time)}</span><span class="chat-list-value">${escapeHtml(snapshot.dateLabel)} · ${escapeHtml(displayTime)}</span></div>
            <span class="chat-ref-badge">${escapeHtml(interpolate(b.realRefLabel, { ref: reference }))}</span>
          </div>`;

        botSay({
          delay: 180,
          text: confirmationText,
          htmlCard: card,
          chips: [
            { label: copy.quickReplies.bookAnother, onClick: () => { appendUserMessage(copy.quickReplies.bookAnother); startBookingFlow(); } },
            { label: copy.quickReplies.mainMenu, variant: "muted", onClick: () => { appendUserMessage(copy.quickReplies.mainMenu); showMainMenuPrompt(); } },
          ],
        });
      }

      if (pendingLangSync) {
        pendingLangSync = false;
        syncChromeText();
      }
    } catch (_networkErr) {
      setSummaryLoadingState(false, b.retryBtn);
      showSummaryApiError(b.errNetwork);
      if (pendingLangSync) {
        pendingLangSync = false;
        syncChromeText();
      }
    }
  }

  function updateComposerPlaceholder() {
    if (!inputEl) return;
    const p = bk().placeholders;
    const raw = p[state.mode] || p.idle;
    inputEl.placeholder = interpolate(raw, { phoneExample: cfg.clinic.phoneExample });
  }

  function focusInputSoon() {
    setTimeout(() => {
      if (isOpen && inputEl && window.innerWidth > 640) {
        inputEl.focus();
      }
    }, cfg.chatbot.typingDelayMs + 80);
  }

  /* ------------------------------------------------------------------------
     TRILINGUAL INTENT & INPUT ROUTER (EN / RU / UZ)
     ------------------------------------------------------------------------ */
  function handleQuickAction(action) {
    switch (action) {
      case "book": startBookingFlow(); break;
      case "prices": showPricesFlow(); break;
      case "hours": showHoursFlow(); break;
      case "location": showLocationFlow(); break;
      case "contact": showContactFlow(); break;
      case "emergency": showEmergencyFlow(); break;
      default: showMainMenuPrompt();
    }
  }

  function matchesAny(text, phrases) {
    return phrases.some((p) => text.includes(p));
  }

  function handleUserMessage(rawText) {
    if (isSubmitting) return;
    const text = rawText.trim();
    if (!text) {
      showInputFeedback(cb().emptyFeedback);
      return;
    }
    showInputFeedback("");

    const norm = normalizeText(text);

    // Block typed confirmation if consent checkbox is unchecked
    const isConfirmWord = /^(yes|confirm|ok|okay|looks good|book it|send|да|подтверждаю|ок|отправить|хорошо|верно|ha|tasdiqlayman|yubor|mayli|yaxshi|to'g'ri|togri)$/.test(norm);
    if (state.mode === "book_summary" && isConfirmWord) {
      if (!state.consentChecked) {
        if (lastSummaryRefs && lastSummaryRefs.consentErr) {
          lastSummaryRefs.consentErr.textContent = bk().consentRequired;
          lastSummaryRefs.consentErr.hidden = false;
          scrollToBottom();
        }
        return;
      }
      submitBookingToBackend();
      return;
    }

    appendUserMessage(text);

    // Global emergency / pain escape (EN / RU / UZ)
    const isEmergency = matchesAny(norm, TREATMENT_KEYWORDS.emergency);
    if (isEmergency) {
      showEmergencyFlow();
      return;
    }

    // Global restart / menu (EN / RU / UZ)
    if (/^(restart|reset|start over|home|menu|заново|сначала|меню|главное меню|boshidan|menyu|asosiy menyu)$/.test(norm)) {
      showGreeting(240);
      return;
    }

    // Active booking steps
    if (state.mode === "book_name") {
      if (!validateName(text)) {
        botSay({ text: bk().invalidName });
        return;
      }
      state.draft.fullName = text;
      state.draft.idempotencyKey = generateIdempotencyKey();
      if (state.editingReturnToSummary) {
        state.editingReturnToSummary = false;
        askForConfirmation();
      } else {
        askForPhone();
      }
      return;
    }

    if (state.mode === "book_phone") {
      if (!validatePhone(text)) {
        askForPhone(true);
        return;
      }
      state.draft.phone = text;
      state.draft.idempotencyKey = generateIdempotencyKey();
      state.editingReturnToSummary = false;
      askForConfirmation();
      return;
    }

    if (state.mode === "book_treatment") {
      const matched = findTreatmentInText(norm);
      if (matched) {
        const info = getTreatmentDisplay(matched);
        state.draft.treatmentId = matched.id;
        state.draft.treatmentName = info.name;
        state.draft.treatmentPrice = info.priceLabel;
        state.draft.idempotencyKey = generateIdempotencyKey();
        if (state.editingReturnToSummary) {
          state.editingReturnToSummary = false;
          askForConfirmation();
        } else {
          askForDate();
        }
        return;
      }
    }

    if (state.mode === "book_time") {
      const slots = getSlotsForDate(state.draft.dateISO);
      const compactNorm = norm.replace(/\s+/g, "");
      const foundSlot = slots.find((s) => {
        const s24 = formatSlotLabel(s).toLowerCase();
        return (
          norm.includes(s.toLowerCase()) ||
          compactNorm.includes(s.replace(/\s+/g, "").toLowerCase()) ||
          norm.includes(s24)
        );
      });
      if (foundSlot) {
        state.draft.time = foundSlot;
        state.draft.idempotencyKey = generateIdempotencyKey();
        if (state.editingReturnToSummary) {
          state.editingReturnToSummary = false;
          askForConfirmation();
        } else {
          askForName();
        }
        return;
      }
    }

    if (state.mode === "book_summary" && matchesAny(norm, ["edit", "change", "измен", "o'zgartir", "ozgartir"])) {
      askWhichFieldToEdit();
      return;
    }

    // Trilingual keyword matching (EN / RU / UZ)
    const wantsBook = matchesAny(norm, [
      "book", "appointment", "schedule", "reserve", "slot", "visit",
      "запис", "заброн", "бронь", "прием", "приём", "визит", "слот", "окошк",
      "yozil", "qabul", "bron", "band", "uchrashuv", "ko'rikka", "korikka",
    ]);

    const wantsPrice = matchesAny(norm, [
      "price", "prices", "cost", "costs", "fee", "fees", "how much", "$", "usd", "dollar", "dollars", "quote", "expensive", "pay", "free",
      "цена", "цены", "цене", "стоимость", "стоит", "сколько", "прайс", "доллар", "оплат", "бесплатн", "дорог", "тариф", "расценк",
      "narx", "narxi", "narxlar", "qancha", "necha", "pul", "dollar", "to'lov", "tolov", "bepul", "qimmat", "arzon", "xarajat",
    ]);

    const wantsHours = matchesAny(norm, [
      "hour", "hours", "open", "opening", "close", "closing", "timing", "times", "when", "saturday", "sunday", "weekend", "evening", "late",
      "час", "часы", "время", "график", "расписан", "работает", "работаете", "открыт", "открыто", "закрыт", "закрыто", "когда", "суббот", "воскресен", "выходн", "вечер", "будн",
      "vaqt", "vaqti", "soat", "ish vaqti", "ochiq", "yopiq", "ishlay", "ishlaysiz", "qachon", "shanba", "yakshanba", "dam olish", "kechqurun", "kechki",
    ]);

    const wantsLocation = matchesAny(norm, [
      "location", "address", "where", "map", "direction", "directions", "tashkent", "amir temur", "metro", "uzbekistan", "find you",
      "адрес", "где", "находит", "локац", "карта", "карте", "ташкент", "амир", "темур", "метро", "добраться", "узбекистан", "проспект",
      "manzil", "qayerda", "qayerga", "joylash", "xarita", "toshkent", "amir temur", "metro", "borish", "o'zbekiston", "ozbekiston", "ko'cha", "kocha",
    ]);

    const wantsCancel = matchesAny(norm, [
      "cancel", "cancellation", "reschedule", "rebook", "move my", "change my", "refund",
      "отмен", "перенес", "перезапис", "изменить запись", "возврат",
      "bekor", "ko'chir", "kochir", "o'zgartir", "ozgartir", "qaytar",
    ]);

    const wantsHuman = matchesAny(norm, [
      "human", "reception", "receptionist", "staff", "person", "speak", "talk", "call", "phone", "email", "number", "agent", "someone", "contact",
      "человек", "ресепшн", "администратор", "персонал", "поговорить", "позвонить", "телефон", "номер", "почта", "контакт", "связаться", "оператор",
      "odam", "qabulxona", "administrator", "xodim", "gaplash", "qo'ng'iroq", "qongiroq", "telefon", "raqam", "pochta", "aloqa", "bog'lan", "boglan",
    ]);

    const wantsSaved = matchesAny(norm, [
      "my booking", "reference", "confirmation", "saved booking",
      "моя запись", "номер заявки", "подтвержден",
      "mening yozilishim", "so'rov raqami", "tasdiqlash raqami",
    ]);

    const matchedTreatment = findTreatmentInText(norm);

    if (wantsSaved) showSavedDemoRefFlow();
    else if (wantsCancel) showCancelFlow();
    else if (matchedTreatment && wantsBook) startBookingFlow(matchedTreatment.id);
    else if (matchedTreatment && !wantsHours && !wantsLocation) showTreatmentDetailFlow(matchedTreatment);
    else if (wantsPrice) showPricesFlow();
    else if (wantsHours) showHoursFlow();
    else if (wantsLocation) showLocationFlow();
    else if (wantsHuman) showContactFlow();
    else if (wantsBook) startBookingFlow();
    else if (/^(hi|hello|hey|hiya|good morning|good afternoon|good evening|привет|здравствуй|здравствуйте|добрый|salom|assalom|assalomu|xayrli)/.test(norm)) {
      botSay({
        text: cb().helloReply,
        chips: mainQuickReplyChips(),
      });
    } else if (matchesAny(norm, ["thank", "thanks", "cheers", "appreciate", "спасибо", "благодар", "rahmat", "raxmat", "tashakkur"])) {
      botSay({
        text: cb().thanksReply,
        chips: mainQuickReplyChips(),
      });
    } else {
      showUnknownFlow();
    }
  }

  /* ------------------------------------------------------------------------
     WINDOW OPEN / CLOSE / PROMPT BUBBLE / LANGUAGE SWITCH
     ------------------------------------------------------------------------ */
  function hidePromptBubble(persist = false) {
    if (promptTimer) {
      clearTimeout(promptTimer);
      promptTimer = null;
    }
    if (promptBubble) promptBubble.hidden = true;
    if (persist) {
      try {
        sessionStorage.setItem(PROMPT_SESSION_KEY, "1");
      } catch (_err) {
        // ignore
      }
    }
  }

  function schedulePromptBubble() {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(PROMPT_SESSION_KEY) === "1";
    } catch (_err) {
      dismissed = false;
    }
    if (dismissed || isOpen) return;

    promptTimer = setTimeout(() => {
      if (!isOpen && promptBubble) {
        promptBubble.hidden = false;
      }
    }, cfg.chatbot.promptDelayMs);
  }

  function openChat(options = {}) {
    if (!windowEl) return;
    lastTriggerEl = document.activeElement;
    hidePromptBubble(true);

    isOpen = true;
    windowEl.hidden = false;
    launcher.classList.add("is-open");
    launcher.setAttribute("aria-expanded", "true");
    launcher.setAttribute("aria-label", cb().closeAria);
    widget.classList.add("is-chat-open");
    document.body.classList.add("chat-is-open");

    if (!hasInitialized) {
      hasInitialized = true;
      if (options.startBooking) {
        state.mode = "idle";
        messagesEl.innerHTML = "";
        const greetWrap = document.createElement("div");
        greetWrap.className = "chat-msg chat-msg-bot";
        greetWrap.innerHTML = `
          <div class="chat-bubble"><p>${escapeHtml(cb().greeting)}</p></div>
          <span class="chat-msg-time">${nowTimeLabel()}</span>
        `;
        messagesEl.appendChild(greetWrap);
        startBookingFlow(options.treatmentId || null);
      } else if (options.action) {
        messagesEl.innerHTML = "";
        handleQuickAction(options.action);
      } else {
        showGreeting(180);
      }
    } else if (options.startBooking) {
      startBookingFlow(options.treatmentId || null);
    } else if (options.action) {
      handleQuickAction(options.action);
    }

    scrollToBottom();
    setTimeout(() => {
      if (window.innerWidth > 640 && inputEl) {
        inputEl.focus();
      } else if (closeBtn) {
        closeBtn.focus();
      }
    }, 60);
  }

  function closeChat() {
    if (!windowEl || !isOpen) return;
    isOpen = false;
    windowEl.hidden = true;
    launcher.classList.remove("is-open");
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-label", cb().openAria);
    widget.classList.remove("is-chat-open");
    document.body.classList.remove("chat-is-open");
    showInputFeedback("");

    if (lastTriggerEl && typeof lastTriggerEl.focus === "function" && lastTriggerEl !== document.body) {
      lastTriggerEl.focus();
    } else if (launcher) {
      launcher.focus();
    }
  }

  function restartConversation() {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
    messagesEl.innerHTML = "";
    activeControlsEl = null;
    lastSummaryRefs = null;
    isSubmitting = false;
    showInputFeedback("");
    showGreeting(160);
  }

  function setLanguage(lang) {
    if (!i18n[lang]) return;
    currentLang = lang;
    if (isSubmitting) {
      pendingLangSync = true;
      return;
    }
    syncChromeText();
    // Refresh thread cleanly so zero mixed-language bubbles remain
    if (hasInitialized && messagesEl) {
      restartConversation();
    }
  }

  function init(initialLang) {
    if (initialLang && i18n[initialLang]) {
      currentLang = initialLang;
    }

    widget = document.getElementById("chat-widget");
    windowEl = document.getElementById("chat-window");
    launcher = document.getElementById("chat-launcher");
    messagesEl = document.getElementById("chat-messages");
    formEl = document.getElementById("chat-form");
    inputEl = document.getElementById("chat-input");
    feedbackEl = document.getElementById("chat-input-feedback");
    restartBtn = document.getElementById("chat-restart-btn");
    closeBtn = document.getElementById("chat-close-btn");
    promptBubble = document.getElementById("chat-prompt-bubble");
    promptTrigger = document.getElementById("chat-prompt-trigger");
    promptClose = document.getElementById("chat-prompt-close");

    syncChromeText();

    launcher.addEventListener("click", () => {
      if (isOpen) closeChat();
      else openChat();
    });

    closeBtn.addEventListener("click", closeChat);
    restartBtn.addEventListener("click", restartConversation);

    promptTrigger.addEventListener("click", () => openChat());
    promptClose.addEventListener("click", () => hidePromptBubble(true));

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      if (isTyping || isSubmitting) return;
      const value = inputEl.value;
      if (!value.trim()) {
        showInputFeedback(cb().emptyFeedback);
        inputEl.focus();
        return;
      }
      inputEl.value = "";
      handleUserMessage(value);
    });

    inputEl.addEventListener("input", () => {
      if (inputEl.value.trim()) showInputFeedback("");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) {
        closeChat();
      }
    });

    schedulePromptBubble();
  }

  return {
    init,
    setLanguage,
    open: openChat,
    openBooking: (treatmentId = null) => openChat({ startBooking: true, treatmentId }),
    openAction: (action) => openChat({ action }),
    close: closeChat,
    restart: restartConversation,
  };
})();
