/**
 * ============================================================================
 * BRIGHT SMILE DENTAL — PAGE HYDRATION, I18N SWITCHER & INTERACTIONS
 * ============================================================================
 * Reads clinic identity, address, phone, hours & USD prices from
 * `window.CLINIC_CONFIG` (`js/config.js`), and reads EN / RU / UZ translations
 * from `window.CLINIC_I18N` (`js/i18n.js`).
 */

(function () {
  const cfg = window.CLINIC_CONFIG;
  const i18n = window.CLINIC_I18N;
  const icons = window.ClinicIcons;

  const STORAGE_KEY = (cfg.i18n && cfg.i18n.storageKey) || "brightSmileDental_lang_v1";
  const SUPPORTED = (cfg.i18n && cfg.i18n.supportedLanguages) || ["en", "ru", "uz"];
  const DEFAULT_LANG = (cfg.i18n && cfg.i18n.defaultLanguage) || "en";

  let currentLang = DEFAULT_LANG;
  let revealObserver = null;
  let menuToggle, menuDrawer;

  function escapeHtml(str) {
    return String(str || "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));
  }

  function initials(name) {
    return String(name || "")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("");
  }

  function loadSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved) && i18n[saved]) return saved;
    } catch (_err) {
      // Ignore storage restrictions gracefully
    }
    return DEFAULT_LANG;
  }

  function saveLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_err) {
      // Ignore storage restrictions gracefully
    }
  }

  function getDict(lang = currentLang) {
    return i18n[lang] || i18n[DEFAULT_LANG];
  }

  function interpolate(template, vars = {}) {
    return String(template || "").replace(/\{(\w+)\}/g, (_match, key) =>
      vars[key] !== undefined && vars[key] !== null ? String(vars[key]) : ""
    );
  }

  function lookupKey(obj, dottedKey) {
    return String(dottedKey || "")
      .split(".")
      .reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function formatTreatmentPrice(treatment, dict = getDict()) {
    if (treatment.priceFrom === null || treatment.priceFrom === undefined) {
      return dict.priceFree;
    }
    return interpolate(dict.priceFrom, {
      symbol: cfg.clinic.currencySymbol || "$",
      amount: treatment.priceFrom,
    });
  }

  function formatDuration(treatment, dict = getDict()) {
    return interpolate(dict.durationLabel, { mins: treatment.durationMinutes || 30 });
  }

  function applyStaticTextAndLinks(dict) {
    document.documentElement.lang = dict.code;

    document.title = interpolate(dict.meta.title, {
      clinic: cfg.clinic.name,
      city: cfg.clinic.city,
    });

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        interpolate(dict.meta.description, {
          clinic: cfg.clinic.name,
          address: cfg.clinic.fullAddress,
        })
      );
    }

    // Clinic values (single source of truth from config.js)
    document.querySelectorAll("[data-clinic]").forEach((el) => {
      const key = el.getAttribute("data-clinic");
      if (cfg.clinic[key] !== undefined) {
        el.textContent = cfg.clinic[key];
      }
    });

    document.querySelectorAll("[data-clinic-href]").forEach((el) => {
      const key = el.getAttribute("data-clinic-href");
      if (cfg.clinic[key]) {
        el.setAttribute("href", cfg.clinic[key]);
      }
    });

    // Translated text labels
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = lookupKey(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    // Accessibility labels
    const setAria = (id, text) => {
      const el = document.getElementById(id);
      if (el && text) el.setAttribute("aria-label", text);
    };
    setAria("header-brand-link", interpolate(dict.a11y.homeAria, { clinic: cfg.clinic.name }));
    setAria("main-nav", dict.a11y.primaryNav);
    setAria("mobile-nav", dict.a11y.mobileNav);
    setAria("lang-switcher", dict.a11y.langSwitcher);
    setAria("header-phone-link", interpolate(dict.a11y.callClinic, { clinic: cfg.clinic.name }));
    setAria("hero-visual", interpolate(dict.a11y.heroVisual, { clinic: cfg.clinic.name }));
    setAria("hero-trust-points", dict.a11y.heroHighlights);
    setAria("quick-info-section", dict.a11y.quickInfo);
    setAria("faq-list", dict.a11y.faqRegion);

    if (menuToggle && menuDrawer) {
      menuToggle.setAttribute(
        "aria-label",
        menuDrawer.hidden ? dict.a11y.openMenu : dict.a11y.closeMenu
      );
    }

    // Active language button state
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang-btn") === dict.code;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    // Inline SVG icons
    document.querySelectorAll("[data-icon]").forEach((el) => {
      const name = el.getAttribute("data-icon");
      el.innerHTML = icons.get(name);
    });

    const headerLogo = document.getElementById("header-logo-mark");
    const footerLogo = document.getElementById("footer-logo-mark");
    if (headerLogo) headerLogo.innerHTML = icons.logoMark;
    if (footerLogo) footerLogo.innerHTML = icons.logoMark;

    // Privacy section formatted HTML bodies (static trusted strings from i18n.js)
    const pCol1 = document.getElementById("privacy-col1-body");
    const pCol2 = document.getElementById("privacy-col2-body");
    if (pCol1) pCol1.innerHTML = dict.privacy.col1Body;
    if (pCol2) pCol2.innerHTML = dict.privacy.col2Body;

    const privacyContact = document.getElementById("privacy-contact-link");
    if (privacyContact) {
      const pEmail = cfg.clinic.privacyContactEmail || cfg.clinic.email;
      privacyContact.textContent = pEmail;
      privacyContact.setAttribute("href", `mailto:${pEmail}`);
    }
    const privacyEntity = document.getElementById("privacy-entity-value");
    if (privacyEntity) {
      privacyEntity.textContent = cfg.clinic.isDemo && dict.privacy.col3EntitySuffix
        ? `${cfg.clinic.legalBusinessName} ${dict.privacy.col3EntitySuffix}`
        : cfg.clinic.legalBusinessName;
    }
    const privacyRetention = document.getElementById("privacy-retention-value");
    if (privacyRetention) {
      privacyRetention.textContent = dict.privacy.col3RetentionValue || cfg.clinic.dataRetentionPeriod;
    }

    // Footer disclaimer & copyright year
    const disclaimer = document.getElementById("footer-disclaimer");
    const yearEl = document.getElementById("footer-year");
    if (disclaimer) {
      disclaimer.textContent = interpolate(dict.footer.disclaimer, {
        clinic: cfg.clinic.name,
      });
    }
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function renderHero(dict) {
    const eyebrow = document.getElementById("hero-eyebrow");
    const headline = document.getElementById("hero-headline");
    const subheadline = document.getElementById("hero-subheadline");
    const primaryCta = document.getElementById("hero-primary-cta");
    const secondaryCta = document.getElementById("hero-secondary-cta");
    const trustList = document.getElementById("hero-trust-points");

    if (eyebrow) eyebrow.textContent = dict.hero.eyebrow;
    if (headline) headline.textContent = dict.hero.headline;
    if (subheadline) {
      subheadline.textContent = interpolate(dict.hero.subheadline, {
        clinic: cfg.clinic.name,
      });
    }
    if (primaryCta) primaryCta.textContent = dict.hero.primaryCta;
    if (secondaryCta) secondaryCta.textContent = dict.hero.secondaryCta;

    if (trustList) {
      trustList.innerHTML = dict.hero.trustPoints
        .map(
          (point) => `
          <li class="trust-item">
            <span class="trust-check">${icons.get("check")}</span>
            <span>${escapeHtml(point)}</span>
          </li>`
        )
        .join("");
    }
  }

  function renderTreatments(dict, instantVisible) {
    const grid = document.getElementById("treatments-grid");
    if (!grid) return;

    grid.innerHTML = cfg.treatments
      .map((t) => {
        const copy = dict.treatments.items[t.id] || {};
        const name = copy.name || t.name;
        const category = copy.category || "";
        const description = copy.description || "";
        const priceLabel = formatTreatmentPrice(t, dict);
        const durationLabel = formatDuration(t, dict);
        const isFree = t.priceFrom === null || t.priceFrom === undefined;
        const isUrgent = t.id === "emergency";

        return `
          <article class="treatment-card reveal ${instantVisible ? "is-visible" : ""} ${isUrgent ? "treatment-card-urgent" : ""}">
            <div class="treatment-top">
              <div class="treatment-icon">${icons.get(t.icon)}</div>
              <span class="treatment-price-pill ${isFree ? "treatment-price-free" : ""}">${escapeHtml(priceLabel)}</span>
            </div>
            <p class="treatment-meta">${escapeHtml(category)} · ${escapeHtml(durationLabel)}</p>
            <h3 class="treatment-name">${escapeHtml(name)}</h3>
            <p class="treatment-desc">${escapeHtml(description)}</p>
            <button type="button" class="treatment-book-btn" data-book-treatment="${escapeHtml(t.id)}">
              <span>${escapeHtml(dict.treatments.bookBtn)}</span>
              ${icons.get("arrowRight")}
            </button>
          </article>
        `;
      })
      .join("");

    // Bind treatment pre-select booking triggers
    grid.querySelectorAll("[data-book-treatment]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-book-treatment");
        window.SmileAssistant.openBooking(id);
      });
    });
  }

  function renderDentist(dict, instantVisible) {
    const card = document.getElementById("dentist-card");
    const heading = document.getElementById("dentist-heading");
    const nameEl = document.getElementById("dentist-name");
    const roleEl = document.getElementById("dentist-role");
    const descEl = document.getElementById("dentist-description");
    const initialsEl = document.getElementById("dentist-initials");
    const trustList = document.getElementById("dentist-trust-list");
    const langPills = document.getElementById("dentist-lang-pills");
    const ctaText = document.getElementById("dentist-cta-text");

    const dentistCfg = cfg.dentist || { name: "Dr. Nitin", initials: "DN", languagesSpoken: ["EN", "RU", "UZ"] };

    if (card && instantVisible) card.classList.add("is-visible");
    if (heading) heading.textContent = interpolate(dict.dentist.title, { name: dentistCfg.name });
    if (nameEl) nameEl.textContent = dentistCfg.name;
    if (roleEl) roleEl.textContent = dict.dentist.role;
    if (descEl) descEl.textContent = dict.dentist.description;
    if (initialsEl) initialsEl.textContent = dentistCfg.initials || initials(dentistCfg.name);
    if (ctaText) ctaText.textContent = interpolate(dict.dentist.cta, { name: dentistCfg.name });

    if (trustList) {
      trustList.innerHTML = dict.dentist.trustPoints
        .map(
          (point) => `
          <li class="dentist-trust-item">
            <span class="trust-check">${icons.get("check")}</span>
            <span>${escapeHtml(point)}</span>
          </li>`
        )
        .join("");
    }

    if (langPills) {
      langPills.innerHTML = (dentistCfg.languagesSpoken || ["EN", "RU", "UZ"])
        .map((code) => `<span class="dentist-lang-pill">${escapeHtml(code)}</span>`)
        .join("");
    }
  }

  function renderWhyUs(dict, instantVisible) {
    const grid = document.getElementById("why-grid");
    if (!grid) return;

    grid.innerHTML = dict.whyUs.items
      .map(
        (item) => `
        <article class="why-card reveal ${instantVisible ? "is-visible" : ""}">
          <div class="why-icon">${icons.get(item.icon)}</div>
          <h3 class="why-title">${escapeHtml(item.title)}</h3>
          <p class="why-desc">${escapeHtml(item.description)}</p>
        </article>`
      )
      .join("");
  }

  function renderSteps(dict, instantVisible) {
    const grid = document.getElementById("steps-grid");
    if (!grid) return;

    grid.innerHTML = dict.steps.items
      .map(
        (step) => `
        <div class="step-card reveal ${instantVisible ? "is-visible" : ""}">
          <div class="step-badge" aria-hidden="true">${escapeHtml(step.number)}</div>
          <h3 class="step-title">${escapeHtml(step.title)}</h3>
          <p class="step-desc">${escapeHtml(step.description)}</p>
        </div>`
      )
      .join("");
  }

  function renderReviews(dict, instantVisible) {
    const subtitle = document.getElementById("reviews-subtitle");
    const grid = document.getElementById("reviews-grid");

    if (subtitle) {
      subtitle.innerHTML = `${escapeHtml(dict.reviews.subtitlePrefix)} <span class="demo-inline-tag">${escapeHtml(dict.reviews.subtitleTag)}</span> ${escapeHtml(dict.reviews.subtitleSuffix)}`;
    }
    if (!grid) return;

    const starRow = (count) =>
      Array.from({ length: count })
        .map(() => icons.get("star"))
        .join("");

    grid.innerHTML = dict.reviews.items
      .map((rev) => {
        const treatmentName =
          (dict.treatments.items[rev.treatmentKey] && dict.treatments.items[rev.treatmentKey].name) ||
          rev.treatmentKey;
        const starAria = interpolate(dict.a11y.starRating, { rating: rev.rating });
        return `
        <article class="review-card reveal ${instantVisible ? "is-visible" : ""}">
          <div class="review-head">
            <div class="review-stars" aria-label="${escapeHtml(starAria)}">
              ${starRow(rev.rating)}
            </div>
            <span class="review-demo-chip">${escapeHtml(dict.reviews.demoChip)}</span>
          </div>
          <p class="review-quote">“${escapeHtml(rev.quote)}”</p>
          <div class="review-author">
            <div class="review-initials" aria-hidden="true">${escapeHtml(initials(rev.name))}</div>
            <div>
              <div class="review-name">${escapeHtml(rev.name)}</div>
              <div class="review-meta">${escapeHtml(treatmentName)} · ${escapeHtml(rev.location)}</div>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderFaqs(dict) {
    const list = document.getElementById("faq-list");
    if (!list) return;

    const checkUp = cfg.treatments.find((t) => t.id === "check-up") || cfg.treatments[0];
    const checkUpPrice = checkUp && checkUp.priceFrom !== null
      ? `${cfg.clinic.currencySymbol || "$"}${checkUp.priceFrom}`
      : "$20";

    list.innerHTML = dict.faq.items
      .map((faq, idx) => {
        const isOpen = idx === 0;
        const panelId = `${faq.id}-panel`;
        const triggerId = `${faq.id}-trigger`;
        const answer = interpolate(faq.answer, {
          checkUpPrice,
          phone: cfg.clinic.phoneDisplay,
          email: cfg.clinic.email,
          emergencyNumber: cfg.clinic.emergencyNumber || "103",
        });

        return `
          <div class="faq-item ${isOpen ? "is-open" : ""}">
            <button
              type="button"
              class="faq-trigger"
              id="${escapeHtml(triggerId)}"
              aria-expanded="${isOpen ? "true" : "false"}"
              aria-controls="${escapeHtml(panelId)}"
            >
              <span>${escapeHtml(faq.question)}</span>
              <span class="faq-chevron" aria-hidden="true">${icons.get("chevronDown")}</span>
            </button>
            <div
              class="faq-panel"
              id="${escapeHtml(panelId)}"
              role="region"
              aria-labelledby="${escapeHtml(triggerId)}"
            >
              <div class="faq-panel-inner">
                <p class="faq-answer">${escapeHtml(answer)}</p>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    list.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const willOpen = !item.classList.contains("is-open");

        list.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("is-open");
          const otherBtn = other.querySelector(".faq-trigger");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });

        if (willOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  function renderHoursAndMap(dict) {
    const quickHours = document.getElementById("quick-hours-text");
    const hoursBox = document.getElementById("contact-hours-box");
    const footerHours = document.getElementById("footer-hours-list");
    const mapContainer = document.getElementById("tashkent-map-container");
    const mapCaption = document.getElementById("map-caption-text");

    if (quickHours) {
      quickHours.innerHTML = `${escapeHtml(dict.hours.shortWeekdays)}<br />${escapeHtml(dict.hours.shortSatSun)}`;
    }

    if (hoursBox) {
      const rowsHtml = cfg.hours.rows
        .map((r) => {
          const localized = (dict.hours.rows && dict.hours.rows[r.id]) || r;
          return `
          <div class="hours-row">
            <span class="hours-day">${escapeHtml(localized.days)}</span>
            <span class="${r.open ? "hours-time" : "hours-closed"}">${escapeHtml(localized.time)}</span>
          </div>`;
        })
        .join("");
      hoursBox.innerHTML = `<div class="hours-box-title">${escapeHtml(dict.hours.title)}</div>${rowsHtml}`;
    }

    if (footerHours) {
      footerHours.innerHTML = dict.hours.footerHours
        .map((r) => `<li><strong>${escapeHtml(r.days)}:</strong> ${escapeHtml(r.time)}</li>`)
        .join("");
    }

    if (mapContainer) {
      mapContainer.innerHTML = icons.tashkentMapSvg(cfg.clinic, dict.map);
    }

    if (mapCaption) {
      mapCaption.textContent = interpolate(dict.contact.mapCaption, {
        address: cfg.clinic.fullAddress,
      });
    }
  }

  function setupRevealAnimations() {
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        revealObserver.observe(el);
      }
    });
  }

  function applyLanguage(lang, options = {}) {
    const safeLang = SUPPORTED.includes(lang) && i18n[lang] ? lang : DEFAULT_LANG;
    const isInitial = Boolean(options.initial);
    currentLang = safeLang;
    const dict = getDict(safeLang);

    applyStaticTextAndLinks(dict);
    renderHero(dict);
    renderTreatments(dict, !isInitial);
    renderDentist(dict, !isInitial);
    renderWhyUs(dict, !isInitial);
    renderSteps(dict, !isInitial);
    renderReviews(dict, !isInitial);
    renderFaqs(dict);
    renderHoursAndMap(dict);

    if (isInitial) {
      setupRevealAnimations();
    } else if (window.SmileAssistant && typeof window.SmileAssistant.setLanguage === "function") {
      window.SmileAssistant.setLanguage(safeLang);
    }
  }

  function closeMobileMenu() {
    if (!menuToggle || !menuDrawer) return;
    menuDrawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", getDict().a11y.openMenu);
  }

  function setupLanguageSwitcher() {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang-btn");
        if (!SUPPORTED.includes(nextLang) || nextLang === currentLang) return;
        saveLanguage(nextLang);
        applyLanguage(nextLang, { initial: false });
      });
    });
  }

  function bindGlobalTriggers() {
    document.querySelectorAll("[data-open-booking]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeMobileMenu();
        window.SmileAssistant.openBooking();
      });
    });

    const emergencyBtn = document.getElementById("quick-emergency-btn");
    if (emergencyBtn) {
      emergencyBtn.addEventListener("click", () => {
        window.SmileAssistant.openAction("emergency");
      });
    }

    const faqChatBtn = document.getElementById("faq-open-chat-btn");
    if (faqChatBtn) {
      faqChatBtn.addEventListener("click", () => {
        window.SmileAssistant.open();
      });
    }
  }

  function setupHeaderAndMobileMenu() {
    const header = document.getElementById("site-header");
    menuToggle = document.getElementById("mobile-menu-toggle");
    menuDrawer = document.getElementById("mobile-nav-drawer");

    const onScroll = () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (menuToggle && menuDrawer) {
      menuToggle.addEventListener("click", () => {
        const willOpen = menuDrawer.hidden;
        menuDrawer.hidden = !willOpen;
        menuToggle.setAttribute("aria-expanded", String(willOpen));
        menuToggle.setAttribute(
          "aria-label",
          willOpen ? getDict().a11y.closeMenu : getDict().a11y.openMenu
        );
      });

      menuDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 1060) closeMobileMenu();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    currentLang = loadSavedLanguage();
    setupHeaderAndMobileMenu();
    setupLanguageSwitcher();
    bindGlobalTriggers();
    applyLanguage(currentLang, { initial: true });
    window.SmileAssistant.init(currentLang);
  });
})();
