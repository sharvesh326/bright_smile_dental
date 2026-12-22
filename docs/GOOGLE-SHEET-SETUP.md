# Optional Google Sheet Booking Log — Step-by-Step Setup

This guide is written for non-coders. Setting this up takes about **5 minutes** and lets every new booking request automatically appear as a new row in a Google Sheet alongside the clinic email.

> **Important:** The Google Sheet holds patient names and phone numbers. Restrict sharing of the Google Sheet strictly to authorised clinic staff only.

## 1. Create a new Google Sheet
1. Go to [sheets.new](https://sheets.new) while signed into your clinic/work Google account.
2. Name the spreadsheet something clear, e.g. **Bright Smile Dental — Booking Requests**.

## 2. Open Apps Script
1. In the top menu, click **Extensions → Apps Script**.
2. Delete the placeholder `function myFunction() {}` code.

## 3. Paste the ready-made script
1. Open [`docs/google-sheet-apps-script.gs`](./google-sheet-apps-script.gs).
2. Copy everything in that file and paste it into the Apps Script editor.
3. Click the **Save** icon (or `Ctrl + S`).

## 4. Set your secret password & notification email
1. Generate a long random secret (at least 24 random letters/numbers). For example, use a password manager or generator.
2. In Apps Script, click **Project Settings** (the gear icon on the left).
3. Scroll down to **Script Properties** → click **Add script property** twice to add:
   - **Property:** `BOOKING_WEBHOOK_SECRET` → **Value:** *(paste your long random secret)*
   - **Property:** `NOTIFY_EMAIL` → **Value:** `clinic@example.com` *(optional — sends a free email alert via Google MailApp with zero domain setup!)*
4. Click **Save script properties**.

*(Optional but recommended)* Back in the **Editor** tab:
1. Pick **`setupSheet`** from the top function dropdown and click **Run** once → approve permissions (creates the **Bookings** tab with formatted column headings).
2. Pick **`testNotificationEmail`** and click **Run** once → approve email permission and confirm `clinic@example.com` receives a test email (`BSD-TEST-0001`).

## 5. Deploy as a Web App
1. Click **Deploy → New deployment** (blue button, top right).
2. Click the gear icon next to **Select type** → choose **Web app**.
3. Fill in:
   - **Description:** `Clinic Booking Webhook`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone` *(required so Vercel's server can POST to it; the shared secret protects it from unauthorised posts)*
4. Click **Deploy** and complete the Google authorization prompt (if Google shows an "unverified app" screen for your own script, click **Advanced → Go to ... (unsafe)** → **Allow**).
5. Copy the **Web app URL** (it ends in `/exec`).

## 6. Add the Environment Variables in Vercel
1. Open your project in the [Vercel Dashboard](https://vercel.com/dashboard).
2. Go to **Settings → Environment Variables**.
3. Add these two variables (for **Production** and optionally Preview):
   - **`BOOKING_WEBHOOK_SECRET`** = *(the exact same secret you entered in Step 4)*
   - **`BOOKING_WEBHOOK_URL`** = *(your Web app URL **with `?secret=YOUR_SECRET` added to the end**)*

   Example format:
   ```text
   https://script.google.com/macros/s/AKfycb.../exec?secret=YOUR_LONG_RANDOM_SECRET
   ```
   *(Why add `?secret=`? Google Apps Script Web Apps do not expose custom HTTP headers like `X-Booking-Secret` inside `doPost(e)`. For Zapier, Make, or custom CRM webhooks, our backend also sends the `X-Booking-Secret` header automatically.)*
4. Click **Save**.

## 7. Redeploy & Test
1. In Vercel, go to **Deployments** → open the latest deployment → click **⋯ → Redeploy** so the new environment variables take effect.
2. Submit a test booking through Smile Assistant on your live site (using your own name and test phone number).
3. Open your Google Sheet → check the **Bookings** tab. A new row should appear with:
   - `Received At`
   - `Reference`
   - `Patient Name`
   - `Phone`
   - `Treatment`
   - `Preferred Date`
   - `Preferred Time`
   - `Language` (`EN`, `RU`, or `UZ`)
   - `Source` (`website-chatbot`)
   - `Status` (`New`)
4. If `NOTIFY_EMAIL` is set, the clinic (`clinic@example.com`) will also receive a clean booking email directly from your Google account (with a clickable `Call patient` link).

*(Tip: Click **Share** on the Google Sheet and add `clinic@example.com` so clinic staff can view and update the `Status` column from `New` to `Confirmed`.)*

## Troubleshooting
- **No row appears:** Check that **Who has access** is set to **Anyone**, that you used the **`/exec`** URL (not `/dev`), and that `BOOKING_WEBHOOK_SECRET` matches character-for-character.
- **Wrong column names:** The script creates the header row only when the `Bookings` sheet is completely empty. Delete any blank stray rows and re-run `setupSheet`.
- **Changed code later?** In Apps Script, create a **New deployment** or click **Manage deployments → Edit → New version → Deploy** so changes take effect.
