# Bright Smile Dental — Sales Demo Website + Smile Assistant

A fast, zero-backend demo website for a fictional London dental clinic (**Bright Smile Dental**) featuring a built-in rule-based chatbot (**Smile Assistant**) with a full step-by-step appointment booking flow.

> **Demo disclaimer:** Bright Smile Dental is a fictional clinic created for sales demonstrations only. Bookings are stored locally in the visitor's browser (`localStorage`) and are never transmitted to any server.

## Quick start (run locally)

No Node.js, npm, build step, or API key is required.

### Option 1 — Open directly
Double-click `index.html` to open it in any modern browser.

### Option 2 — Serve locally with Python (recommended)
```powershell
cd C:\Users\Home\.gemini\antigravity\scratch\bright-smile-dental
python -m http.server 8080
```
Then visit `http://localhost:8080` in your browser.

## Customising for a real dental clinic

Open **`js/config.js`** — it is the single central configuration file controlling the entire website and chatbot:

| What you want to change | Key in `js/config.js` |
| --- | --- |
| Clinic name & tagline | `clinic.name`, `clinic.shortName`, `clinic.tagline` |
| Address & station | `clinic.addressLine1`, `clinic.addressLine2`, `clinic.fullAddress`, `clinic.nearestStation` |
| Phone number | `clinic.phoneDisplay`, `clinic.phoneHref` |
| Email address | `clinic.email`, `clinic.emailHref` |
| Opening hours & booking slots | `hours.rows`, `hours.weekdaySlots`, `hours.saturdaySlots` |
| Treatments & prices | `treatments` array (each item also powers the chatbot & keywords) |
| Patient reviews & FAQs | `reviews`, `faqs` |
| Chatbot name & greeting | `chatbot.name`, `chatbot.greeting`, `chatbot.quickReplies` |

> Tip: When changing the clinic phone or email, remember to also update the text in `faqs` (`faq-cancellations` and `faq-emergencies`) inside `js/config.js`.

## Project structure

```text
bright-smile-dental/
├── index.html          # Semantic HTML5 layout & Smile Assistant widget markup
├── css/
│   ├── styles.css      # Design tokens, sections, responsive layout & animations
│   └── chatbot.css     # Floating launcher, prompt bubble, chat drawer & mobile fullscreen
├── js/
│   ├── config.js       # SINGLE CENTRAL CONFIG FILE (edit this to rebrand)
│   ├── icons.js        # Inline SVG icons, logo mark & stylised Camden map
│   ├── chatbot.js      # Smile Assistant engine (intents, booking FSM, localStorage)
│   └── app.js          # Hydrates sections from config.js & binds CTAs / FAQ / nav
└── README.md
```

## Deploying online (free & fast)

- **Netlify Drop:** Drag and drop the `bright-smile-dental` folder onto https://app.netlify.com/drop
- **Vercel:** Run `vercel` inside the folder, or import the folder via a GitHub repository (Framework Preset: **Other**, no build command, Output Directory: `.`).
- **GitHub Pages:** Push the files to a GitHub repo and enable **Settings → Pages → Deploy from branch (`main` / root)**.
