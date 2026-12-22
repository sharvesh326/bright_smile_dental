Object.assign(window.CLINIC_I18N.en, {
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
});
