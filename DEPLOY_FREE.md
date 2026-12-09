# Publish UC Care at no hosting cost

## 1 — GitHub (free account)

1. Go to https://github.com/new, create a **public** repository called `uc-care`.
2. Do not initialize it with an extra README; this package already contains one.
3. Extract the ZIP on your PC. In the repository, use **Add file → Upload files**.
4. Upload **all contents** of the extracted folder. Keep `index.html`, `core.js`, `app.js`, `styles.css`, `urban-company-logo.png`, `vercel.json` and `api/` in the repo root as supplied. Do not upload just the ZIP.
5. Click **Commit changes**.

## 2 — Vercel Hobby (free for personal / non-commercial use)

1. Open https://vercel.com/new and sign in with GitHub.
2. Import your **new `uc-care` repo** (not the old discovery engine repo).
3. Project Name: `uc-care`; Framework Preset: **Other**; Root Directory: **`./`**.
4. Leave Build Command and Install Command blank/default. Do not choose Next.js.
5. Keep Environment Variables **empty** for the completely free, template-based experience.
6. Click **Deploy**. Open the actual URL Vercel assigns.
7. Test first-time name, dashboard, booking progression, report download and after-care.

**Important:** The free Hobby plan has use limits and is restricted to personal/non-commercial uses. If the platform asks for paid upgrades, do not enable them for this demo. Free hosting is not a guarantee of unlimited usage.

## 3 — Optional GitHub Pages (also free)

Repo **Settings → Pages → Deploy from a branch → main → /(root)**.

Then browse `https://YOUR-GITHUB-USERNAME.github.io/uc-care/`. GitHub Pages supports only the static interface, not the `api/` Gemini serverless function. The app therefore uses a clearly labelled template explanation there.

## 4 — Optional live Gemini explanation

If you have a Gemini API key with an **available free-tier model**, you can set server-only `GEMINI_API_KEY` and `GEMINI_MODEL` in Vercel's **Project Settings → Environment Variables**, then redeploy. Current free eligibility and limits are determined by Google. Do not add a billing account or paid model if you need to guarantee zero cost; the rest of the app does not require an AI key. Never put your API key in GitHub or frontend JS.

The endpoint validates inputs and blocks certain unsupported outputs, but model quality and live output safety still need real evaluation. No live-model accuracy is claimed.

## 5 — If a directory listing appears

Ensure that `index.html` is at the root of the repository, not nested inside a parent folder or another `app/` folder.

## Submission distinction

A functioning demo is not a verified 90-day repeat-booking uplift. The app also needs genuine target-segment usability testing, and a live AI model plus a golden-set evaluation if the assessment requires an **AI-native MVP**.

## Automatic 30–60-second mentor demo

When the deployed site opens, enter a display name and click **Play guided demo** on the Home screen. The Explore demo panel offers 30, 45 and 60 second durations; 45 seconds is the default. The demo ends with a real, downloadable synthetic PDF report and sample support history. No API key is required, and no actual booking or support request is created.
