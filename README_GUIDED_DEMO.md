# UC Care — Guided 30–60 second demonstration

This package retains every function from the previous free GitHub/Vercel edition and adds an **automated complete journey**.

## Run locally

Extract the ZIP, open the folder containing `index.html`, and run:

```cmd
python -m http.server 8505
```

Open http://localhost:8505 and enter a demo display name.

Choose **Play 45-second demo** on Home, or open **Explore demo** at the bottom-right. Select **30 / 45 / 60 seconds** and click **Start complete demo**. The tour starts from a freshly reset synthetic booking and progresses through assignment, arrival, inspection, approval, work steps, completion, report, sample rating, fictional support request and simulated resolution. Use Pause / Resume / Stop. Pausing also occurs automatically when the browser tab is hidden.

When finished, use **Download completed PDF**. The app does not automatically download a file or place a real booking.

All changes are stored in the local browser. The timeline continues to be viewable in history. `Reset fictional scenario` returns to the initial sample record while preserving locally added assets and service needs. Replaying the guided tour resets only the synthetic demo journey.

## Hosting

Upload **contents** (not the ZIP) to GitHub repository root. Connect the repository to Vercel using **Framework: Other**, **Root: ./**, **Build: none**. This interactive guided demo needs no paid plan or API key. Optional Gemini explanations require server-side configuration on Vercel; the template-based fallback otherwise remains functional.

## Safety

The guided tour's appointment, delay, customer approval, work steps, ratings, support request, resolution and report are **simulated**. A support request in the demo does not reach Urban Company. No real customer's or professional's record is changed.
