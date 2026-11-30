# Product Requirements Document (PRD): Hey Kiddo

**Event:** Scaler Voice-First Hackathon Round 2  
**Theme:** Everyday access for all  
**Product Name:** Hey Kiddo  

---

## 1. Executive Summary & Core Purpose

**Hey Kiddo** is a mobile-first, installable Progressive Web App (PWA) voice companion designed for Indian senior citizens and non-tech-savvy adults. It acts as an always-calm, trustworthy younger companion in their pocket that protects them in real time from OTP, UPI PIN, KYC freeze, screen-sharing, digital arrest, and malicious link scams—and immediately alerts a human Trusted Contact whenever a scam is detected.

The entire experience runs out of the box with zero API keys required (`Running in Local Offline Shield Mode (API Key Optional)`), ensuring zero setup friction for families, community volunteers, and hackathon evaluators.

---

## 2. Target Users & Inclusive Persona Support

1. **Primary User (The Elder / Non-Tech-Savvy Adult):**
   - Faces high-stress phone calls, WhatsApp messages, and doorstep requests involving OTPs, UPI PINs, urgent utility disconnections, or fake authority threats.
   - Needs large text (`18px+`), high-contrast warm visuals, big (`56px+`) tap targets, and warm, jargon-free spoken guidance in their native Indian language.
2. **Secondary User (The Trusted Contact):**
   - Selected in a quick 10-second onboarding selector so elders without children are equally supported:
     - **Child** (Son / Daughter)
     - **Younger Relative** (Niece / Nephew / Grandchild)
     - **Trusted Neighbor**
     - **Community Guardian**
   - Receives instant real-time SOS alerts when a High Risk or Critical Alert scam is detected, with context and a one-tap callback action.

---

## 3. Technical Architecture & Stack

- **Runtime & Server:** Single-container **Node.js + Express** server listening on port `3000`.
- **Frontend:** Installable PWA (`manifest.json` + Service Worker for offline shell/assets + responsive mobile frame & desktop split-screen demo wrapper).
- **Scam Intelligence Engine:** Local **6-language Indian Scam Intelligence Engine** running in-process on the backend (with optional Gemini/OpenAI key support via `.env.example`, never required for startup).
- **Voice Input & Output:** Browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition` + `speechSynthesis`) with graceful fallback to Indian English (`en-IN`) or Hindi (`hi-IN`) voices when a specific regional OS voice is unavailable.
- **Screen / Message Scanning:** Browser `getDisplayMedia` capture support plus interactive clickable WhatsApp/SMS message cards for zero-paste testing.
- **Containerization:** `Dockerfile` + `docker-compose.yml` so `docker compose up` boots the complete application cleanly at `http://localhost:3000`.

---

## 4. Dual-View Split-Screen Layout (Desktop / Docker Demo View)

On desktop viewports (and during Docker evaluation), the UI presents a synchronized dual-panel workspace; on mobile screens, the elder-facing PWA fills the viewport cleanly.

### 4.1 Left Panel — Mobile PWA Frame (Elder Companion)

1. **Status & Header:**
   - Branded consistently as **Hey Kiddo** with the clear badge: `Running in Local Offline Shield Mode (API Key Optional)`.
2. **Giant Top Language Pill Bar (6 Indian Languages & Warm Wake Phrases):**
   Each pill (`56px+` tap target) switches UI labels, spoken guidance, and scam-verdict localization immediately:
   1. **English (India)** (`en-IN`) — *"Hey Kiddo"*
   2. **Hindi** (`hi-IN`) — *"Suno Baccha"*
   3. **Kannada** (`kn-IN`) — *"Nodu Putta"*
   4. **Tamil** (`ta-IN`) — *"Paaru Kannu"*
   5. **Telugu** (`te-IN`) — *"Choodu Bangaram"*
   6. **Malayalam** (`ml-IN`) — *"Kelkku Ponnu"*
3. **10-Second Persona & Trusted Contact Selector:**
   - Lets the user pick who watches out for them (**Child**, **Younger Relative**, **Trusted Neighbor**, or **Community Guardian**) and optionally set a display name/phone number for SOS alerts.
4. **Giant Central Voice Mic Button & Audio Visualizer:**
   - Thumb-friendly primary action (`56px+`, prominently oversized central control) using `SpeechRecognition` and `speechSynthesis`.
   - Displays large, high-contrast live subtitles and a gentle audio visualizer while listening or speaking.
   - Gracefully falls back to `en-IN` / `hi-IN` TTS voices if the host OS lacks a regional TTS voice pack.
5. **Zero-Paste "Read My Screen / WhatsApp Message" Scanner:**
   - **One-Tap Screen Capture (`getDisplayMedia`):** Lets the user share a suspicious screen or window without copying and pasting text.
   - **Clickable Realistic WhatsApp/SMS Message Cards:** Pre-loaded realistic message cards that Hey Kiddo reads aloud in the selected language, analyzes for phishing/shortened/lookalike links, and highlights dangerous URLs clearly.
6. **One-Tap Simulation Chips (Mic-Free Evaluator Testing — 7 Indian Scenarios):**
   1. **Doorstep Fake Delivery Cancellation OTP** — *High Risk*
   2. **"Digital Arrest" / Fake Police-CBI Video Call** — *Critical Alert*
   3. **Bank KYC / Pension Account Freeze Urgency Call** — *High Risk*
   4. **Electricity / Gas Cut + AnyDesk/QuickSupport Screen-Share Trap** — *High Risk*
   5. **Wrong UPI Transfer / "Scan QR & Enter PIN to Receive Money"** — *High Risk*
   6. **Fake Relative / AI Voice Clone Hospital Emergency** — *High Risk*
   7. **Genuine Medicine Delivery 4-Digit Delivery PIN** — *Safe with Caution* (demonstrates zero false-alarm panic while still reminding good habits)

### 4.2 Right Panel — Live Trusted Contact SOS Dashboard

- **Real-Time Emergency Alert Feed:**
  - Automatically updates (via SSE/WebSocket or live polling) on the Trusted Contact's view whenever a **High Risk** or **Critical Alert** scam is detected on the elder's side.
- **Alert Card Details:**
  - Scam category (in plain human language)
  - Captured transcript / message text (safely escaped)
  - Timestamp and selected Trusted Contact persona
  - Risk severity badge (Crimson for High/Critical scam alerts; Emerald for safe confirmations)
- **One-Tap Callback Action:**
  - Large (`56px+`) **"Call Elder Back Now"** button (`tel:` action + visual call confirmation state in demo view).

---

## 5. UX, Accessibility & Security Requirements

- **Senior-First Accessibility:**
  - Warm paper/cream backgrounds, deep charcoal ink text, unmistakable emerald-safe and crimson-scam status states.
  - No dark-mode SaaS aesthetic, no purple gradients, no ALL-CAPS eyebrow labels.
  - Minimum `18px` body font size; `56px+` tap targets on all primary controls (language pills, mic button, SOS callback button).
  - Plain, reassuring human phrasing with zero technical jargon exposed to the user.
- **Security Hygiene:**
  - Escape/sanitize all user input, speech transcripts, and simulated message payloads before DOM rendering to prevent XSS.
  - Zero hardcoded secrets; provide `.env.example` with placeholders only.
  - Application boots cleanly without `.env` or external API keys.

---

## 6. Success Criteria for Setup & Implementation

- `docker compose up` serves the working dual-view PWA and SOS dashboard on `http://localhost:3000` with no API keys configured.
- All 6 Indian languages switch cleanly with warm wake phrases and spoken audio output (with `en-IN`/`hi-IN` TTS fallback).
- All 7 Indian scam and safe-check scenarios trigger accurate verdicts, spoken guidance, and (for High/Critical alerts) real-time Trusted Contact SOS alerts.
- Codebase contains 400+ lines of clean, original application logic across backend scam intelligence and frontend PWA modules.
