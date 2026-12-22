(function () {
  const cfg = window.CLINIC_CONFIG || {};
  const i18n = window.CLINIC_I18N || {};
  const CHEV_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  const CHEV_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  const CLOSE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  let idx = 0, timer = null, txTimer = null, paused = false;
  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function interp(t, v) {
    return String(t || "").replace(/\{(\w+)\}/g, (_m, k) => (v[k] !== undefined && v[k] !== null ? String(v[k]) : ""));
  }
  function getNewsCfg() {
    return cfg.news && cfg.news.enabled && Array.isArray(cfg.news.items) && cfg.news.items.length ? cfg.news : null;
  }
  function dismissed(nc) {
    try { return sessionStorage.getItem(nc.storageKey || "brightSmileDental_newsDismissed_v1") === "1"; } catch (_e) { return false; }
  }
  function getDict() {
    const lang = document.documentElement.lang || (cfg.i18n && cfg.i18n.defaultLanguage) || "en";
    return i18n[lang] || i18n.en || {};
  }
  function getVars(nc) {
    const sym = (cfg.clinic && cfg.clinic.currencySymbol) || "$";
    const w = (cfg.treatments || []).find((t) => t.id === "whitening");
    const raw = w && typeof w.priceFrom === "number" ? w.priceFrom : 150;
    const disc = typeof nc.whiteningDiscountPercent === "number" ? nc.whiteningDiscountPercent : 50;
    return {
      discount: disc,
      whiteningOld: `${sym}${raw}`,
      whiteningNew: `${sym}${Math.round(raw * (1 - disc / 100))}`,
      dentist: (cfg.dentist && cfg.dentist.name) || "Dr. Nitin",
    };
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function restartTimer() {
    stopTimer();
    const nc = getNewsCfg();
    const bar = document.getElementById("news-bar");
    if (!nc || !bar || bar.hidden || paused || nc.items.length < 2) return;
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(() => { idx = (idx + 1) % nc.items.length; render(true); }, nc.rotateMs || 5500);
  }
  function render(animate) {
    const nc = getNewsCfg();
    const bar = document.getElementById("news-bar");
    if (!bar || !nc || dismissed(nc)) { if (bar) bar.hidden = true; return; }
    const nd = getDict().news || {};
    const items = nc.items;
    idx = ((idx % items.length) + items.length) % items.length;
    const item = items[idx];
    const copy = (nd.items && nd.items[item.id]) || {};
    const vars = getVars(nc);
    const slideEl = document.getElementById("news-slide");
    const badgeEl = document.getElementById("news-badge");
    const textEl = document.getElementById("news-text");
    const ctaEl = document.getElementById("news-cta");
    const dotsEl = document.getElementById("news-dots");
    const prevBtn = document.getElementById("news-prev-btn");
    const nextBtn = document.getElementById("news-next-btn");
    const closeBtn = document.getElementById("news-close-btn");
    bar.hidden = false;
    if (nd.ariaLabel) bar.setAttribute("aria-label", nd.ariaLabel);
    if (prevBtn) { prevBtn.innerHTML = CHEV_L; if (nd.prevAria) prevBtn.setAttribute("aria-label", nd.prevAria); }
    if (nextBtn) { nextBtn.innerHTML = CHEV_R; if (nd.nextAria) nextBtn.setAttribute("aria-label", nd.nextAria); }
    if (closeBtn) { closeBtn.innerHTML = CLOSE_SVG; if (nd.closeAria) closeBtn.setAttribute("aria-label", nd.closeAria); }
    if (dotsEl && nd.dotsAria) dotsEl.setAttribute("aria-label", nd.dotsAria);
    const paint = () => {
      if (badgeEl) { badgeEl.className = `news-badge news-badge-${item.badgeTone || "info"}`; badgeEl.textContent = interp(copy.badge || "", vars); }
      if (textEl) textEl.textContent = interp(copy.text || "", vars);
      if (ctaEl) { const t = interp(copy.cta || "", vars); ctaEl.hidden = !t; ctaEl.textContent = t; }
    };
    if (txTimer) { clearTimeout(txTimer); txTimer = null; }
    const rm = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (animate && slideEl && !rm) {
      slideEl.classList.add("is-transitioning");
      txTimer = setTimeout(() => { paint(); slideEl.classList.remove("is-transitioning"); }, 160);
    } else {
      paint();
      if (slideEl) slideEl.classList.remove("is-transitioning");
    }
    if (dotsEl) {
      dotsEl.innerHTML = items.map((_it, i) => {
        const active = i === idx;
        const lbl = interp(nd.slideLabel || "Show announcement {num}", { num: i + 1 });
        return `<button type="button" class="news-dot ${active ? "is-active" : ""}" data-news-dot="${i}" aria-label="${esc(lbl)}"${active ? ' aria-current="true"' : ""}></button>`;
      }).join("");
      dotsEl.querySelectorAll("[data-news-dot]").forEach((dot) => {
        dot.addEventListener("click", () => {
          const n = Number(dot.getAttribute("data-news-dot"));
          if (!Number.isNaN(n) && n !== idx) { idx = n; render(true); restartTimer(); }
        });
      });
    }
  }
  function init() {
    const nc = getNewsCfg();
    const bar = document.getElementById("news-bar");
    if (!bar || !nc || dismissed(nc)) { if (bar) bar.hidden = true; return; }
    const prevBtn = document.getElementById("news-prev-btn");
    const nextBtn = document.getElementById("news-next-btn");
    const closeBtn = document.getElementById("news-close-btn");
    const ctaEl = document.getElementById("news-cta");
    if (prevBtn) prevBtn.addEventListener("click", () => { idx = (idx - 1 + nc.items.length) % nc.items.length; render(true); restartTimer(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { idx = (idx + 1) % nc.items.length; render(true); restartTimer(); });
    if (closeBtn) closeBtn.addEventListener("click", () => {
      stopTimer();
      bar.hidden = true;
      try { sessionStorage.setItem(nc.storageKey || "brightSmileDental_newsDismissed_v1", "1"); } catch (_e) {}
    });
    if (ctaEl) ctaEl.addEventListener("click", () => {
      const it = nc.items[idx];
      if (!it || !window.SmileAssistant) return;
      if (it.treatmentId) window.SmileAssistant.openBooking(it.treatmentId);
      else if (it.action === "book") window.SmileAssistant.openBooking();
      else if (it.action) window.SmileAssistant.openAction(it.action);
      else window.SmileAssistant.open();
    });
    bar.addEventListener("mouseenter", () => { paused = true; stopTimer(); });
    bar.addEventListener("mouseleave", () => { paused = false; restartTimer(); });
    bar.addEventListener("focusin", () => { paused = true; stopTimer(); });
    bar.addEventListener("focusout", (e) => { if (!bar.contains(e.relatedTarget)) { paused = false; restartTimer(); } });
    let startX = null;
    bar.addEventListener("touchstart", (e) => { startX = e.touches && e.touches[0] ? e.touches[0].clientX : null; }, { passive: true });
    bar.addEventListener("touchend", (e) => {
      if (startX === null || !e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) { idx = dx < 0 ? (idx + 1) % nc.items.length : (idx - 1 + nc.items.length) % nc.items.length; render(true); restartTimer(); }
    }, { passive: true });
    if (typeof MutationObserver === "function") {
      new MutationObserver(() => render(false)).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    render(false);
    restartTimer();
  }
  document.addEventListener("DOMContentLoaded", init);
})();
