/**
 * ============================================================================
 * BRIGHT SMILE DENTAL — TRANSLATION DICTIONARIES (EN / RU / UZ)
 * ============================================================================
 * Supports:
 *  - en: English (default)
 *  - ru: Russian (Cyrillic)
 *  - uz: Uzbek (Latin script)
 *
 * Clinic identity, phone, address, hours, and USD prices are read dynamically
 * from `window.CLINIC_CONFIG` (`js/config.js`) so you only update data once.
 */

window.CLINIC_I18N = {
  en: {
    code: "en",
    label: "EN",
    locale: "en-GB",
    languageName: "English",
    meta: {
      title: "{clinic} — Modern Dentistry in {city} (Demo)",
      description:
        "{clinic} is a fictional dental clinic demo in {address} featuring transparent USD prices, Dr. Nitin, and Smile Assistant — an inbuilt EN/RU/UZ booking chatbot.",
    },
    a11y: {
      skipToMain: "Skip to main content",
      homeAria: "{clinic} home",
      primaryNav: "Primary navigation",
      mobileNav: "Mobile navigation",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      callClinic: "Call {clinic}",
      langSwitcher: "Language switcher",
      heroVisual: "Illustration of {clinic} studio and booking assistant",
      heroHighlights: "Clinic highlights",
      quickInfo: "Quick clinic information",
      faqRegion: "Frequently asked questions",
      starRating: "{rating} out of 5 stars",
    },
    nav: {
      treatments: "Treatments",
      dentist: "Dr. Nitin",
      whyUs: "Why us",
      reviews: "Reviews",
      faq: "FAQ",
      contact: "Contact",
      bookBtn: "Book appointment",
    },
    brandSub: "Tashkent · Demo",
    demoBadge: "Demo website",
    priceFrom: "from {symbol}{amount}",
    priceFree: "Free",
    durationLabel: "{mins} mins",
    hours: {
      title: "Opening hours",
      summary: "Mon–Fri 8 AM–8 PM · Sat 9 AM–5 PM · Sun closed",
      shortWeekdays: "Mon–Fri: 8 AM–8 PM",
      shortSatSun: "Sat: 9 AM–5 PM · Sun: Closed",
      rows: {
        weekdays: { days: "Monday – Friday", time: "8 AM – 8 PM" },
        saturday: { days: "Saturday", time: "9 AM – 5 PM" },
        sunday: { days: "Sunday", time: "Closed" },
      },
      footerHours: [
        { days: "Mon–Fri", time: "8 AM–8 PM" },
        { days: "Sat", time: "9 AM–5 PM" },
        { days: "Sun", time: "Closed" },
      ],
    },
    hero: {
      eyebrow: "Tashkent, Uzbekistan · Demo Clinic",
      headline: "Thoughtful dental care designed around a calmer visit.",
      subheadline:
        "From routine check-ups to Invisalign and urgent care, {clinic} combines gentle modern dentistry, clear USD fees, and instant booking in English, Russian, and Uzbek.",
      primaryCta: "Book with our AI assistant",
      secondaryCta: "View treatments",
      trustPoints: [
        "Same-week appointments",
        "Transparent USD prices",
        "English, Russian & Uzbek",
      ],
      floatHoursLabel: "Evening & Saturday",
      floatHoursValue: "Open until 8 PM",
      floatChatName: "Smile Assistant · Instant",
      floatChatMsg: "“Book a check-up or ask prices in 60s →”",
    },
    quickInfo: {
      hoursTitle: "Opening hours",
      locationTitle: "Location",
      phoneTitle: "Call reception",
      phoneSub: "Friendly team on hand",
      emergencyTitle: "Urgent dental care",
      emergencySub: "Same-day guidance for pain",
      emergencyLink: "Get emergency advice →",
    },
    treatments: {
      kicker: "Treatments & Fees",
      title: "Clear USD pricing for everyday & specialist care",
      subtitle:
        "Every visit begins with an honest conversation and an itemised estimate before treatment starts. Select any treatment below to pre-fill your booking.",
      bookBtn: "Book this treatment",
      items: {
        "check-up": {
          name: "Dental check-up",
          category: "Preventive",
          description:
            "A comprehensive examination of your teeth, gums, and bite with digital diagnostics and a clear, unhurried care plan.",
        },
        hygiene: {
          name: "Hygiene cleaning",
          category: "Preventive",
          description:
            "Gentle scaling, stain removal, and polishing to remove plaque, refresh your breath, and support long-term gum health.",
        },
        whitening: {
          name: "Teeth whitening",
          category: "Cosmetic",
          description:
            "Dentist-supervised brightening tailored for even, natural-looking results with minimal sensitivity.",
        },
        invisalign: {
          name: "Invisalign consultation",
          category: "Orthodontics",
          description:
            "A complimentary 3D digital scan and preview showing how discreet clear aligners could straighten your smile.",
        },
        implants: {
          name: "Implants consultation",
          category: "Restorative",
          description:
            "A detailed clinical assessment to discuss natural-looking, fixed replacement options for single or multiple missing teeth.",
        },
        emergency: {
          name: "Emergency appointment",
          category: "Urgent Care",
          description:
            "Prompt same-day assessment to relieve sudden toothache, swelling, chipped teeth, or lost fillings with gentle care.",
        },
      },
    },
    dentist: {
      kicker: "Meet your dentist",
      title: "Calm, clear care led by {name}",
      subtitle:
        "A welcoming doctor who takes time to listen, explain every option, and make every visit comfortable.",
      demoTag: "Demo profile",
      role: "Lead Dentist",
      description:
        "Dr. Nitin focuses on gentle, pain-free dentistry and clear treatment plans. He explains every option and price before treatment begins, so patients always know what to expect.",
      trustPoints: [
        "Gentle, pain-free approach",
        "Clear prices before treatment",
        "English, Russian and Uzbek spoken",
      ],
      cta: "Book with {name}",
      languagesLabel: "Consultation languages",
    },
    whyUs: {
      kicker: "Why Choose Us",
      title: "A calm standard of modern dentistry in Tashkent",
      subtitle:
        "Designed to feel unhurried, reassuring, and effortlessly convenient from your very first message to your visit.",
      items: [
        {
          icon: "clock",
          title: "Evening & Saturday hours",
          description:
            "Open until 8 PM on weekdays and 5 PM on Saturdays so appointments fit naturally around work and family life.",
        },
        {
          icon: "shield",
          title: "Upfront, transparent fees",
          description:
            "You receive a clear USD estimate before any treatment begins — no surprise charges, hidden extras, or rushed decisions.",
        },
        {
          icon: "heart",
          title: "Gentle, anxiety-friendly care",
          description:
            "Unhurried appointments, modern comfort techniques, and a caring team experienced with nervous patients.",
        },
        {
          icon: "scan",
          title: "Digital 3D diagnostics",
          description:
            "Low-radiation imaging and digital scanning replace messy impressions and help you clearly see your treatment options.",
        },
        {
          icon: "sparkles",
          title: "Preventive-first approach",
          description:
            "We focus on protecting natural enamel early, offering practical care advice that keeps future visits simple.",
        },
        {
          icon: "chat",
          title: "Instant EN / RU / UZ assistant",
          description:
            "Check prices, opening hours, or request an appointment anytime through Smile Assistant in your preferred language.",
        },
      ],
    },
    steps: {
      kicker: "Effortless Booking",
      title: "Book your visit in three simple steps",
      subtitle:
        "No long forms or waiting on hold. Smile Assistant guides patients straight to an appointment request in under a minute.",
      cta: "Try Smile Assistant now",
      note: "Demo flow · Takes about 45 seconds",
      items: [
        {
          number: "01",
          title: "Chat with our assistant",
          description:
            "Pick a treatment or ask a question in English, Russian, or Uzbek — no waiting on hold or long forms.",
        },
        {
          number: "02",
          title: "Choose a time",
          description:
            "Select a day and appointment slot that suits your schedule, including evenings and Saturdays.",
        },
        {
          number: "03",
          title: "Clinic confirms your visit",
          description:
            "Receive a reference number while our reception team reviews the request and confirms by phone.",
        },
      ],
    },
    reviews: {
      kicker: "Patient Stories",
      title: "Kind words from our patients",
      subtitlePrefix: "The reviews below are",
      subtitleTag: "fictional demo reviews",
      subtitleSuffix: "included to illustrate how patient feedback appears for prospective clients.",
      demoChip: "Demo review",
      items: [
        {
          name: "Madina K.",
          treatmentKey: "hygiene",
          location: "Yunusabad, Tashkent",
          rating: 5,
          quote:
            "I used to feel nervous about dental visits, but Dr. Nitin explained everything calmly before starting. Booking an evening slot took less than a minute.",
        },
        {
          name: "Alexey V.",
          treatmentKey: "invisalign",
          location: "Mirabad, Tashkent",
          rating: 5,
          quote:
            "Clear pricing, spotless rooms, and no pressure. Switching the site and assistant to Russian made choosing a consultation effortless.",
        },
        {
          name: "Sarah J.",
          treatmentKey: "emergency",
          location: "Yakkasaray, Tashkent",
          rating: 5,
          quote:
            "When I chipped a tooth before travelling, reception arranged a same-day visit right near Amir Temur Avenue. Gentle care and transparent follow-up.",
        },
      ],
    },
    faq: {
      kicker: "Common Questions",
      title: "Helpful answers before you visit",
      subtitle:
        "Still wondering about a treatment, timing, or fee? Ask Smile Assistant directly or call our reception team.",
      cardTitle: "Prefer to ask in chat?",
      cardText: "Smile Assistant answers prices, hours, location, and emergency questions 24/7 in EN, RU, and UZ.",
      cardBtn: "Ask Smile Assistant",
      items: [
        {
          id: "faq-booking",
          question: "How do I book an appointment?",
          answer:
            "Click any 'Book appointment' button on this page to open Smile Assistant. Choose your treatment, date, time, name, and phone number, tick consent, and send your request. Reception will contact you to confirm.",
        },
        {
          id: "faq-prices",
          question: "Are your prices clear before treatment starts?",
          answer:
            "Yes. Guide prices are listed openly in USD — starting from {checkUpPrice} for a dental check-up and free for Invisalign consultations. Dr. Nitin always explains options and fees before starting treatment.",
        },
        {
          id: "faq-languages",
          question: "Which languages are spoken at the clinic?",
          answer:
            "Consultations and our website booking assistant are available in English, Russian, and Uzbek. Use the EN | RU | UZ switcher in the header at any time.",
        },
        {
          id: "faq-cancellations",
          question: "What is your cancellation or rescheduling policy?",
          answer:
            "Please give at least 24 hours' notice if you need to cancel or move an appointment so we can offer the slot to another patient. Call {phone} or email {email}.",
        },
        {
          id: "faq-emergencies",
          question: "What should I do in a dental emergency?",
          answer:
            "For sudden toothache, swelling, trauma, or a broken tooth, please call us immediately on {phone} during opening hours. For severe medical emergencies (such as swelling affecting breathing), call {emergencyNumber} right away.",
        },
        {
          id: "faq-demo-privacy",
          question: "How is my booking information handled?",
          answer:
            "We collect only your name, phone number, chosen treatment, and preferred date/time to respond to your appointment request. Never enter medical details or payment info online. In demo mode, no real clinic receives the request.",
        },
      ],
    },
    contact: {
      kicker: "Visit Us",
      title: "Find us on Amir Temur Avenue",
      lead:
        "Conveniently located in central Tashkent near Amir Temur Square, with welcoming ground-floor access and flexible evening and Saturday hours.",
      addressLabel: "Address",
      gettingHereLabel: "Getting here",
      gettingHereValue: "Amir Temur Square Metro (3 min walk)",
      phoneLabel: "Telephone",
      emailLabel: "Email",
      bookBtn: "Book appointment",
      callBtn: "Call clinic",
      mapCaption: "Stylised demo map · {address}",
    },
    map: {
      ariaLabel: "Stylised map showing {clinic} at {address}",
      mainRoad: "AMIR TEMUR AVE",
      crossRoad: "NAVOI / SHAHRISABZ ST",
      sideRoad: "ISTIKBOL ST",
      canalLabel: "ANKHOR / FOUNTAIN PARK",
      parkLabel: "Amir Temur Square",
      metroLabel: "Amir Temur Metro",
      stationShort: "Amir Temur Sq. (3 min)",
    },
    privacy: {
      kicker: "Privacy Notice",
      title: "How we use your booking details",
      col1Title: "What we collect & why",
      col1Body:
        "When you submit an appointment request through Smile Assistant, we collect only your <strong>name</strong>, <strong>phone number</strong>, chosen <strong>treatment</strong>, and <strong>preferred date &amp; time</strong> (plus your selected language). These details are used solely to respond to your request.",
      col2Title: "What not to share online",
      col2Body:
        "For your privacy, please do not enter medical history, symptoms, diagnoses, date of birth, or payment details in this website assistant. We do <strong>not</strong> use advertising trackers on this site.",
      col3Title: "Clinic controller & retention",
      col3BodyPrefix: "Legal entity:",
      col3EntitySuffix: "(fictional demo entity)",
      col3RetentionLabel: "Retention:",
      col3RetentionValue: "90 days",
      col3ContactLabel: "Privacy contact:",
    },
    footer: {
      tagline: "Modern, gentle dentistry on Amir Temur Avenue in Tashkent (Demo).",
      exploreHeading: "Explore",
      contactHeading: "Contact",
      hoursHeading: "Opening hours",
      links: {
        treatments: "Treatments & prices",
        dentist: "Meet Dr. Nitin",
        whyUs: "Why choose us",
        reviews: "Demo reviews",
        faq: "FAQ",
        privacy: "Privacy notice",
      },
      disclaimer:
        "{clinic} is a fictional Tashkent dental clinic created for demonstration purposes only. Unless live email notifications are configured, requests stay in demo mode and are never sent to a real clinic. Please do not enter real medical details.",
      copyLabel: "Demo website",
    },
    chatbot: {
      name: "Smile Assistant",
      subtitle: "Online · EN / RU / UZ assistant",
      promptBubbleText: "Need help booking? Chat with us 👋",
      privacyStrip:
        "Name & phone used only for booking. Please don’t enter medical details or payment info.",
      launcherLabel: "Smile Assistant",
      openAria: "Open Smile Assistant chat",
      closeAria: "Close Smile Assistant chat",
      restartTitle: "Restart / Home",
      restartAria: "Restart conversation",
      closeTitle: "Close",
      inputSrLabel: "Type a message to Smile Assistant",
      sendAria: "Send message",
      typingAria: "Smile Assistant is typing",
      dismissPromptAria: "Dismiss chat prompt",
      emptyFeedback: "Please type a message before sending.",
      greeting:
        "Hi 👋 I’m Smile Assistant. I can help you book an appointment, check USD prices, opening hours, and our Tashkent location. What would you like to do?",
      helloReply:
        "Hello! 👋 I’m Smile Assistant. I can help you book an appointment, check prices, opening hours, or clinic location. What would you like to do?",
      thanksReply:
        "You’re very welcome! Let me know if there’s anything else I can help you with.",
      mainMenuPrompt: "How else can I help you today?",
      unknownReply:
        "I’m sorry, I can’t answer that question just yet — I focus on appointments, USD prices, opening hours, and our Tashkent clinic details. Here’s what I can help with:",
      quickReplies: {
        book: "Book appointment",
        prices: "Treatment prices",
        hours: "Opening hours",
        location: "Clinic location",
        contact: "Talk to the clinic",
        mainMenu: "Main menu",
        allPrices: "All treatment prices",
        bookEmergency: "Book emergency appointment",
        bookNew: "Book a new appointment",
        bookAnother: "Book another appointment",
        bookTreatment: "Book {treatment}",
      },
      prices: {
        intro:
          "Here are our guide treatment prices in USD. Every visit includes a clear estimate before treatment begins:",
        cardAria: "Treatment price list",
      },
      hours: {
        intro:
          "Here are our opening hours. We offer evening appointments until 8 PM on weekdays and Saturday slots too:",
        cardAria: "Opening hours",
      },
      location: {
        intro:
          "You’ll find {clinic} at {address}, a short walk from Amir Temur Square Metro.",
        cardAria: "Clinic address",
        addressLabel: "Address",
        cityLabel: "City",
        metroLabel: "Nearest metro",
        metroValue: "Amir Temur Sq. (3 min)",
      },
      contact: {
        intro:
          "Our reception team is happy to help during opening hours ({hoursSummary}). You can reach us directly below:",
        cardAria: "Reception contact details",
        phoneLabel: "Phone",
        emailLabel: "Email",
      },
      emergency: {
        paragraphs: [
          "I’m sorry to hear you’re in pain or experiencing a dental emergency. Please call our clinic immediately so our team can advise on urgent same-day care.",
          "Please note: I’m a booking assistant and cannot give medical advice or diagnose symptoms. If swelling affects breathing or swallowing, call {emergencyNumber} right away.",
        ],
        cardAria: "Emergency contact information",
        callNowLabel: "Call immediately",
        outOfHoursLabel: "Severe emergency",
        outOfHoursValue: "Call {emergencyNumber}",
      },
      cancel: {
        intro:
          "To cancel or reschedule an appointment, please contact reception with at least 24 hours' notice so we can offer your slot to another patient.",
        cardAria: "Cancellation contact",
        noticeLabel: "Notice requested",
        noticeValue: "24 hours' notice",
        phoneLabel: "Phone",
      },
      treatmentDetail: {
        durationLabel: "Typical visit",
      },
      savedDemo: {
        noneText:
          "For your privacy, we do not store personal booking details in browser storage. If you submitted a real request, please check your confirmation reference or call reception.",
        pill: "Demo reference only",
        refLabel: "Reference",
        treatmentLabel: "Treatment",
        whenLabel: "When",
        intro:
          "Here is your latest demo reference from this session (no personal details are stored, and no real clinic was notified):",
      },
      booking: {
        step1: "Step 1 of 5 · Treatment",
        step2: "Step 2 of 5 · Date",
        step3: "Step 3 of 5 · Time",
        step4: "Step 4 of 5 · Name",
        step5: "Step 5 of 5 · Mobile",
        editStepTreatment: "Editing treatment",
        editStepDate: "Editing date",
        editStepTime: "Editing time",
        editStepName: "Editing name",
        editStepPhone: "Editing mobile",
        editStepSummary: "Review, consent & confirm",
        askTreatment: "Which treatment would you like to book?",
        preselectedDate:
          "Great choice — I’ve pre-selected {treatment} ({price}). Which date would you prefer?",
        askDate:
          "Choose your preferred appointment date (we’re open Monday to Saturday):",
        datePickerLabel: "Or choose another date (up to {maxDays} days ahead)",
        dateSelectBtn: "Select",
        dateErrEmpty: "Please pick a date first.",
        dateErrPast: "Please choose today or a future date.",
        dateErrMax: "Please choose a date within the next {maxDays} days.",
        dateErrSunday: "We’re closed on Sundays. Please pick Monday to Saturday.",
        saturdayTimeChanged:
          "Since Saturdays close at 5 PM, please pick an updated time slot:",
        askTime: "What time suits you best on {date}?",
        askName: "What is your full name?",
        invalidName:
          "Please enter your full name (2–80 characters) so reception knows who to ask for.",
        askPhone:
          "Thanks, {name}. What’s the best phone number to reach you on? (Please don’t enter medical details in this chat.)",
        invalidPhone:
          "That doesn’t look like a valid phone number. Please enter 9–15 digits (for example: {phoneExample}).",
        cancelEdit: "Cancel edit",
        summaryIntro:
          "Please review your appointment request details, tick consent below, and send your request:",
        summaryTitle: "Booking summary",
        summaryAria: "Booking summary",
        labels: {
          treatment: "Treatment",
          price: "Guide price",
          date: "Date",
          time: "Time",
          name: "Name",
          phone: "Mobile",
        },
        consentText:
          "I agree that the clinic may contact me about this appointment request and may process my name and phone number for booking purposes.",
        privacyLink: "Privacy notice",
        consentRequired:
          "Please tick the consent box above before sending your request.",
        confirmBtn: "Confirm & send request",
        confirmUserMsg: "Confirm & send request",
        editBtn: "Edit details",
        editUserMsg: "Edit details",
        startOverBtn: "Start over",
        startOverUserMsg: "Start over",
        editPickPrompt: "Which detail would you like to change?",
        editFields: {
          treatment: "Treatment",
          date: "Date",
          time: "Time",
          name: "Full name",
          phone: "Mobile",
          back: "Back to summary",
        },
        sending: "Sending your request…",
        retryBtn: "Try again",
        demoPill: "Demo mode · Not sent to a clinic",
        demoRefLabel: "Demo Ref: {ref}",
        demoConfirm1:
          "Demo mode: thank you, {name}. Your request for {treatment} on {date} at {time} passed validation (demo reference: {ref}).",
        demoConfirm2:
          "Important: This site is in demo mode because live clinic email settings are not connected yet. No real clinic received this request, and your name and phone were not stored.",
        realTitle: "Sent to clinic reception",
        realRefLabel: "Ref: {ref}",
        realConfirm:
          "Thank you, {name}. Your appointment request for {treatment} on {date} at {time} has been sent to the clinic. They will contact you shortly to confirm. Your reference is {ref}.",
        errGeneric:
          "We couldn’t send your request right now. Please try again or call our clinic on {phone}.",
        errNetwork:
          "We couldn’t reach the booking service. Please check your connection and tap “Try again” — your details are still saved above.",
        errRateLimit:
          "Too many requests. Please wait a few minutes or call {phone}.",
        errUnavailable:
          "Online booking notifications are temporarily unavailable. Please call {phone} to arrange your visit.",
        callUsPrefix: "Call us on",
        placeholders: {
          idle: "Ask prices, hours, or book…",
          book_name: "Type your full name…",
          book_phone: "e.g. {phoneExample}",
          book_date: "Pick a date above or ask a question…",
          book_time: "Pick a time above…",
          book_treatment: "Pick a treatment above…",
          book_summary: "Tick consent above & press Confirm…",
        },
      },
    },
  },

  /* ==========================================================================
     RUSSIAN (CYRILLIC) — Professional patient-friendly tone
     ========================================================================== */
  ru: {
    code: "ru",
    label: "RU",
    locale: "ru-RU",
    languageName: "Русский",
    meta: {
      title: "{clinic} — Современная стоматология в Ташкенте (Демо)",
      description:
        "{clinic} — демонстрационный сайт стоматологической клиники в Ташкенте ({address}): прозрачные цены в USD, доктор Нитин и онлайн-ассистент записи на EN/RU/UZ.",
    },
    a11y: {
      skipToMain: "Перейти к основному содержанию",
      homeAria: "{clinic} — главная",
      primaryNav: "Основная навигация",
      mobileNav: "Мобильное меню",
      openMenu: "Открыть меню навигации",
      closeMenu: "Закрыть меню навигации",
      callClinic: "Позвонить в {clinic}",
      langSwitcher: "Переключатель языка",
      heroVisual: "Иллюстрация клиники {clinic} и онлайн-ассистента записи",
      heroHighlights: "Преимущества клиники",
      quickInfo: "Краткая информация о клинике",
      faqRegion: "Часто задаваемые вопросы",
      starRating: "{rating} из 5 звёзд",
    },
    nav: {
      treatments: "Услуги",
      dentist: "Доктор Нитин",
      whyUs: "Почему мы",
      reviews: "Отзывы",
      faq: "Вопросы",
      contact: "Контакты",
      bookBtn: "Записаться",
    },
    brandSub: "Ташкент · Демо",
    demoBadge: "Демо-сайт",
    priceFrom: "от {symbol}{amount}",
    priceFree: "Бесплатно",
    durationLabel: "{mins} мин",
    hours: {
      title: "Часы работы",
      summary: "Пн–Пт 8:00–20:00 · Сб 9:00–17:00 · Вс выходной",
      shortWeekdays: "Пн–Пт: 8:00–20:00",
      shortSatSun: "Сб: 9:00–17:00 · Вс: выходной",
      rows: {
        weekdays: { days: "Понедельник – пятница", time: "8:00 – 20:00" },
        saturday: { days: "Суббота", time: "9:00 – 17:00" },
        sunday: { days: "Воскресенье", time: "Выходной" },
      },
      footerHours: [
        { days: "Пн–Пт", time: "8:00–20:00" },
        { days: "Сб", time: "9:00–17:00" },
        { days: "Вс", time: "Выходной" },
      ],
    },
    hero: {
      eyebrow: "Ташкент, Узбекистан · Демо-клиника",
      headline: "Бережная стоматология, в которой действительно спокойно.",
      subheadline:
        "От профилактического осмотра до элайнеров Invisalign и срочной помощи: современное лечение, прозрачные цены в долларах США и удобная запись 24/7 на английском, русском и узбекском языках.",
      primaryCta: "Записаться через ассистента",
      secondaryCta: "Смотреть услуги",
      trustPoints: [
        "Запись на этой неделе",
        "Прозрачные цены в USD",
        "Английский, русский и узбекский",
      ],
      floatHoursLabel: "Вечером и в субботу",
      floatHoursValue: "Открыты до 20:00",
      floatChatName: "Smile Assistant · Онлайн",
      floatChatMsg: "«Запишитесь или узнайте цены за минуту →»",
    },
    quickInfo: {
      hoursTitle: "Часы работы",
      locationTitle: "Адрес",
      phoneTitle: "Позвонить",
      phoneSub: "Администратор на связи",
      emergencyTitle: "Срочная помощь",
      emergencySub: "Консультация при острой боли",
      emergencyLink: "Что делать сейчас →",
    },
    treatments: {
      kicker: "Услуги и цены",
      title: "Понятные цены в USD на базовое и комплексное лечение",
      subtitle:
        "Каждый приём начинается со спокойного разговора и расчёта стоимости до начала процедур. Выберите услугу ниже, чтобы сразу перейти к записи.",
      bookBtn: "Записаться на приём",
      items: {
        "check-up": {
          name: "Осмотр стоматолога",
          category: "Профилактика",
          description:
            "Подробный осмотр зубов, дёсен и прикуса с цифровой диагностикой и понятным планом дальнейшего ухода.",
        },
        hygiene: {
          name: "Профессиональная гигиена",
          category: "Профилактика",
          description:
            "Бережное удаление камня и пигментного налёта с полировкой для свежего дыхания и здоровья дёсен.",
        },
        whitening: {
          name: "Отбеливание зубов",
          category: "Эстетика",
          description:
            "Осветление эмали под контролем врача для ровного и естественного оттенка с минимальной чувствительностью.",
        },
        invisalign: {
          name: "Консультация Invisalign",
          category: "Ортодонтия",
          description:
            "Бесплатное 3D-сканирование и визуализация того, как прозрачные элайнеры могут выровнять вашу улыбку.",
        },
        implants: {
          name: "Консультация по имплантации",
          category: "Имплантология",
          description:
            "Детальная оценка и обсуждение надёжных, эстетичных вариантов восстановления одного или нескольких зубов.",
        },
        emergency: {
          name: "Срочный приём",
          category: "Неотложная помощь",
          description:
            "Быстрый осмотр в день обращения при внезапной зубной боли, отёке, сколе зуба или выпавшей пломбе.",
        },
      },
    },
    dentist: {
      kicker: "Ваш врач",
      title: "Внимательный подход от доктора Нитина",
      subtitle:
        "Врач, который спокойно выслушает, объяснит каждый шаг и поможет чувствовать себя уверенно на приёме.",
      demoTag: "Демо-профиль",
      role: "Ведущий стоматолог",
      description:
        "Доктор Нитин уделяет особое внимание бережной, безболезненной стоматологии и понятным планам лечения. Он подробно объясняет все варианты и стоимость до начала процедур, чтобы пациенты всегда знали, чего ожидать.",
      trustPoints: [
        "Бережный, безболезненный подход",
        "Прозрачные цены до начала лечения",
        "Приём на английском, русском и узбекском",
      ],
      cta: "Записаться к {name}",
      languagesLabel: "Языки приёма",
    },
    whyUs: {
      kicker: "Почему мы",
      title: "Комфортный стандарт современной стоматологии в Ташкенте",
      subtitle:
        "Мы сделали всё, чтобы визит проходил спокойно, без спешки и с понятной стоимостью на каждом этапе.",
      items: [
        {
          icon: "clock",
          title: "Вечерние часы и суббота",
          description:
            "Работаем до 20:00 в будни и до 17:00 в субботу — удобно совмещать визит с работой и семейными делами.",
        },
        {
          icon: "shield",
          title: "Честные цены заранее",
          description:
            "Вы получаете расчёт в долларах США до начала лечения — никаких неожиданных доплат и спешки.",
        },
        {
          icon: "heart",
          title: "Бережно и без стресса",
          description:
            "Спокойные приёмы, деликатная анестезия и команда, которая умеет поддержать тревожных пациентов.",
        },
        {
          icon: "scan",
          title: "Цифровая 3D-диагностика",
          description:
            "Современные снимки и цифровое сканирование вместо неудобных слепков помогают наглядно увидеть план лечения.",
        },
        {
          icon: "sparkles",
          title: "Фокус на профилактике",
          description:
            "Помогаем сохранить здоровье эмали надолго и даём простые рекомендации для ежедневного ухода.",
        },
        {
          icon: "chat",
          title: "Ассистент на EN / RU / UZ",
          description:
            "Узнавайте цены, график работы и отправляйте заявку на запись в любое время на удобном для вас языке.",
        },
      ],
    },
    steps: {
      kicker: "Простая запись",
      title: "Запись на приём всего в три шага",
      subtitle:
        "Без длинных анкет и ожидания на линии. Smile Assistant поможет оформить заявку меньше чем за минуту.",
      cta: "Попробовать Smile Assistant",
      note: "Демо-сценарий · около 45 секунд",
      items: [
        {
          number: "01",
          title: "Напишите ассистенту",
          description:
            "Выберите услугу или задайте вопрос на русском, английском или узбекском — без ожидания на телефоне.",
        },
        {
          number: "02",
          title: "Выберите удобное время",
          description:
            "Подберите подходящий день и слот, включая вечерние часы в будни и приём в субботу.",
        },
        {
          number: "03",
          title: "Клиника подтвердит визит",
          description:
            "Получите номер заявки, а администратор проверит расписание и свяжется с вами для подтверждения.",
        },
      ],
    },
    reviews: {
      kicker: "Истории пациентов",
      title: "Отзывы наших пациентов",
      subtitlePrefix: "Ниже представлены",
      subtitleTag: "вымышленные демо-отзывы",
      subtitleSuffix: "— они показывают, как клиника может презентовать обратную связь пациентов.",
      demoChip: "Демо-отзыв",
      items: [
        {
          name: "Мадина К.",
          treatmentKey: "hygiene",
          location: "Юнусабад, Ташкент",
          rating: 5,
          quote:
            "Раньше я очень волновалась перед визитом к стоматологу, но доктор Нитин всё спокойно объяснил до начала процедуры. Запись на вечер заняла меньше минуты.",
        },
        {
          name: "Алексей В.",
          treatmentKey: "invisalign",
          location: "Мирабад, Ташкент",
          rating: 5,
          quote:
            "Понятные цены, чистые кабинеты и никакого навязывания. Переключение сайта и ассистента на русский язык сделало запись максимально удобной.",
        },
        {
          name: "Сара Дж.",
          treatmentKey: "emergency",
          location: "Яккасарай, Ташкент",
          rating: 5,
          quote:
            "Когда я сколола зуб перед поездкой, администратор принял меня в тот же день рядом с проспектом Амира Темура. Очень бережное отношение.",
        },
      ],
    },
    faq: {
      kicker: "Частые вопросы",
      title: "Полезные ответы перед визитом",
      subtitle:
        "Остались вопросы об услуге, времени или стоимости? Спросите Smile Assistant в чате или позвоните нам.",
      cardTitle: "Удобнее спросить в чате?",
      cardText:
        "Smile Assistant отвечает о ценах, часах работы, адресе и срочной помощи 24/7 на EN, RU и UZ.",
      cardBtn: "Открыть чат",
      items: [
        {
          id: "faq-booking",
          question: "Как записаться на приём?",
          answer:
            "Нажмите любую кнопку «Записаться» на сайте — откроется Smile Assistant. Выберите услугу, дату, время, имя и телефон, подтвердите согласие и отправьте заявку. Администратор свяжется с вами.",
        },
        {
          id: "faq-prices",
          question: "Известна ли цена до начала лечения?",
          answer:
            "Да. Ориентировочные цены открыто указаны в USD: от {checkUpPrice} за осмотр и бесплатно за консультацию Invisalign. Доктор Нитин всегда объясняет варианты и стоимость до начала процедур.",
        },
        {
          id: "faq-languages",
          question: "На каких языках проходит приём?",
          answer:
            "Консультации и онлайн-ассистент работают на английском, русском и узбекском языках. Переключайте язык кнопками EN | RU | UZ в верхней панели.",
        },
        {
          id: "faq-cancellations",
          question: "Как отменить или перенести запись?",
          answer:
            "Пожалуйста, предупредите минимум за 24 часа, если нужно перенести или отменить визит, чтобы мы могли предложить время другому пациенту. Позвоните по номеру {phone} или напишите на {email}.",
        },
        {
          id: "faq-emergencies",
          question: "Что делать при острой зубной боли?",
          answer:
            "При сильной боли, отёке, травме или сколе зуба немедленно позвоните нам по номеру {phone} в рабочие часы. При тяжёлых состояниях (например, отёке, мешающем дыханию) срочно звоните {emergencyNumber}.",
        },
        {
          id: "faq-demo-privacy",
          question: "Как обрабатываются мои данные при записи?",
          answer:
            "Мы запрашиваем только имя, номер телефона, услугу и удобные дату и время для ответа на заявку. Не вводите медицинские данные или реквизиты карт. В демо-режиме заявка не отправляется в реальную клинику.",
        },
      ],
    },
    contact: {
      kicker: "Контакты",
      title: "Найдите нас на проспекте Амира Темура",
      lead:
        "Удобное расположение в центре Ташкента рядом со сквером Амира Темура, удобный вход и приём по вечерам и в субботу.",
      addressLabel: "Адрес",
      gettingHereLabel: "Как добраться",
      gettingHereValue: "Метро «Сквер Амира Темура» (3 мин пешком)",
      phoneLabel: "Телефон",
      emailLabel: "Эл. почта",
      bookBtn: "Записаться",
      callBtn: "Позвонить",
      mapCaption: "Стилизованная демо-карта · {address}",
    },
    map: {
      ariaLabel: "Стилизованная карта расположения {clinic}: {address}",
      mainRoad: "ПР. АМИРА ТЕМУРА",
      crossRoad: "УЛ. ШАХРИСАБЗ / НАВОИ",
      sideRoad: "УЛ. ИСТИКБОЛ",
      canalLabel: "ПАРК И ФОНТАНЫ",
      parkLabel: "Сквер Амира Темура",
      metroLabel: "Метро Амир Темур",
      stationShort: "Амир Темур (3 мин)",
    },
    privacy: {
      kicker: "Конфиденциальность",
      title: "Как мы используем данные заявки",
      col1Title: "Что мы собираем и зачем",
      col1Body:
        "Отправляя заявку через Smile Assistant, вы указываете только <strong>имя</strong>, <strong>телефон</strong>, выбранную <strong>услугу</strong> и удобные <strong>дату и время</strong> (а также выбранный язык). Данные используются исключительно для ответа на заявку.",
      col2Title: "Что не стоит писать онлайн",
      col2Body:
        "В целях безопасности не вводите историю болезней, симптомы, диагнозы, дату рождения или данные банковских карт. Мы <strong>не</strong> используем рекламные трекеры на сайте.",
      col3Title: "Клиника и срок хранения",
      col3BodyPrefix: "Юр. лицо:",
      col3EntitySuffix: "(вымышленное демо-юрлицо)",
      col3RetentionLabel: "Срок хранения:",
      col3RetentionValue: "90 дней",
      col3ContactLabel: "Контакт по данным:",
    },
    footer: {
      tagline: "Современная, бережная стоматология на проспекте Амира Темура в Ташкенте (Демо).",
      exploreHeading: "Разделы",
      contactHeading: "Контакты",
      hoursHeading: "Часы работы",
      links: {
        treatments: "Услуги и цены",
        dentist: "Доктор Нитин",
        whyUs: "Почему мы",
        reviews: "Демо-отзывы",
        faq: "Вопросы и ответы",
        privacy: "Конфиденциальность",
      },
      disclaimer:
        "{clinic} — вымышленная клиника в Ташкенте, созданная исключительно для демонстрации. Если живые уведомления по почте не подключены, заявки остаются в демо-режиме. Не вводите реальные медицинские данные.",
      copyLabel: "Демо-сайт",
    },
    chatbot: {
      name: "Smile Assistant",
      subtitle: "Онлайн · Ассистент EN / RU / UZ",
      promptBubbleText: "Помочь с записью? Напишите нам 👋",
      privacyStrip:
        "Имя и телефон нужны только для записи. Не вводите медицинские данные или реквизиты карт.",
      launcherLabel: "Smile Assistant",
      openAria: "Открыть чат Smile Assistant",
      closeAria: "Закрыть чат Smile Assistant",
      restartTitle: "Начать заново",
      restartAria: "Начать диалог заново",
      closeTitle: "Закрыть",
      inputSrLabel: "Введите сообщение для Smile Assistant",
      sendAria: "Отправить сообщение",
      typingAria: "Smile Assistant печатает",
      dismissPromptAria: "Скрыть подсказку чата",
      emptyFeedback: "Пожалуйста, введите сообщение перед отправкой.",
      greeting:
        "Здравствуйте! 👋 Я Smile Assistant. Помогу записаться на приём, уточнить цены в USD, часы работы и адрес клиники в Ташкенте. Чем могу помочь?",
      helloReply:
        "Здравствуйте! 👋 Я Smile Assistant. Могу помочь с записью на приём, ценами, графиком работы и адресом клиники. Что вас интересует?",
      thanksReply:
        "Пожалуйста! Напишите, если смогу помочь чем-то ещё.",
      mainMenuPrompt: "Чем ещё могу помочь?",
      unknownReply:
        "Извините, я пока не могу ответить на этот вопрос — я помогаю с записью на приём, ценами в USD, часами работы и контактами клиники в Ташкенте. Вот что доступно:",
      quickReplies: {
        book: "Записаться на приём",
        prices: "Цены на услуги",
        hours: "Часы работы",
        location: "Адрес клиники",
        contact: "Связаться с клиникой",
        mainMenu: "Главное меню",
        allPrices: "Все цены на услуги",
        bookEmergency: "Срочная запись",
        bookNew: "Новая запись",
        bookAnother: "Записаться ещё раз",
        bookTreatment: "Записаться: {treatment}",
      },
      prices: {
        intro:
          "Наши ориентировочные цены в USD. Перед началом лечения вы всегда получаете точный расчёт:",
        cardAria: "Прайс-лист услуг",
      },
      hours: {
        intro:
          "График работы клиники. В будни мы открыты до 20:00, а также принимаем в субботу:",
        cardAria: "Часы работы",
      },
      location: {
        intro:
          "Клиника {clinic} находится по адресу: {address}, в нескольких минутах ходьбы от метро «Сквер Амира Темура».",
        cardAria: "Адрес клиники",
        addressLabel: "Адрес",
        cityLabel: "Город",
        metroLabel: "Ближайшее метро",
        metroValue: "Амир Темур (3 мин)",
      },
      contact: {
        intro:
          "Администратор с радостью поможет в рабочие часы ({hoursSummary}). Прямые контакты клиники:",
        cardAria: "Контакты ресепшен",
        phoneLabel: "Телефон",
        emailLabel: "Эл. почта",
      },
      emergency: {
        paragraphs: [
          "Мне жаль, что вы испытываете боль или столкнулись со срочной ситуацией. Пожалуйста, сразу позвоните в клинику — администратор подскажет ближайшее время приёма.",
          "Важно: я ассистент для записи и не могу ставить диагнозы или давать медицинские советы. Если отёк мешает дыханию или глотанию, немедленно позвоните {emergencyNumber}.",
        ],
        cardAria: "Контакты при острой боли",
        callNowLabel: "Позвонить сейчас",
        outOfHoursLabel: "Экстренная помощь",
        outOfHoursValue: "Звоните {emergencyNumber}",
      },
      cancel: {
        intro:
          "Чтобы отменить или перенести визит, пожалуйста, свяжитесь с ресепшен минимум за 24 часа, чтобы мы могли предложить время другому пациенту.",
        cardAria: "Контакты для переноса записи",
        noticeLabel: "Срок уведомления",
        noticeValue: "за 24 часа",
        phoneLabel: "Телефон",
      },
      treatmentDetail: {
        durationLabel: "Обычно занимает",
      },
      savedDemo: {
        noneText:
          "В целях конфиденциальности мы не сохраняем личные данные заявок в браузере. Если вы отправляли реальную заявку, проверьте номер подтверждения или позвоните в клинику.",
        pill: "Только демо-номер",
        refLabel: "Номер заявки",
        treatmentLabel: "Услуга",
        whenLabel: "Когда",
        intro:
          "Ваш последний демо-номер в этой сессии (личные данные не сохраняются, реальная клиника не уведомлялась):",
      },
      booking: {
        step1: "Шаг 1 из 5 · Услуга",
        step2: "Шаг 2 из 5 · Дата",
        step3: "Шаг 3 из 5 · Время",
        step4: "Шаг 4 из 5 · Имя",
        step5: "Шаг 5 из 5 · Телефон",
        editStepTreatment: "Изменение услуги",
        editStepDate: "Изменение даты",
        editStepTime: "Изменение времени",
        editStepName: "Изменение имени",
        editStepPhone: "Изменение телефона",
        editStepSummary: "Проверка, согласие и отправка",
        askTreatment: "На какую услугу вы хотите записаться?",
        preselectedDate:
          "Отличный выбор — я выбрал «{treatment}» ({price}). Какая дата вам удобна?",
        askDate:
          "Выберите удобную дату приёма (мы работаем с понедельника по субботу):",
        datePickerLabel: "Или выберите другую дату (до {maxDays} дней вперёд)",
        dateSelectBtn: "Выбрать",
        dateErrEmpty: "Сначала выберите дату.",
        dateErrPast: "Пожалуйста, выберите сегодняшнюю или будущую дату.",
        dateErrMax: "Выберите дату в ближайшие {maxDays} дней.",
        dateErrSunday: "В воскресенье клиника закрыта. Выберите день с понедельника по субботу.",
        saturdayTimeChanged:
          "По субботам мы работаем до 17:00 — пожалуйста, выберите другое время:",
        askTime: "Какое время вам удобно {date}?",
        askName: "Как вас зовут (имя и фамилия)?",
        invalidName:
          "Пожалуйста, введите имя (2–80 символов), чтобы администратор знал, как к вам обращаться.",
        askPhone:
          "Спасибо, {name}. По какому номеру телефона удобнее с вами связаться? (Не вводите медицинские подробности в чате.)",
        invalidPhone:
          "Похоже, номер указан неверно. Введите 9–15 цифр (например: {phoneExample}).",
        cancelEdit: "Отменить",
        summaryIntro:
          "Проверьте данные заявки, отметьте согласие ниже и отправьте запрос:",
        summaryTitle: "Сводка заявки",
        summaryAria: "Сводка заявки",
        labels: {
          treatment: "Услуга",
          price: "Ориентир цены",
          date: "Дата",
          time: "Время",
          name: "Имя",
          phone: "Телефон",
        },
        consentText:
          "Я согласен(на), что клиника может связаться со мной по поводу этой заявки и обработать моё имя и номер телефона для записи на приём.",
        privacyLink: "Политика конфиденциальности",
        consentRequired:
          "Пожалуйста, отметьте согласие выше перед отправкой заявки.",
        confirmBtn: "Подтвердить и отправить",
        confirmUserMsg: "Подтвердить и отправить",
        editBtn: "Изменить данные",
        editUserMsg: "Изменить данные",
        startOverBtn: "Начать заново",
        startOverUserMsg: "Начать заново",
        editPickPrompt: "Что именно вы хотите изменить?",
        editFields: {
          treatment: "Услуга",
          date: "Дата",
          time: "Время",
          name: "Имя и фамилия",
          phone: "Телефон",
          back: "Назад к сводке",
        },
        sending: "Отправляем заявку…",
        retryBtn: "Повторить",
        demoPill: "Демо-режим · Не отправлено в клинику",
        demoRefLabel: "Демо-номер: {ref}",
        demoConfirm1:
          "Демо-режим: спасибо, {name}. Ваша заявка на «{treatment}» ({date}, {time}) успешно прошла проверку (демо-номер: {ref}).",
        demoConfirm2:
          "Важно: сайт сейчас работает в демо-режиме, так как почта клиники ещё не подключена. Ни одна реальная клиника не получила заявку, а имя и телефон не сохранялись.",
        realTitle: "Отправлено в клинику",
        realRefLabel: "Номер: {ref}",
        realConfirm:
          "Спасибо, {name}. Ваша заявка на «{treatment}» ({date}, {time}) отправлена в клинику. Администратор скоро свяжется с вами для подтверждения. Номер заявки: {ref}.",
        errGeneric:
          "Не удалось отправить заявку прямо сейчас. Попробуйте ещё раз или позвоните по номеру {phone}.",
        errNetwork:
          "Нет связи с сервисом записи. Проверьте интернет и нажмите «Повторить» — ваши данные сохранены выше.",
        errRateLimit:
          "Слишком много запросов. Подождите несколько минут или позвоните {phone}.",
        errUnavailable:
          "Онлайн-уведомления временно недоступны. Пожалуйста, позвоните {phone} для записи.",
        callUsPrefix: "Позвоните нам:",
        placeholders: {
          idle: "Спросите цены, часы или запись…",
          book_name: "Введите имя и фамилию…",
          book_phone: "напр. {phoneExample}",
          book_date: "Выберите дату выше или задайте вопрос…",
          book_time: "Выберите время выше…",
          book_treatment: "Выберите услугу выше…",
          book_summary: "Отметьте согласие выше и отправьте…",
        },
      },
    },
  },

  /* ==========================================================================
     UZBEK (LATIN SCRIPT) — Professional natural tone
     ========================================================================== */
  uz: {
    code: "uz",
    label: "UZ",
    locale: "uz-UZ",
    languageName: "O‘zbekcha",
    meta: {
      title: "{clinic} — Toshkentdagi zamonaviy stomatologiya (Demo)",
      description:
        "{clinic} — Toshkentdagi ({address}) stomatologiya klinikasining demo sayti: aniq USD narxlar, doktor Nitin va EN/RU/UZ tillarida ishlovchi onlayn yozilish yordamchisi.",
    },
    a11y: {
      skipToMain: "Asosiy mazmunga o‘tish",
      homeAria: "{clinic} bosh sahifa",
      primaryNav: "Asosiy navigatsiya",
      mobileNav: "Mobil menyu",
      openMenu: "Menyuni ochish",
      closeMenu: "Menyuni yopish",
      callClinic: "{clinic} raqamiga qo‘ng‘iroq qilish",
      langSwitcher: "Tilni tanlash",
      heroVisual: "{clinic} klinikasi va onlayn yordamchi tasviri",
      heroHighlights: "Klinika afzalliklari",
      quickInfo: "Klinika haqida qisqa ma’lumot",
      faqRegion: "Ko‘p beriladigan savollar",
      starRating: "5 tadan {rating} yulduz",
    },
    nav: {
      treatments: "Xizmatlar",
      dentist: "Doktor Nitin",
      whyUs: "Nega biz",
      reviews: "Fikrlar",
      faq: "Savollar",
      contact: "Aloqa",
      bookBtn: "Qabulga yozilish",
    },
    brandSub: "Toshkent · Demo",
    demoBadge: "Demo sayt",
    priceFrom: "{symbol}{amount} dan",
    priceFree: "Bepul",
    durationLabel: "{mins} daq",
    hours: {
      title: "Ish vaqti",
      summary: "Du–Ju 8:00–20:00 · Sha 9:00–17:00 · Yak dam olish",
      shortWeekdays: "Du–Ju: 8:00–20:00",
      shortSatSun: "Sha: 9:00–17:00 · Yak: yopiq",
      rows: {
        weekdays: { days: "Dushanba – Juma", time: "8:00 – 20:00" },
        saturday: { days: "Shanba", time: "9:00 – 17:00" },
        sunday: { days: "Yakshanba", time: "Yopiq" },
      },
      footerHours: [
        { days: "Du–Ju", time: "8:00–20:00" },
        { days: "Sha", time: "9:00–17:00" },
        { days: "Yak", time: "Yopiq" },
      ],
    },
    hero: {
      eyebrow: "Toshkent, O‘zbekiston · Demo klinika",
      headline: "Xotirjam tashrif uchun yaratilgan ehtiyotkor stomatologiya.",
      subheadline:
        "Oddiy ko‘rikdan Invisalign va shoshilinch yordamgacha: zamonaviy davolash, aniq USD narxlar hamda ingliz, rus va o‘zbek tillarida 24/7 qulay yozilish imkoniyati.",
      primaryCta: "Yordamchi orqali yozilish",
      secondaryCta: "Xizmatlarni ko‘rish",
      trustPoints: [
        "Shu haftada qabul",
        "Aniq USD narxlar",
        "Ingliz, rus va o‘zbek tillari",
      ],
      floatHoursLabel: "Kechqurun va shanba",
      floatHoursValue: "20:00 gacha ochiq",
      floatChatName: "Smile Assistant · Tezkor",
      floatChatMsg: "«1 daqiqada yoziling yoki narxlarni biling →»",
    },
    quickInfo: {
      hoursTitle: "Ish vaqti",
      locationTitle: "Manzil",
      phoneTitle: "Qo‘ng‘iroq qilish",
      phoneSub: "Qabulxona doim aloqada",
      emergencyTitle: "Shoshilinch yordam",
      emergencySub: "Og‘riq paytida tezkor yo‘riqnoma",
      emergencyLink: "Favqulodda tavsiya →",
    },
    treatments: {
      kicker: "Xizmatlar va narxlar",
      title: "Kundalik va ixtisoslashgan yordam uchun aniq USD narxlar",
      subtitle:
        "Har bir tashrif samimiy suhbat va muolajadan oldin aniq smeta berish bilan boshlanadi. Yozilishni boshlash uchun kerakli xizmatni tanlang.",
      bookBtn: "Ushbu xizmatga yozilish",
      items: {
        "check-up": {
          name: "Stomatolog ko‘rigi",
          category: "Profilaktika",
          description:
            "Tishlar, milklar va tishlamning raqamli diagnostika yordamida to‘liq tekshiruvi va tushunarli parvarish rejasi.",
        },
        hygiene: {
          name: "Gigiyenik tozalash",
          category: "Profilaktika",
          description:
            "Tish toshi va karashni ehtiyotkorlik bilan tozalash hamda silliqlash — toza nafas va sog‘lom milklar uchun.",
        },
        whitening: {
          name: "Tish oqartirish",
          category: "Estetika",
          description:
            "Shifokor nazorati ostida sezuvchanlikni minimal darajada saqlagan holda tabiiy va bir tekis oqartirish.",
        },
        invisalign: {
          name: "Invisalign konsultatsiyasi",
          category: "Ortodontiya",
          description:
            "Shaffof elaynerlar tabassumingizni qanday tekislashi mumkinligini ko‘rsatuvchi bepul 3D skanerlash va ko‘rik.",
        },
        implants: {
          name: "Implantatsiya konsultatsiyasi",
          category: "Tiklovchi stomatologiya",
          description:
            "Bir yoki bir nechta yo‘qolgan tishni tabiiy ko‘rinishda tiklash variantlari bo‘yicha batafsil shifokor maslahati.",
        },
        emergency: {
          name: "Shoshilinch qabul",
          category: "Tezkor yordam",
          description:
            "To‘satdan boshlangan og‘riq, shish, tish sinishi yoki plomba tushishida shu kuniyoq ehtiyotkor ko‘rik.",
        },
      },
    },
    dentist: {
      kicker: "Shifokoringiz bilan tanishing",
      title: "Doktor Nitin bilan xotirjam va tushunarli muolaja",
      subtitle:
        "Sizni diqqat bilan tinglaydigan, har bir variantni sodda tushuntiradigan va tashrifni qulay qiladigan mutaxassis.",
      demoTag: "Demo profil",
      role: "Bosh stomatolog",
      description:
        "Doktor Nitin ehtiyotkor, og‘riqsiz stomatologiya va tushunarli davolash rejalariga alohida e’tibor beradi. U muolaja boshlanishidan oldin barcha variantlar va narxlarni batafsil tushuntirib beradi, shunda bemorlar nima kutishini doimo aniq bilishadi.",
      trustPoints: [
        "Ehtiyotkor va og‘riqsiz yondashuv",
        "Muolajadan oldin aniq narxlar",
        "Ingliz, rus va o‘zbek tillarida qabul",
      ],
      cta: "{name} qabuliga yozilish",
      languagesLabel: "Qabul tillari",
    },
    whyUs: {
      kicker: "Nega bizni tanlashadi",
      title: "Toshkentda zamonaviy stomatologiyaning xotirjam standarti",
      subtitle:
        "Birinchi xabaringizdan tortib tashrif yakunigacha shoshilishsiz, ishonchli va qulay xizmat ko‘rsatishga intilamiz.",
      items: [
        {
          icon: "clock",
          title: "Kechki soatlar va shanba",
          description:
            "Ish kunlari 20:00 gacha, shanba kuni esa 17:00 gacha ochiqmiz — ish va oilaviy rejalar bilan qulay moslashadi.",
        },
        {
          icon: "shield",
          title: "Oldindan ochiq narxlar",
          description:
            "Har qanday muolajadan oldin USD da aniq smeta olasiz — kutilmagan to‘lovlar va yashirin xarajatlar yo‘q.",
        },
        {
          icon: "heart",
          title: "Xavotirsiz va yumshoq parvarish",
          description:
            "Shoshilishsiz qabul, zamonaviy og‘riqsizlantirish va hayajonlanuvchi bemorlarga mehrli yondashuv.",
        },
        {
          icon: "scan",
          title: "Raqamli 3D diagnostika",
          description:
            "Noqulay qoliplarsiz zamonaviy tasvirlar va skanerlash yordamida davolash rejangizni aniq ko‘rishingiz mumkin.",
        },
        {
          icon: "sparkles",
          title: "Profilaktikaga e’tibor",
          description:
            "Tabiiy emalni uzoq yillar asrashga yordam beramiz va kundalik parvarish bo‘yicha amaliy maslahatlar beramiz.",
        },
        {
          icon: "chat",
          title: "EN / RU / UZ tezkor yordamchi",
          description:
            "Smile Assistant orqali istalgan payt o‘zingizga qulay tilda narxlar, ish vaqti va yozilishni tekshiring.",
        },
      ],
    },
    steps: {
      kicker: "Oson yozilish",
      title: "Uch oddiy qadamda qabulga yoziling",
      subtitle:
        "Uzun shakllar va telefonda kutish shart emas. Smile Assistant bir daqiqadan kamroq vaqtda so‘rovingizni tayyorlaydi.",
      cta: "Smile Assistant ni sinab ko‘rish",
      note: "Demo jarayon · taxminan 45 soniya",
      items: [
        {
          number: "01",
          title: "Yordamchiga yozing",
          description:
            "O‘zbek, rus yoki ingliz tilida xizmatni tanlang yoki savol bering — kutishsiz va qulay.",
        },
        {
          number: "02",
          title: "Vaqtni tanlang",
          description:
            "Kechki soatlar va shanba kunlari ham mavjud bo‘lgan o‘zingizga qulay kun va vaqtni belgilang.",
        },
        {
          number: "03",
          title: "Klinika tasdiqlaydi",
          description:
            "So‘rov raqamini oling, qabulxona esa jadvalni tekshirib, siz bilan bog‘lanib tasdiqlaydi.",
        },
      ],
    },
    reviews: {
      kicker: "Bemorlar fikrlari",
      title: "Bemorlarimizdan samimiy so‘zlar",
      subtitlePrefix: "Quyidagi fikrlar",
      subtitleTag: "to‘qima demo fikrlar",
      subtitleSuffix: "bo‘lib, kelajakdagi mijozlar uchun sharhlar ko‘rinishini namoyish etadi.",
      demoChip: "Demo fikr",
      items: [
        {
          name: "Madina K.",
          treatmentKey: "hygiene",
          location: "Yunusobod, Toshkent",
          rating: 5,
          quote:
            "Avval stomatologga borishdan qo‘rqardim, ammo doktor Nitin hamma narsani boshlashdan oldin xotirjam tushuntirib berdi. Kechki vaqtga yozilish bir daqiqadan kam vaqt oldi.",
        },
        {
          name: "Aleksey V.",
          treatmentKey: "invisalign",
          location: "Mirobod, Toshkent",
          rating: 5,
          quote:
            "Aniq narxlar, ozoda xonalar va ortiqcha bosim yo‘q. Sayt va yordamchini kerakli tilga o‘tkazish juda qulay ekan.",
        },
        {
          name: "Sara J.",
          treatmentKey: "emergency",
          location: "Yakkasaroy, Toshkent",
          rating: 5,
          quote:
            "Safardan oldin tishim singanda, Amir Temur shoh ko‘chasidagi klinika meni shu kuniyoq qabul qildi. Ehtiyotkor va samimiy xizmat.",
        },
      ],
    },
    faq: {
      kicker: "Ko‘p beriladigan savollar",
      title: "Tashrifdan oldin foydali javoblar",
      subtitle:
        "Xizmat, vaqt yoki narx haqida savolingiz bormi? Smile Assistant dan so‘rang yoki qabulxonaga qo‘ng‘iroq qiling.",
      cardTitle: "Chatda so‘rash qulaymi?",
      cardText:
        "Smile Assistant narxlar, ish vaqti, manzil va shoshilinch yordam haqida 24/7 EN, RU va UZ tillarida javob beradi.",
      cardBtn: "Chatni ochish",
      items: [
        {
          id: "faq-booking",
          question: "Qabulga qanday yozilaman?",
          answer:
            "Sahifadagi istalgan «Qabulga yozilish» tugmasini bosing. Xizmat, sana, vaqt, ism va telefon raqamingizni kiriting, rozilik belgisini qo‘ying va yuboring. Qabulxona tasdiqlash uchun siz bilan bog‘lanadi.",
        },
        {
          id: "faq-prices",
          question: "Muolajadan oldin narxlar aniq aytiladimi?",
          answer:
            "Ha. Taxminiy narxlar USD da ochiq ko‘rsatilgan: ko‘rik {checkUpPrice} dan, Invisalign konsultatsiyasi esa bepul. Doktor Nitin har doim davolashdan oldin barcha variantlar va narxlarni tushuntiradi.",
        },
        {
          id: "faq-languages",
          question: "Klinikada qaysi tillarda gaplashiladi?",
          answer:
            "Qabul va onlayn yordamchi ingliz, rus va o‘zbek tillarida ishlaydi. Yuqoridagi EN | RU | UZ tugmalari orqali tilni istalgan payt almashtirishingiz mumkin.",
        },
        {
          id: "faq-cancellations",
          question: "Qabulni bekor qilish yoki ko‘chirish qanday amalga oshiriladi?",
          answer:
            "Vaqtni boshqa bemorga bera olishimiz uchun iltimos, kamida 24 soat oldin xabar bering. {phone} raqamiga qo‘ng‘iroq qiling yoki {email} manziliga yozing.",
        },
        {
          id: "faq-emergencies",
          question: "Shoshilinch tish og‘rig‘ida nima qilish kerak?",
          answer:
            "To‘satdan og‘riq, shish yoki tish singanda ish vaqtida darhol {phone} raqamiga qo‘ng‘iroq qiling. Og‘ir holatlarda (masalan, nafas olishga xalaqit beradigan shishda) darhol {emergencyNumber} raqamiga murojaat qiling.",
        },
        {
          id: "faq-demo-privacy",
          question: "Mening ma’lumotlarim qanday ishlatiladi?",
          answer:
            "So‘rovingizga javob berish uchun faqat ism, telefon raqami, xizmat turi hamda sana va vaqt olinadi. Tibbiy ma’lumotlar yoki karta raqamlarini kiritmang. Demo rejimida so‘rov haqiqiy klinikaga yuborilmaydi.",
        },
      ],
    },
    contact: {
      kicker: "Biz bilan bog‘laning",
      title: "Bizni Amir Temur shoh ko‘chasidan toping",
      lead:
        "Toshkent markazida, Amir Temur xiyoboni yaqinida qulay joylashgan; kirish qulay, kechki va shanba kungi qabullar mavjud.",
      addressLabel: "Manzil",
      gettingHereLabel: "Yetib borish",
      gettingHereValue: "Amir Temur xiyoboni metrosi (3 daq piyoda)",
      phoneLabel: "Telefon",
      emailLabel: "Email",
      bookBtn: "Qabulga yozilish",
      callBtn: "Qo‘ng‘iroq qilish",
      mapCaption: "Stillashtirilgan demo xarita · {address}",
    },
    map: {
      ariaLabel: "{clinic} joylashuvining stillashtirilgan xaritasi: {address}",
      mainRoad: "AMIR TEMUR SHOH KO‘CH.",
      crossRoad: "SHAHRISABZ / NAVOIY",
      sideRoad: "ISTIQBOL KO‘CH.",
      canalLabel: "BOG‘ VA FAVVORALAR",
      parkLabel: "Amir Temur xiyoboni",
      metroLabel: "Amir Temur metrosi",
      stationShort: "Amir Temur (3 daq)",
    },
    privacy: {
      kicker: "Maxfiylik siyosati",
      title: "Yozilish ma’lumotlaringizdan qanday foydalanamiz",
      col1Title: "Nimalar olinadi va nega",
      col1Body:
        "Smile Assistant orqali so‘rov yuborganingizda faqat <strong>ism</strong>, <strong>telefon raqami</strong>, tanlangan <strong>xizmat</strong> va <strong>sana/vaqt</strong> (hamda tanlangan til) olinadi. Bu ma’lumotlar faqat so‘rovingizga javob berish uchun ishlatiladi.",
      col2Title: "Onlayn yozmaslik kerak",
      col2Body:
        "Maxfiyligingiz uchun tibbiy tarix, alomatlar, tashxis, tug‘ilgan sana yoki to‘lov ma’lumotlarini kiritmang. Saytda reklama trekerlari <strong>ishlatilmaydi</strong>.",
      col3Title: "Klinika va saqlash muddati",
      col3BodyPrefix: "Yuridik shaxs:",
      col3EntitySuffix: "(to‘qima demo tashkilot)",
      col3RetentionLabel: "Saqlash muddati:",
      col3RetentionValue: "90 kun",
      col3ContactLabel: "Maxfiylik aloqasi:",
    },
    footer: {
      tagline: "Toshkentdagi Amir Temur shoh ko‘chasida zamonaviy va ehtiyotkor stomatologiya (Demo).",
      exploreHeading: "Bo‘limlar",
      contactHeading: "Aloqa",
      hoursHeading: "Ish vaqti",
      links: {
        treatments: "Xizmatlar va narxlar",
        dentist: "Doktor Nitin",
        whyUs: "Nega biz",
        reviews: "Demo fikrlar",
        faq: "Savollar",
        privacy: "Maxfiylik",
      },
      disclaimer:
        "{clinic} — faqat namoyish uchun yaratilgan Toshkentdagi to‘qima demo klinika. Jonli email sozlanmagan bo‘lsa, so‘rovlar demo rejimida qoladi. Haqiqiy tibbiy ma’lumotlarni kiritmang.",
      copyLabel: "Demo sayt",
    },
    chatbot: {
      name: "Smile Assistant",
      subtitle: "Onlayn · EN / RU / UZ yordamchi",
      promptBubbleText: "Yozilishda yordam kerakmi? Yozing 👋",
      privacyStrip:
        "Ism va telefon faqat yozilish uchun ishlatiladi. Tibbiy yoki karta ma’lumotlarini kiritmang.",
      launcherLabel: "Smile Assistant",
      openAria: "Smile Assistant chatini ochish",
      closeAria: "Smile Assistant chatini yopish",
      restartTitle: "Boshidan boshlash",
      restartAria: "Suhbatni boshidan boshlash",
      closeTitle: "Yopish",
      inputSrLabel: "Smile Assistant ga xabar yozing",
      sendAria: "Xabar yuborish",
      typingAria: "Smile Assistant yozmoqda",
      dismissPromptAria: "Chat eslatmasini yopish",
      emptyFeedback: "Iltimos, yuborishdan oldin xabar yozing.",
      greeting:
        "Assalomu alaykum! 👋 Men Smile Assistant man. Qabulga yozilish, USD narxlarni ko‘rish, ish vaqti va Toshkentdagi manzilimizni bilishda yordam beraman. Nima qilamiz?",
      helloReply:
        "Assalomu alaykum! 👋 Men Smile Assistant man. Yozilish, narxlar, ish vaqti yoki manzil bo‘yicha yordam bera olaman. Nima kerak edi?",
      thanksReply:
        "Arzimaydi! Yana biror yordam kerak bo‘lsa, bemalol yozing.",
      mainMenuPrompt: "Bugun yana qanday yordam bera olaman?",
      unknownReply:
        "Kechirasiz, bu savolga hozircha javob bera olmayman — men qabulga yozilish, USD narxlar, ish vaqti va klinika manzili bo‘yicha yordam beraman. Quyidagilardan birini tanlang:",
      quickReplies: {
        book: "Qabulga yozilish",
        prices: "Xizmat narxlari",
        hours: "Ish vaqti",
        location: "Klinika manzili",
        contact: "Klinika bilan aloqa",
        mainMenu: "Asosiy menyu",
        allPrices: "Barcha narxlar",
        bookEmergency: "Shoshilinch yozilish",
        bookNew: "Yangi qabulga yozilish",
        bookAnother: "Yana qabulga yozilish",
        bookTreatment: "Yozilish: {treatment}",
      },
      prices: {
        intro:
          "USD dagi taxminiy narxlarimiz. Muolaja boshlanishidan oldin har doim aniq smeta beriladi:",
        cardAria: "Xizmatlar narx ro‘yxati",
      },
      hours: {
        intro:
          "Klinikamizning ish vaqti. Ish kunlari 20:00 gacha, shanba kuni ham qabul mavjud:",
        cardAria: "Ish vaqti",
      },
      location: {
        intro:
          "{clinic} manzili: {address} — Amir Temur xiyoboni metrosidan piyoda bir necha daqiqa.",
        cardAria: "Klinika manzili",
        addressLabel: "Manzil",
        cityLabel: "Shahar",
        metroLabel: "Yaqin metro",
        metroValue: "Amir Temur (3 daq)",
      },
      contact: {
        intro:
          "Qabulxonamiz ish vaqtida ({hoursSummary}) yordam berishga tayyor. To‘g‘ridan-to‘g‘ri aloqa ma’lumotlari:",
        cardAria: "Qabulxona aloqa ma’lumotlari",
        phoneLabel: "Telefon",
        emailLabel: "Email",
      },
      emergency: {
        paragraphs: [
          "Og‘riq yoki shoshilinch holat yuz berganidan afsusdaman. Iltimos, bugunoq tez yordam va yo‘riqnoma olish uchun klinikamizga darhol qo‘ng‘iroq qiling.",
          "Muhim: men yozilish yordamchisiman va tibbiy maslahat yoki tashxis bera olmayman. Agar shish nafas olishga yoki yutishga xalaqit bersa, darhol {emergencyNumber} raqamiga qo‘ng‘iroq qiling.",
        ],
        cardAria: "Shoshilinch aloqa ma’lumotlari",
        callNowLabel: "Darhol qo‘ng‘iroq",
        outOfHoursLabel: "Og‘ir holatda",
        outOfHoursValue: "{emergencyNumber} ga qo‘ng‘iroq",
      },
      cancel: {
        intro:
          "Qabulni bekor qilish yoki ko‘chirish uchun iltimos, boshqa bemorlar uchun vaqtni bo‘shatishimiz maqsadida kamida 24 soat oldin bog‘laning.",
        cardAria: "Bekor qilish aloqasi",
        noticeLabel: "Oldindan xabar",
        noticeValue: "kamida 24 soat",
        phoneLabel: "Telefon",
      },
      treatmentDetail: {
        durationLabel: "Odatiy davomiyligi",
      },
      savedDemo: {
        noneText:
          "Maxfiylik uchun shaxsiy yozilish ma’lumotlarini brauzerda saqlamaymiz. Haqiqiy so‘rov yuborgan bo‘lsangiz, tasdiqlash raqamingizni tekshiring yoki qo‘ng‘iroq qiling.",
        pill: "Faqat demo raqam",
        refLabel: "So‘rov raqami",
        treatmentLabel: "Xizmat",
        whenLabel: "Vaqti",
        intro:
          "Ushbu sessiyadagi oxirgi demo raqamingiz (shaxsiy ma’lumotlar saqlanmaydi va haqiqiy klinikaga xabar bormagan):",
      },
      booking: {
        step1: "1/5-qadam · Xizmat",
        step2: "2/5-qadam · Sana",
        step3: "3/5-qadam · Vaqt",
        step4: "4/5-qadam · Ism",
        step5: "5/5-qadam · Telefon",
        editStepTreatment: "Xizmatni o‘zgartirish",
        editStepDate: "Sanani o‘zgartirish",
        editStepTime: "Vaqtni o‘zgartirish",
        editStepName: "Ismni o‘zgartirish",
        editStepPhone: "Telefonni o‘zgartirish",
        editStepSummary: "Tekshirish, rozilik va yuborish",
        askTreatment: "Qaysi xizmatga yozilmoqchisiz?",
        preselectedDate:
          "Ajoyib tanlov — «{treatment}» ({price}) tanlandi. Qaysi sana sizga qulay?",
        askDate:
          "Qulay sanani tanlang (dushanbadan shanbagacha ishlaymiz):",
        datePickerLabel: "Yoki boshqa sanani tanlang ({maxDays} kungacha oldindan)",
        dateSelectBtn: "Tanlash",
        dateErrEmpty: "Iltimos, avval sanani tanlang.",
        dateErrPast: "Iltimos, bugungi yoki kelasi sanani tanlang.",
        dateErrMax: "Iltimos, keyingi {maxDays} kun ichidan sana tanlang.",
        dateErrSunday: "Yakshanba kuni yopiqmiz. Dushanbadan shanbagacha tanlang.",
        saturdayTimeChanged:
          "Shanba kuni 17:00 gacha ishlaymiz — iltimos, boshqa vaqt tanlang:",
        askTime: "{date} kuni qaysi vaqt sizga qulay?",
        askName: "Ism va familiyangizni kiriting:",
        invalidName:
          "Iltimos, to‘liq ismingizni kiriting (2–80 belgi).",
        askPhone:
          "Rahmat, {name}. Siz bilan bog‘lanish uchun qulay telefon raqamingiz qaysi? (Tibbiy ma’lumotlarni yozmang.)",
        invalidPhone:
          "Telefon raqami noto‘g‘ri ko‘rinadi. Iltimos, 9–15 ta raqam kiriting (masalan: {phoneExample}).",
        cancelEdit: "Bekor qilish",
        summaryIntro:
          "Ma’lumotlaringizni tekshiring, quyidagi rozilik belgisini qo‘ying va so‘rovni yuboring:",
        summaryTitle: "So‘rov xulosasi",
        summaryAria: "So‘rov xulosasi",
        labels: {
          treatment: "Xizmat",
          price: "Taxminiy narx",
          date: "Sana",
          time: "Vaqt",
          name: "Ism",
          phone: "Telefon",
        },
        consentText:
          "Ushbu qabul so‘rovi bo‘yicha klinika men bilan bog‘lanishi hamda yozilish maqsadida ismim va telefon raqamimni qayta ishlashiga roziman.",
        privacyLink: "Maxfiylik siyosati",
        consentRequired:
          "Iltimos, so‘rovni yuborishdan oldin yuqoridagi rozilik katakchasini belgilang.",
        confirmBtn: "Tasdiqlash va yuborish",
        confirmUserMsg: "Tasdiqlash va yuborish",
        editBtn: "O‘zgartirish",
        editUserMsg: "O‘zgartirish",
        startOverBtn: "Boshidan boshlash",
        startOverUserMsg: "Boshidan boshlash",
        editPickPrompt: "Qaysi ma’lumotni o‘zgartirmoqchisiz?",
        editFields: {
          treatment: "Xizmat",
          date: "Sana",
          time: "Vaqt",
          name: "Ism va familiya",
          phone: "Telefon",
          back: "Xulosaga qaytish",
        },
        sending: "So‘rov yuborilmoqda…",
        retryBtn: "Qayta urinish",
        demoPill: "Demo rejim · Klinikaga yuborilmadi",
        demoRefLabel: "Demo raqam: {ref}",
        demoConfirm1:
          "Demo rejim: rahmat, {name}. «{treatment}» ({date}, {time}) bo‘yicha so‘rovingiz tekshiruvdan o‘tdi (demo raqam: {ref}).",
        demoConfirm2:
          "Muhim: jonli klinika email sozlamalari ulanmaganligi sababli sayt demo rejimida ishlayapti. Haqiqiy klinikaga xabar bormadi va ismingiz hamda telefoningiz saqlanmadi.",
        realTitle: "Klinikaga yuborildi",
        realRefLabel: "Raqam: {ref}",
        realConfirm:
          "Rahmat, {name}. «{treatment}» ({date}, {time}) bo‘yicha so‘rovingiz klinikaga yuborildi. Tasdiqlash uchun tez orada siz bilan bog‘lanishadi. Raqamingiz: {ref}.",
        errGeneric:
          "Hozircha so‘rovni yuborib bo‘lmadi. Qayta urinib ko‘ring yoki {phone} raqamiga qo‘ng‘iroq qiling.",
        errNetwork:
          "Yozilish xizmati bilan bog‘lanib bo‘lmadi. Internetingizni tekshirib «Qayta urinish» tugmasini bosing — ma’lumotlaringiz saqlanib turibdi.",
        errRateLimit:
          "Juda ko‘p so‘rov yuborildi. Bir necha daqiqa kuting yoki {phone} raqamiga qo‘ng‘iroq qiling.",
        errUnavailable:
          "Onlayn xabarnomalar vaqtincha ishlamayapti. Iltimos, {phone} raqamiga qo‘ng‘iroq qiling.",
        callUsPrefix: "Qo‘ng‘iroq qiling:",
        placeholders: {
          idle: "Narx, ish vaqti yoki yozilish…",
          book_name: "Ism va familiyangiz…",
          book_phone: "masalan {phoneExample}",
          book_date: "Sana tanlang yoki savol bering…",
          book_time: "Vaqtni tanlang…",
          book_treatment: "Xizmatni tanlang…",
          book_summary: "Rozilik belgisini qo‘yib tasdiqlang…",
        },
      },
    },
  },
};
