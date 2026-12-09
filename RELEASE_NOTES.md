# UC Care — Final deployable build, verification notes

**Target host:** Vercel (Framework Preset `Other`; static frontend plus `/api` Node Function).  No `npm install` or build dependencies required.

**Tests executed in this environment:**
- Node state-model and serverless API: **22/22 PASS** (14 existing state tests + 8 API tests).
- Chromium with actual shipped frontend JS/CSS injected into a test page: **40/40 PASS** for key interactions (including onboarding, service journey, PDF download, history, support and responsive home views).
- Static code JS syntax: **PASS** for `app.js`, `core.js`, `api/explain-service.mjs`, and `api/health.mjs`.
- Source ZIP integrity and root `index.html`: validated when packaged.

**Not tested / not claimed:**
- Live Vercel production deployment, public URL, GitHub commit, live Gemini provider output and rate limits.
- Full production security/accessibility audit, real UC booking integration (not permitted), or actual 90-day repeat improvement.
- Three independent user tests required by NextLeap (not performed in this technical build).

**AI safety:** The serverless endpoint checks input shape, length, output structure and basic groundedness; where unsupported it returns a 503 and the frontend shows clearly marked deterministic fallback. These checks **do not guarantee 100% factual accuracy**. Model accuracy needs measurement on a human-reviewed golden set after adding a key and live deployment. This static app stores profile and bookings only in the visitor's browser; no real Urban Company interaction occurs.
