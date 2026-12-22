/**
 * Clean inline SVG icons, brand mark & stylised Tashkent map graphic.
 * Zero external image dependencies — works offline and loads instantaneously.
 */

window.ClinicIcons = {
  logoMark: `
    <svg class="brand-svg" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="url(#bsdLogoGrad)"/>
      <path d="M13.5 14.5C13.5 11.46 15.86 9.5 18.25 9.5C19.12 9.5 19.68 9.86 20 10.1C20.32 9.86 20.88 9.5 21.75 9.5C24.14 9.5 26.5 11.46 26.5 14.5C26.5 18.4 24.9 22.8 23.65 26.7C23.33 27.7 22.4 28.25 21.55 27.85C20.9 27.54 20.48 26.35 20.22 24.4C20.17 24.02 19.83 24.02 19.78 24.4C19.52 26.35 19.1 27.54 18.45 27.85C17.6 28.25 16.67 27.7 16.35 26.7C15.1 22.8 13.5 18.4 13.5 14.5Z" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M14.2 30.8C16.05 32.3 18 33 20 33C22 33 23.95 32.3 25.8 30.8" stroke="#A7F0E3" stroke-width="2" stroke-linecap="round"/>
      <defs>
        <linearGradient id="bsdLogoGrad" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop stop-color="#135A6B"/>
          <stop offset="1" stop-color="#0B333D"/>
        </linearGradient>
      </defs>
    </svg>
  `,

  get(name) {
    const icons = {
      checkup: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 6.5C7 4.5 8.5 3 10.2 3c.7 0 1.3.3 1.8.7.5-.4 1.1-.7 1.8-.7C15.5 3 17 4.5 17 6.5c0 3.2-1.2 6.8-2.2 10.2-.4 1.3-1.4 1.7-2.1 1.1-.5-.4-.6-1.4-.7-2.6-.1 1.2-.2 2.2-.7 2.6-.7.6-1.7.2-2.1-1.1C8.2 13.3 7 9.7 7 6.5Z"/><path d="M12 8.5v3M10.5 10h3"/></svg>`,
      hygiene: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/><path d="M5.5 14l.6 1.6L7.7 16.2l-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z"/></svg>`,
      whitening: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>`,
      invisalign: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13c0-3.5 3.6-6 8-6s8 2.5 8 6c0 2.5-1.5 4-3 4-1.2 0-1.8-.6-2.5-.6h-5c-.7 0-1.3.6-2.5.6-1.5 0-3-1.5-3-4Z"/><path d="M8.5 11.2v3.2M12 10.6v3.6M15.5 11.2v3.2"/></svg>`,
      implant: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 6.5C7.5 4.6 9 3 10.8 3c.5 0 .9.2 1.2.5.3-.3.7-.5 1.2-.5 1.8 0 3.3 1.6 3.3 3.5 0 2.4-1.3 4.5-2.6 4.5h-3.8C8.8 11 7.5 8.9 7.5 6.5Z"/><path d="M9.5 14h5M9.5 17h5M10.5 20h3M12 11v9.5"/></svg>`,
      emergency: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7.5-4.3 7.5-10.2V6.3L12 3 4.5 6.3v4.5C4.5 16.7 12 21 12 21Z"/><path d="M12 8.5v5.5M9.25 11.25h5.5"/></svg>`,
      clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>`,
      mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/></svg>`,
      phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16.8v2.6a1.8 1.8 0 0 1-2 1.8 17.6 17.6 0 0 1-7.7-2.7 17.3 17.3 0 0 1-5.3-5.3A17.6 17.6 0 0 1 3.3 5.5a1.8 1.8 0 0 1 1.8-2h2.6a1.8 1.8 0 0 1 1.8 1.5c.1.9.3 1.7.6 2.5a1.8 1.8 0 0 1-.4 1.9l-1.1 1.1a14.4 14.4 0 0 0 5.3 5.3l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.3 1.6.5 2.5.6a1.8 1.8 0 0 1 1.6 1.9Z"/></svg>`,
      mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.8 6.8l8.2 6.2 8.2-6.2"/></svg>`,
      shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7.5-4 7.5-10V6L12 3 4.5 6v5c0 6 7.5 10 7.5 10Z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/></svg>`,
      heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-8-4.8-8-10.8a4.7 4.7 0 0 1 8-3.3 4.7 4.7 0 0 1 8 3.3c0 6-8 10.8-8 10.8Z"/></svg>`,
      scan: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M4 12h16"/></svg>`,
      sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="M18.5 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z"/></svg>`,
      chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>`,
      check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
      arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
      chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
      star: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.8 2.8 5.7 6.3.9-4.5 4.4 1.1 6.2L12 17l-5.7 3 1.1-6.2-4.5-4.4 6.3-.9L12 2.8Z"/></svg>`,
      restart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
      close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
      send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></svg>`,
      calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M16 2.5v4M8 2.5v4M3 9.5h18"/></svg>`,
      train: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14M9 17l-2 4M15 17l2 4"/><circle cx="9" cy="13.5" r="0.8" fill="currentColor"/><circle cx="15" cy="13.5" r="0.8" fill="currentColor"/></svg>`,
      menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
    };
    return icons[name] || icons.sparkles;
  },

  /**
   * Custom editorial SVG map visual for 24 Amir Temur Avenue, Tashkent, Uzbekistan
   */
  tashkentMapSvg(clinic, labels = {}) {
    const esc = (s) =>
      String(s || "").replace(/[&<>"']/g, (c) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c]));
    const safeName = esc(clinic && clinic.name ? clinic.name : "Bright Smile Dental");
    const safeAddr = esc(
      clinic && clinic.addressLine1 && clinic.addressLine2
        ? `${clinic.addressLine1}, ${clinic.city || "Tashkent"}`
        : "24 Amir Temur Avenue, Tashkent"
    );
    const fullAddr = (clinic && clinic.fullAddress) || "24 Amir Temur Avenue, Tashkent, Uzbekistan";
    const ariaText = esc(
      (labels.ariaLabel || "Stylised map showing {clinic} at {address}")
        .replace("{clinic}", clinic && clinic.name ? clinic.name : "Bright Smile Dental")
        .replace("{address}", fullAddr)
    );
    const mainRoad = esc(labels.mainRoad || "AMIR TEMUR AVE");
    const crossRoad = esc(labels.crossRoad || "NAVOI / SHAHRISABZ ST");
    const sideRoad = esc(labels.sideRoad || "ISTIKBOL ST");
    const parkLabel = esc(labels.parkLabel || "Amir Temur Square");
    const metroLabel = esc(labels.metroLabel || "Amir Temur Metro");

    return `
      <svg class="clinic-map-svg" viewBox="0 0 560 400" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${ariaText}">
        <!-- Base map canvas -->
        <rect width="560" height="400" fill="#F2F6F5"/>

        <!-- City blocks -->
        <g fill="#E5ECEA">
          <rect x="26" y="24" width="114" height="82" rx="10"/>
          <rect x="166" y="24" width="84" height="72" rx="10"/>
          <rect x="316" y="22" width="116" height="84" rx="10"/>
          <rect x="454" y="24" width="84" height="90" rx="10"/>
          <rect x="28" y="138" width="108" height="84" rx="10"/>
          <rect x="322" y="136" width="106" height="76" rx="10"/>
          <rect x="452" y="140" width="88" height="80" rx="10"/>
          <rect x="28" y="256" width="112" height="114" rx="10"/>
          <rect x="322" y="274" width="116" height="96" rx="10"/>
          <rect x="456" y="256" width="82" height="114" rx="10"/>
        </g>

        <!-- Amir Temur Square & tree-lined gardens -->
        <circle cx="280" cy="240" r="56" fill="#D2ECE3"/>
        <circle cx="280" cy="240" r="36" fill="#BCE3D6"/>
        <circle cx="280" cy="240" r="14" fill="#E8F5F0" stroke="#1D7A74" stroke-width="2"/>
        <path d="M402 0H560V64C510 62 468 44 438 22C424 11 412 4 402 0Z" fill="#D4ECE4"/>
        <circle cx="54" cy="348" r="16" fill="#C4E5DA"/>
        <circle cx="84" cy="370" r="12" fill="#B6DDCF"/>

        <!-- Decorative water/fountain channel -->
        <path d="M-10 318C74 300 132 326 202 316" stroke="#BFE1E7" stroke-width="14" stroke-linecap="round"/>

        <!-- Grid roads -->
        <g stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" stroke-linejoin="round">
          <path d="M0 120L560 120"/>
          <path d="M0 240L224 240"/>
          <path d="M336 240L560 240"/>
          <path d="M150 0L150 400"/>
          <path d="M440 0L440 400"/>
        </g>

        <!-- Main avenue: Amir Temur Avenue & roundabout -->
        <g stroke="#FFFFFF" stroke-width="24" stroke-linecap="round" stroke-linejoin="round">
          <path d="M280 -12L280 184"/>
          <path d="M280 296L280 412"/>
        </g>
        <circle cx="280" cy="240" r="64" stroke="#FFFFFF" stroke-width="16"/>

        <!-- Dashed avenue centerlines -->
        <g stroke="#D3E1DF" stroke-width="1.5" stroke-dasharray="6 8">
          <path d="M280 -12L280 180"/>
          <path d="M280 300L280 412"/>
          <path d="M0 120L560 120"/>
          <path d="M0 240L218 240"/>
          <path d="M342 240L560 240"/>
        </g>

        <!-- Street & landmark labels -->
        <text x="296" y="388" fill="#4D666A" font-family="system-ui, sans-serif" font-size="9.4" font-weight="700" letter-spacing="0.05em" transform="rotate(-90 296 388)">${mainRoad}</text>
        <text x="28" y="114" fill="#5E7377" font-family="system-ui, sans-serif" font-size="9.6" font-weight="600" letter-spacing="0.04em">${crossRoad}</text>
        <text x="348" y="233" fill="#5E7377" font-family="system-ui, sans-serif" font-size="9.6" font-weight="600" letter-spacing="0.04em">${sideRoad}</text>
        <rect x="218" y="255" width="124" height="19" rx="9.5" fill="#F2F6F5" fill-opacity="0.92" stroke="#D2ECE3" stroke-width="1"/>
        <text x="280" y="268" text-anchor="middle" fill="#3B6E60" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700">${parkLabel}</text>

        <!-- Metro station badge -->
        <g transform="translate(186 240)">
          <circle r="11" fill="#FFFFFF" stroke="#0F4C5C" stroke-width="2.5"/>
          <path d="M-5 4V-4L0 1L5 -4V4" stroke="#1D7A74" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="-56" y="16" width="112" height="20" rx="10" fill="#FFFFFF" stroke="#D5E4E1" stroke-width="1"/>
          <text x="0" y="29.5" text-anchor="middle" fill="#0F3540" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700">${metroLabel}</text>
        </g>

        <!-- Dashed walking path from metro to clinic -->
        <path d="M196 232L272 158" stroke="#0F4C5C" stroke-width="2.4" stroke-dasharray="4 4" stroke-linecap="round"/>

        <!-- Pulsing clinic pin at 24 Amir Temur Avenue -->
        <g transform="translate(280 148)">
          <circle r="28" fill="#2A9D8F" opacity="0.16" class="map-pin-pulse"/>
          <circle r="17" fill="#2A9D8F" opacity="0.24"/>
          <path d="M0 -28C-10 -28 -18 -20 -18 -10C-18 3.5 0 18 0 18C0 18 18 3.5 18 -10C18 -20 10 -28 0 -28Z" fill="#0F4C5C" stroke="#FFFFFF" stroke-width="2.5"/>
          <circle cx="0" cy="-10" r="6" fill="#A7F0E3"/>
        </g>

        <!-- Clinic callout card -->
        <g transform="translate(154 52)">
          <rect width="252" height="48" rx="12" fill="#FFFFFF" stroke="#D5E4E1" stroke-width="1.5" filter="url(#mapCardShadow)"/>
          <circle cx="20" cy="24" r="5" fill="#2A9D8F"/>
          <text x="34" y="21" fill="#0B2E36" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">${safeName}</text>
          <text x="34" y="36" fill="#526B70" font-family="system-ui, sans-serif" font-size="9.6">${safeAddr}</text>
        </g>

        <defs>
          <filter id="mapCardShadow" x="148" y="46" width="264" height="68" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0B2E36" flood-opacity="0.12"/>
          </filter>
        </defs>
      </svg>
    `;
  },
};
