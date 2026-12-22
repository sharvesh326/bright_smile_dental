# Bright Smile Dental — Booking Backend Setup Guide

This guide explains how the live booking backend works and how a non-coder can connect real clinic emails (via **Resend**) and an optional **Google Sheet** in minutes.

> **Important Responsibility Notice:** The dental clinic using this website is legally responsible for confirming every appointment request with the patient, publishing accurate legal/privacy details, and handling patient personal data lawfully under UK GDPR / EU GDPR (and local healthcare privacy rules).

---

## 1. How the Booking Flow Works (in Simple Words)

1. A visitor chats with **Smile Assistant** and chooses a treatment, date, time, name, and phone number.
2. Before sending, they tick a **consent box** agreeing that the clinic may contact them about the appointment request.
3. Smile Assistant sends the request securely to **`POST /api/bookings`** running on Vercel's server.
4. The server checks everything again (valid treatment, open day, within 90 days, allowed time slot, valid phone number, consent ticked, hidden spam trap, rate limit, and duplicate-click protection).
5. **If email settings are NOT added yet:** the backend runs in **Demo Mode** — it validates everything and returns a demo reference (e.g. `BSD-DEMO-2026-1234`), telling the visitor clearly that **no real clinic was notified**.
6. **If email settings ARE added:** the backend generates a real booking reference (e.g. `BSD-2026-4821`), emails the clinic reception team via **Resend**, optionally logs a row to **Google Sheets**, and only shows *"sent to the clinic"* after the notification actually succeeds.

No API keys, passwords, or secrets ever exist in the frontend website or GitHub.

---

## 2. Required Accounts

- **Vercel** (free Hobby plan works) — hosts the website and the `/api/bookings` serverless endpoint.
- **Resend** (free tier works for low clinic volume) — sends booking request emails reliably to the clinic inbox.
- **Google account** *(optional)* — only needed if you want bookings automatically saved into a Google Sheet.

---

## 3. Verify a Sending Domain in Resend (DNS Records)

To stop booking emails from landing in spam, you must verify a domain you own in Resend:

1. Create an account at [resend.com](https://resend.com).
2. In the left menu, click **Domains → Add Domain**.
3. Enter your domain (e.g. `brightsmiledental.co.uk` or a subdomain like `mail.brightsmiledental.co.uk`).
4. Resend displays a short list of DNS records (**DKIM**, **SPF**, and **MX / Return-Path**).
5. Log in to your domain registrar (GoDaddy, Namecheap, Cloudflare, Ionos, etc.) → open **DNS Management** → add each record exactly as Resend shows it.
6. Return to Resend and click **Verify DNS Records**. Verification typically takes 5–30 minutes (occasionally up to 24 hours).
7. Once verified, go to **API Keys → Create API Key**, give it a name like `Bright Smile Vercel Bookings`, pick **Sending access**, and copy the key (starts with `re_`). **You will only see it once.**

*(During quick testing before your domain is verified, Resend lets you send test emails from `onboarding@resend.dev` to your own Resend account email only.)*

---

## 4. Exact Vercel Environment Variables to Add

In **Vercel Dashboard → Your Project → Settings → Environment Variables**, add:

| Variable Name | Required? | Example Value | Purpose |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | For real emails | `re_xxxxxxxxx` | Authenticates with Resend (secret!) |
| `BOOKING_FROM_EMAIL` | For real emails | `appointments@your-verified-domain.com` | Verified sender address in Resend |
| `CLINIC_BOOKING_EMAIL` | For real emails | `reception@your-clinic.com` | Clinic inbox that receives requests |
| `CLINIC_NAME` | Recommended | `Bright Smile Dental` | Displayed in the email header |
| `BOOKING_WEBHOOK_URL` | Optional | `https://script.google.com/macros/s/.../exec?secret=...` | Google Sheets or CRM webhook URL |
| `BOOKING_WEBHOOK_SECRET` | Optional | `a-long-random-secret` | Shared secret sent in `X-Booking-Secret` header |
| `BOOKING_WEBHOOK_PRIMARY` | Optional | `false` | Leave `false` unless webhook should count as primary when email fails |
| `FORCE_DEMO_MODE` | Optional | `false` | Set to `true` to keep a live preview site in demo mode |

For the optional Google Sheet setup, follow [`docs/GOOGLE-SHEET-SETUP.md`](./docs/GOOGLE-SHEET-SETUP.md).

---

## 5. How to Redeploy After Adding Environment Variables

Vercel only applies new or edited environment variables to **new** deployments:

1. In Vercel, click the **Deployments** tab.
2. Click **⋯** next to your latest production deployment → **Redeploy**.
3. Wait ~10–30 seconds until status shows **Ready**.

---

## 6. How to Test a Booking Safely

1. Open your live site URL in a browser.
2. Click **Book appointment** → choose a treatment, a valid Monday–Saturday date (not Sunday), and a time.
3. Enter your own name and test phone number.
4. Confirm the **consent checkbox** is unchecked and the **Confirm & send request** button is disabled until ticked.
5. Tick the consent checkbox → click **Confirm & send request**.
6. Verify:
   - Before Resend env vars are set: Smile Assistant shows a **Demo Mode** notice and a `BSD-DEMO-2026-XXXX` reference.
   - After Resend env vars are set: You see a `BSD-2026-XXXX` reference, the email arrives at `CLINIC_BOOKING_EMAIL` with subject `New appointment request — [Treatment] — [Reference]`, and (if enabled) a row appears in Google Sheets with Status `New`.
7. Remember: **do not enter real patient medical details** during testing.

---

## 7. Customising for a New Clinic Client

Edit **`js/config.js`** — both the website, chatbot, AND `/api/bookings` validation read from this single file:

- Clinic name, phone, email, address, timezone (`Europe/London`, `Europe/Dublin`, `Europe/Berlin`, etc.)
- Treatments & prices (`treatments`)
- Allowed booking time slots (`hours.weekdaySlots`, `hours.saturdaySlots`, `hours.closedDaysOfWeek`)
- Privacy TODO fields (`legalBusinessName`, `privacyContactEmail`, `dataRetentionPeriod`, `dataControllerSummary`)

Then update the environment variables in Vercel (`CLINIC_NAME`, `CLINIC_BOOKING_EMAIL`, `BOOKING_FROM_EMAIL`, `RESEND_API_KEY`) and redeploy.

---

## 8. Troubleshooting: Spam or Failed Bookings

- **Emails go to spam:** Confirm your Resend domain shows **Verified** for both **SPF** and **DKIM**, and consider adding a basic **DMARC** TXT record (`_dmarc` → `v=DMARC1; p=none;`) on your domain DNS.
- **Booking returns an error / “couldn’t send”:**
  1. Check **Vercel → Logs** and filter for `booking-api` (logs never include patient names or phone numbers — only safe event codes like `email_config_incomplete` or `booking_notification_failed` and HTTP status codes).
  2. Double-check `RESEND_API_KEY` has no extra spaces, `BOOKING_FROM_EMAIL` uses your verified domain, and all 3 email variables are set for the **Production** environment.
  3. Remember: if email succeeds but the optional Google Sheet webhook fails, the patient still sees success and a `webhook_failed` warning appears safely in Vercel logs.
- **Rate limit / duplicate clicks:** Double-clicks are blocked in both the browser and the server via `idempotencyKey`.

---

## 9. Security & Privacy Notes

- **Never share API keys** in email, chat, screenshots, or frontend JS files.
- **Never commit `.env` files** to GitHub (`.gitignore` already ignores `.env*`). Only `.env.example` contains placeholders.
- **Rotate keys immediately** if you ever think a Resend API key or webhook secret was leaked: delete the old key in Resend, generate a new one, update Vercel, and redeploy.
- **Serverless rate limiting caveat:** The built-in rate limiter and idempotency cache in `api/bookings.js` run in memory per serverless instance. Because Vercel can start fresh or parallel instances, in-memory limits are best-effort only. For strict distributed rate limiting and cross-instance idempotency on busy clinics, wire up **Upstash Redis** using the marked helper hooks in `api/bookings.js`.
- **Optional monitoring:** On Vercel Pro/Enterprise with Observability Plus, you can optionally install `@vercel/functions` and add `metric()` calls inside `api/bookings.js`.
