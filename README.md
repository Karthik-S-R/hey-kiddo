# Hey Kiddo

**Hey Kiddo** is an installable Progressive Web App (PWA) voice companion and real-time Trusted Contact SOS bridge designed for Indian senior citizens and non-tech-savvy adults.

It runs end-to-end out of the box with **zero `.env` file** and **zero API keys** (`Running in Local Offline Shield Mode (API Key Optional)`).

---

## Quick Start with Docker (Recommended)

```bash
docker compose up
```

Then open **http://localhost:3000** in your browser. No `.env` file or manual setup is required.

---

## Local Node.js Setup

Requires **Node.js 18+** (`npm install` uses only Express):

```bash
npm install
npm start
```

Open **http://localhost:3000**.

---

## Key Features

- **Zero-Key Local 6-Language Scam Intelligence Engine (`engine/scamEngine.js`):**
  - Supports **English (`en-IN`)**, **Hindi (`hi-IN`)**, **Kannada (`kn-IN`)**, **Tamil (`ta-IN`)**, **Telugu (`te-IN`)**, and **Malayalam (`ml-IN`)**, including natural Indian code-switching (Hinglish, Kanglish, Tanglish, Tenglish).
  - Regional wake phrases: *Hey Kiddo*, *Suno Baccha*, *Nodu Putta*, *Paaru Kannu*, *Choodu Bangaram*, and *Kelkku Ponnu*.
- **All 7 Core Indian Scenarios + Phishing Link Detection:**
  1. Doorstep Fake Delivery Cancellation OTP (**High Risk** — triggers SOS)
  2. "Digital Arrest" / Fake Police-CBI Video Call (**Critical Alert** — triggers SOS)
  3. Bank KYC / Pension Account Freeze Urgency Call (**High Risk** — triggers SOS)
  4. Electricity / Gas Cut + AnyDesk / QuickSupport Screen-Share Trap (**High Risk** — triggers SOS)
  5. Wrong UPI Transfer / "Scan QR & Enter PIN to Receive Money" (**High Risk** — triggers SOS)
  6. Fake Relative / AI Voice Clone Hospital Emergency (**High Risk** — triggers SOS)
  7. Genuine Medicine Delivery 4-Digit Delivery PIN (**Safe with Caution** — reassures without false-alarm SOS)
- **Dual-View Split-Screen Experience:**
  - **Left Panel:** Mobile PWA elder frame with giant `56px+` tap targets, `18px+` high-contrast warm paper typography, Web Speech voice capture/playback (with `en-IN` / `hi-IN` TTS fallback), zero-paste `getDisplayMedia` screen preview + 3 clickable SMS/WhatsApp cards, and 7 one-tap scenario chips.
  - **Right Panel:** Live Trusted Contact SOS Dashboard synced over Server-Sent Events (`/api/sos/stream`) with instant alert cards and a **"Call Elder Back Now"** interactive call overlay.

---

## Optional Cloud Enhancement

Copy `.env.example` to `.env` only if you want optional Gemini polishing on top of the local engine:

```env
PORT=3000
GEMINI_API_KEY=your_optional_gemini_key_here
OPENAI_API_KEY=your_optional_openai_key_here
```

Hey Kiddo never requires any external key to boot, analyze scams, speak guidance, or send Trusted Contact SOS alerts.
