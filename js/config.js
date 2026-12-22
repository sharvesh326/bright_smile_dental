/**
 * ============================================================================
 * BRIGHT SMILE DENTAL — CENTRAL CLINIC CONFIGURATION
 * ============================================================================
 * Edit ONLY this file to customise clinic identity, address, phone, email,
 * opening hours, dentist details, treatments, and USD prices.
 * All three languages (EN / RU / UZ) automatically read these values so you
 * never need to update prices, phone numbers, or addresses in multiple places.
 *
 * Translations live in `js/i18n.js`.
 *
 * Works in both:
 *  - Browser (sets `window.CLINIC_CONFIG`)
 *  - Node.js / Vercel Functions (exports via `module.exports`)
 *
 * IMPORTANT: Never put API keys, passwords, or secrets in this file!
 * Put secrets in Vercel Environment Variables instead (see `.env.example`).
 */

const CLINIC_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. Core Clinic Identity & Contact Details (Tashkent Demo)
  // --------------------------------------------------------------------------
  clinic: {
    name: "Bright Smile Dental",
    shortName: "Bright Smile",
    city: "Tashkent",
    country: "Uzbekistan",
    neighborhood: "Amir Temur Avenue",
    timezone: "Asia/Tashkent", // Used by backend for date validation & email timestamps
    addressLine1: "24 Amir Temur Avenue",
    addressLine2: "Tashkent, Uzbekistan",
    fullAddress: "24 Amir Temur Avenue, Tashkent, Uzbekistan",
    phoneDisplay: "+998 71 200 00 00",
    phoneHref: "tel:+998712000000",
    phoneExample: "+998 90 123 45 67",
    email: "hello@brightsmiledental.example",
    emailHref: "mailto:hello@brightsmiledental.example",
    emergencyNumber: "103",
    bookingRefPrefix: "BSD",
    isDemo: true,
    currencySymbol: "$",
    currencyCode: "USD",

    // TODO (Real Clinic Launch): Replace these placeholders with real legal details:
    //  - Registered company/entity name & address
    //  - Data Protection Officer / privacy contact email
    //  - Exact data retention period & applicable local data protection authority
    legalBusinessName: "Bright Smile Dental LLC",
    privacyContactEmail: "privacy@brightsmiledental.example",
    dataRetentionPeriod: "90",
    dataControllerSummary:
      "TODO: Insert registered company address, privacy contact, and applicable data-protection details.",
  },

  // --------------------------------------------------------------------------
  // 2. Language Settings
  // --------------------------------------------------------------------------
  i18n: {
    defaultLanguage: "en",
    supportedLanguages: ["en", "ru", "uz"],
    storageKey: "brightSmileDental_lang_v1",
  },

  // --------------------------------------------------------------------------
  // 3. Lead Dentist Profile (Dr. Nitin) — translated copy lives in js/i18n.js
  // --------------------------------------------------------------------------
  dentist: {
    name: "Dr. Nitin",
    initials: "DN",
    languagesSpoken: ["EN", "RU", "UZ"],
  },

  // --------------------------------------------------------------------------
  // 4. Booking API Settings (shared between frontend & /api/bookings)
  // --------------------------------------------------------------------------
  bookingApi: {
    endpoint: "/api/bookings",
    maxDaysAhead: 90,
    allowedSource: "website-chatbot",
    consentText:
      "I agree that the clinic may contact me about this appointment request and may process my name and phone number for booking purposes.",
  },

  // --------------------------------------------------------------------------
  // 5. Opening Hours & Allowed Booking Times
  // --------------------------------------------------------------------------
  hours: {
    summary: "Mon–Fri 8:00 AM–8:00 PM · Sat 9:00 AM–5:00 PM · Sun closed",
    rows: [
      { id: "weekdays", days: "Monday – Friday", time: "8:00 AM – 8:00 PM", open: true },
      { id: "saturday", days: "Saturday", time: "9:00 AM – 5:00 PM", open: true },
      { id: "sunday", days: "Sunday", time: "Closed", open: false },
    ],
    // Allowed canonical booking slots — validated strictly on BOTH frontend and backend.
    // Frontend displays localised 24-hour labels in RU/UZ while sending these canonical values.
    weekdaySlots: ["9:00 AM", "11:30 AM", "2:00 PM", "4:30 PM", "6:00 PM"],
    saturdaySlots: ["9:00 AM", "11:30 AM", "2:00 PM", "4:00 PM"],
    slotLabels24h: {
      "9:00 AM": "09:00",
      "11:30 AM": "11:30",
      "2:00 PM": "14:00",
      "4:00 PM": "16:00",
      "4:30 PM": "16:30",
      "6:00 PM": "18:00",
    },
    closedDaysOfWeek: [0], // 0 = Sunday
    saturdayDayOfWeek: 6,
  },

  // --------------------------------------------------------------------------
  // 6. Treatments & USD Prices (single source of truth for site, chatbot & API)
  //    Set `priceFrom: null` for complimentary consultations (displayed as Free).
  // --------------------------------------------------------------------------
  treatments: [
    {
      id: "check-up",
      name: "Dental check-up",
      priceFrom: 20,
      priceLabel: "from $20",
      shortPrice: "$20",
      durationMinutes: 30,
      icon: "checkup",
    },
    {
      id: "hygiene",
      name: "Hygiene cleaning",
      priceFrom: 30,
      priceLabel: "from $30",
      shortPrice: "$30",
      durationMinutes: 35,
      icon: "hygiene",
    },
    {
      id: "whitening",
      name: "Teeth whitening",
      priceFrom: 150,
      priceLabel: "from $150",
      shortPrice: "$150",
      durationMinutes: 60,
      icon: "whitening",
    },
    {
      id: "invisalign",
      name: "Invisalign consultation",
      priceFrom: null,
      priceLabel: "Free",
      shortPrice: "Free",
      durationMinutes: 30,
      icon: "invisalign",
    },
    {
      id: "implants",
      name: "Implants consultation",
      priceFrom: 40,
      priceLabel: "from $40",
      shortPrice: "$40",
      durationMinutes: 45,
      icon: "implant",
    },
    {
      id: "emergency",
      name: "Emergency appointment",
      priceFrom: 35,
      priceLabel: "from $35",
      shortPrice: "$35",
      durationMinutes: 40,
      icon: "emergency",
    },
  ],

  // --------------------------------------------------------------------------
  // 7. Chatbot Timing Settings
  // --------------------------------------------------------------------------
  chatbot: {
    name: "Smile Assistant",
    promptDelayMs: 4200,
    typingDelayMs: 420,
  },

  // --------------------------------------------------------------------------
  // 8. Top Headline News & Seasonal Offers Bar
  //    Add, remove, or reorder items here. Translated text lives in
  //    `js/i18n/en-site.js`, `js/i18n/ru-site-1.js`, and `js/i18n/uz-site.js`.
  //    Set `enabled: false` to hide the bar completely.
  //    Set `treatmentId` to open Smile Assistant with that treatment selected,
  //    or `action: "book"` to start the general booking flow.
  // --------------------------------------------------------------------------
  news: {
    enabled: true,
    rotateMs: 5500,
    storageKey: "brightSmileDental_newsDismissed_v1",
    whiteningDiscountPercent: 50, // Automatically computes promo price from treatments list
    items: [
      { id: "new-year-whitening", badgeTone: "promo", treatmentId: "whitening" },
      { id: "free-invisalign-scan", badgeTone: "info", treatmentId: "invisalign" },
      { id: "evening-saturday-hours", badgeTone: "hours", action: "book" },
    ],
  },
};

if (typeof window !== "undefined") {
  window.CLINIC_CONFIG = CLINIC_CONFIG;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = CLINIC_CONFIG;
}
