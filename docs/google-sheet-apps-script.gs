/**
 * ============================================================================
 * BRIGHT SMILE DENTAL — GOOGLE SHEETS BOOKING WEBHOOK (Apps Script)
 * ============================================================================
 * Paste this entire file into Extensions -> Apps Script in your Google Sheet.
 *
 * IMPORTANT SETUP STEP:
 * 1. Go to Project Settings (gear icon) -> Script Properties.
 * 2. Add these properties:
 *    - BOOKING_WEBHOOK_SECRET : a long random secret (same as Vercel env var)
 *    - NOTIFY_EMAIL           : (optional) email to notify, e.g. clinic@example.com
 * 3. Run `setupSheet` once from the editor to create the "Bookings" tab and
 *    approve spreadsheet (and email, if NOTIFY_EMAIL is set) permissions.
 * 4. Deploy -> New deployment -> Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL and add `?secret=YOUR_SECRET` to the end of the URL
 *    when pasting it into Vercel as `BOOKING_WEBHOOK_URL`.
 *
 * Why `?secret=`? Google Apps Script Web Apps do not expose custom HTTP
 * headers (like `X-Booking-Secret`) to `doPost(e)`. Our Vercel API sends BOTH:
 *  - `X-Booking-Secret` header (for standard CRM/Zapier/Make webhooks)
 *  - the query string included in `BOOKING_WEBHOOK_URL` (for Apps Script).
 */

var SHEET_NAME = "Bookings";
var HEADER_ROW = [
  "Received At",
  "Reference",
  "Patient Name",
  "Phone",
  "Treatment",
  "Preferred Date",
  "Preferred Time",
  "Language",
  "Source",
  "Status",
];

var LANGUAGE_LABELS = {
  en: "English (EN)",
  ru: "Russian (RU)",
  uz: "Uzbek (UZ)",
};

function constantTimeEquals(a, b) {
  a = String(a || "");
  b = String(b || "");
  if (a.length !== b.length) return false;
  var mismatch = 0;
  for (var i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Prevent spreadsheet formula injection if a user starts text with =, +, -, or @
 */
function safeCell(value) {
  var str = String(value == null ? "" : value).trim();
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanHeader(value) {
  return String(value == null ? "" : value).replace(/[\r\n]+/g, " ").trim();
}

function sendBookingEmail(notifyEmail, data) {
  var clinicName = cleanHeader(data.clinicName || "Bright Smile Dental");
  var ref = cleanHeader(data.reference || "");
  var treatment = cleanHeader(data.treatment || "");
  var fullName = cleanHeader(data.fullName || "");
  var phone = cleanHeader(data.phone || "");
  var telHref = "tel:" + phone.replace(/[^\d+]/g, "");
  var langCode = String(data.language || "en").toLowerCase();
  var langLabel = LANGUAGE_LABELS[langCode] || "English (EN)";
  var prefDate = cleanHeader(data.preferredDate || "");
  var prefTime = cleanHeader(data.preferredTime || "");
  var receivedAt = cleanHeader(data.receivedAt || "");

  var subject = "New appointment request — " + treatment + " — " + ref;
  var textBody = [
    "New appointment request — " + clinicName,
    "",
    "Reference: " + ref,
    "Patient name: " + fullName,
    "Phone: " + phone,
    "Treatment: " + treatment,
    "Preferred date: " + prefDate,
    "Preferred time: " + prefTime,
    "Language: " + langLabel,
    "Source: Website chatbot",
    "Received at: " + receivedAt,
    "",
    "This is an appointment request, not a confirmed appointment. Please contact the patient to confirm.",
  ].join("\n");

  var htmlBody =
    '<div style="font-family:Arial,sans-serif;max-width:540px;color:#0b242b;line-height:1.5;">' +
    '<div style="background:#0d414f;color:#fff;padding:18px 20px;border-radius:12px 12px 0 0;">' +
    '<div style="font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:#a8eee0;">' + escapeHtml(clinicName) + '</div>' +
    '<h2 style="margin:4px 0 0;font-size:19px;">New appointment request</h2>' +
    '<div style="margin-top:6px;font-size:13px;opacity:0.9;">Ref: ' + escapeHtml(ref) + '</div>' +
    '</div>' +
    '<div style="border:1px solid #dfe9e6;border-top:0;padding:18px 20px;border-radius:0 0 12px 12px;">' +
    '<p style="margin:0 0 12px;padding:10px 12px;background:#fef5e7;border:1px solid #f3d29b;border-radius:8px;font-size:13px;color:#78350f;">' +
    '<strong>Action needed:</strong> This is an appointment request, not a confirmed appointment. Please call the patient to confirm.</p>' +
    '<table style="width:100%;border-collapse:collapse;font-size:14px;">' +
    '<tr><td style="padding:7px 0;color:#4b6369;width:38%;border-bottom:1px solid #edf3f1;">Patient name</td><td style="padding:7px 0;font-weight:600;border-bottom:1px solid #edf3f1;">' + escapeHtml(fullName) + '</td></tr>' +
    '<tr><td style="padding:7px 0;color:#4b6369;border-bottom:1px solid #edf3f1;">Phone</td><td style="padding:7px 0;font-weight:700;border-bottom:1px solid #edf3f1;"><a href="' + escapeHtml(telHref) + '" style="color:#0d414f;">' + escapeHtml(phone) + '</a></td></tr>' +
    '<tr><td style="padding:7px 0;color:#4b6369;border-bottom:1px solid #edf3f1;">Treatment</td><td style="padding:7px 0;border-bottom:1px solid #edf3f1;">' + escapeHtml(treatment) + '</td></tr>' +
    '<tr><td style="padding:7px 0;color:#4b6369;border-bottom:1px solid #edf3f1;">Preferred date</td><td style="padding:7px 0;border-bottom:1px solid #edf3f1;">' + escapeHtml(prefDate) + '</td></tr>' +
    '<tr><td style="padding:7px 0;color:#4b6369;border-bottom:1px solid #edf3f1;">Preferred time</td><td style="padding:7px 0;border-bottom:1px solid #edf3f1;">' + escapeHtml(prefTime) + '</td></tr>' +
    '<tr><td style="padding:7px 0;color:#4b6369;border-bottom:1px solid #edf3f1;">Language</td><td style="padding:7px 0;border-bottom:1px solid #edf3f1;">' + escapeHtml(langLabel) + '</td></tr>' +
    '<tr><td style="padding:7px 0;color:#4b6369;">Received at</td><td style="padding:7px 0;">' + escapeHtml(receivedAt) + '</td></tr>' +
    '</table>' +
    '<div style="margin-top:16px;"><a href="' + escapeHtml(telHref) + '" style="display:inline-block;padding:10px 18px;border-radius:999px;background:#0d414f;color:#fff;text-decoration:none;font-weight:600;font-size:14px;">Call patient</a></div>' +
    '</div></div>';

  MailApp.sendEmail({
    to: notifyEmail,
    subject: subject,
    body: textBody,
    htmlBody: htmlBody,
  });
}

function getOrCreateBookingsSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADER_ROW);
    var headerRange = sheet.getRange(1, 1, 1, HEADER_ROW.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#0D414F");
    headerRange.setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  var data = null;
  var notifyEmail = "";
  try {
    lock.waitLock(10000);

    var props = PropertiesService.getScriptProperties();
    var expectedSecret = props.getProperty("BOOKING_WEBHOOK_SECRET");
    notifyEmail = String(props.getProperty("NOTIFY_EMAIL") || "").trim();

    if (!expectedSecret) {
      return jsonResponse({ ok: false, error: "Webhook secret is not configured in Script Properties." });
    }

    // Apps Script exposes query parameters on e.parameter (not custom HTTP headers).
    var providedSecret = (e && e.parameter && e.parameter.secret) ? String(e.parameter.secret) : "";
    if (!constantTimeEquals(providedSecret, expectedSecret)) {
      return jsonResponse({ ok: false, error: "Unauthorized" });
    }

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Missing JSON body" });
    }

    data = JSON.parse(e.postData.contents);
    var sheet = getOrCreateBookingsSheet();

    var row = [
      safeCell(data.receivedAt || new Date().toISOString()),
      safeCell(data.reference),
      safeCell(data.fullName),
      safeCell(data.phone),
      safeCell(data.treatment),
      safeCell(data.preferredDate),
      safeCell(data.preferredTime),
      safeCell(String(data.language || "en").toUpperCase()),
      safeCell(data.source || "website-chatbot"),
      "New",
    ];

    sheet.appendRow(row);
  } catch (err) {
    return jsonResponse({ ok: false, error: "Could not save booking row." });
  } finally {
    try { lock.releaseLock(); } catch (_ignore) {}
  }

  // Send optional email AFTER releasing the sheet lock (uses free Google MailApp).
  var emailSent = false;
  if (notifyEmail) {
    try {
      sendBookingEmail(notifyEmail, data);
      emailSent = true;
    } catch (_emailErr) {
      emailSent = false;
    }
  }

  return jsonResponse({
    ok: true,
    reference: String((data && data.reference) || ""),
    status: "New",
    emailSent: emailSent,
  });
}

/**
 * Simple manual test helper — run from the Apps Script editor dropdown to
 * confirm the "Bookings" tab and header columns are created cleanly.
 */
function setupSheet() {
  getOrCreateBookingsSheet();
}

/**
 * Run once from the Apps Script editor dropdown to approve email permission
 * and send yourself a safe dummy test email to NOTIFY_EMAIL.
 */
function testNotificationEmail() {
  var notifyEmail = String(PropertiesService.getScriptProperties().getProperty("NOTIFY_EMAIL") || "").trim();
  if (!notifyEmail) {
    throw new Error("Add NOTIFY_EMAIL in Project Settings -> Script Properties first.");
  }
  sendBookingEmail(notifyEmail, {
    clinicName: "Bright Smile Dental",
    reference: "BSD-TEST-0001",
    fullName: "Demo Test Patient",
    phone: "+998 90 123 45 67",
    treatment: "Dental check-up",
    preferredDate: "2026-12-26",
    preferredTime: "9:00 AM",
    language: "en",
    receivedAt: new Date().toISOString(),
  });
}
