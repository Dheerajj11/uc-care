# UC Care — Free GitHub + Vercel deployment

An independent educational **simulation** of the Urban Company service journey. It is not affiliated with Urban Company. All bookings, customer service actions, costs, professional assignments and outcomes are fictional.

## New: Automatic guided demo (30–60 seconds)

Enter a display name, choose **Play guided demo** on Home or open **Explore demo**, select **30**, **45** (default), or **60 seconds**, and start. The app automatically advances the full simulated booking, inspection, approval, work progress, service completion, report availability, sample feedback, and sample support resolution. The tour can be paused, resumed, stopped or replayed. A completed PDF report can be downloaded from the finish card. See `README_GUIDED_DEMO.md` for details.

## FREE usage

**You do not have to pay for a server, buy a domain, install npm, or purchase a Gemini API subscription to demonstrate the app.** The website works as a static experience, including greeting, booking tracking, approvals, report download, feedback, support simulation, history, browser storage and a clearly marked template explanation.

- GitHub: use a **public repository** on GitHub Free.
- Vercel: use the **Hobby (free)** plan for **personal/non-commercial educational** use within the published limits.
- Gemini AI: **optional**. Without a key the app uses a template explanation that is visibly *not AI generated*. Eligible Gemini free-tier access depends on Google's current models, limits, region and account settings. You do not have to enable it for the app to work. For AI-native NextLeap requirements, a real live model and measured evaluation are separate tasks.

See **DEPLOY_FREE.md** for exact steps.

## Source structure

`index.html` (entry page); `styles.css` (style); `core.js` (shared booking states); `app.js` (UI); `urban-company-logo.png` (user-provided reference logo); `api/` (optional server-side AI on Vercel); `tests/` (local unit tests); `vercel.json` (Vercel settings); `.nojekyll` (GitHub Pages compatibility).

There are no npm dependencies and `index.html` is directly at the root. **Upload the contents of this folder, not the ZIP itself or a parent folder.**

## Local test

From the folder containing `index.html`:

```cmd
python -m http.server 8505
```

Open http://localhost:8505. The simple Python server does not execute Vercel API functions, so the app intentionally uses the safe template explanation.

## Automated checks

With Node.js installed, run `node --test tests/*.test.mjs tests/*.test.cjs`. These checks do not require npm.

## Privacy and branding

The name you enter is stored in your own browser, not sent to Urban Company. Test data is fictional, and this prototype never creates a real service booking. If you publish the project publicly, source code and included assets are visible to others. The logo is a user-provided reference and not a claim of endorsement.
