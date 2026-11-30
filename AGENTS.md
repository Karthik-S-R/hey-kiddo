# AGENTS.md — Hey Kiddo Development Rules

These non-negotiable engineering, design, and security rules govern all work in the **Hey Kiddo** repository.

## 1. Project Name
- Always use **`Hey Kiddo`** (two `d`'s) consistently across all UI text, files, comments, and documentation.

## 2. Zero-Key Startup
- The application **MUST** boot and work end-to-end with **ZERO `.env` file** and **ZERO API keys**.
- Optional Gemini/OpenAI keys may be supported via `.env.example` for enhanced responses, but all core voice scam analysis, multilingual verdicts, and Trusted Contact SOS alerts must function offline/locally by default.
- Display a clear status badge in the UI: **`Running in Local Offline Shield Mode (API Key Optional)`**.

## 3. Docker Requirement
- `docker compose up` **MUST** start the app cleanly on `http://localhost:3000` showing the full interactive UI without manual build steps or external dependencies.

## 4. Original Code Volume & Quality
- Write clean, original, well-structured application code (**400+ lines** of custom application logic across the backend/scam-intelligence engine and frontend PWA).
- Avoid boilerplate filler; organize logic cleanly into modular functions, clear data tables, and maintainable handlers.

## 5. Senior-First Accessible Design
- **Typography & Color:** Minimum **`18px`** body text, high-contrast warm palette (warm paper/cream backgrounds, deep charcoal text, unmistakable emerald-safe and crimson-scam states).
  - **Prohibited:** No dark-mode SaaS templates, no generic purple gradients, and no ALL-CAPS eyebrow labels.
- **Tap Targets:** Large, thumb-friendly tap targets (**`56px+`**) for the mic button, language pills, and SOS call action.
- **Plain, Warm Human Language:** Speak to the elder like a caring younger family member or trusted guardian. Never expose technical jargon such as `"Web Speech API payload"`, `"heuristic score"`, `"regex match"`, or stack traces in user-facing UI text.

## 6. Basic Security Hygiene
- Never hardcode API keys, tokens, or secrets anywhere in the repository.
- Sanitize and escape all user-entered, speech-transcribed, or simulated text before rendering in the DOM to prevent XSS.
- Always include `.env.example` with placeholder values only (never real keys).

## 7. Skill Usage Order
- Follow `.agents/skills/frontend-design/SKILL.md` while building the UI.
- **Do NOT** run `.agents/skills/unslop/SKILL.md` until explicitly asked in a later polish step.
