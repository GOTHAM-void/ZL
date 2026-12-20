# Zero Line — PlusFlow Clinic Hub (Frontend Deployment Package)

> **Important Scope Notice:** This archive contains the **verified single-file static frontend** (`index.html`) and GitHub Pages deployment scaffolding available in the workspace. It does **not** include the M0–M13 backend repository (`functions/`, `firestore.rules`, `firestore.indexes.json`, `firebase.json`, `package.json`, or automated backend/emulator test suites), which were not present in the workspace and must be deployed separately via Firebase/GCP.

## Included Files

- `index.html` — Preserved PlusFlow Clinic Hub single-file web application (Warm Cream / Matte Black themes, QR patient self-intake, 4-step Doctor EHR wizard, Front Desk queue & billing, Pharmacy handover, Apple HIG mobile layout).
- `robots.txt` — Crawler rules disallowing indexing of `?track=`, `?checkin=`, and `?demo=` routes.
- `.nojekyll` — Disables Jekyll preprocessing on GitHub Pages.
- `.github/workflows/deploy.yml` — Automated GitHub Actions deployment workflow for GitHub Pages.
- `.gitignore` — Excludes `.env`, Firebase service-account keys, logs, caches, and local data dumps.
- `.env.example` — Placeholder reference for separate Firebase/Razorpay/WhatsApp backend secrets.

## Runtime Storage Note

This static frontend runs in **browser-local (`localStorage`) demo mode** (not encrypted at rest on the local device) with optional Firebase cloud sync. Do not enter real patient PHI until your private M0–M13 Firebase backend is connected.

## Local Preview

Because this package is a static HTML application with no build step required:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your desktop or mobile browser.

## Deploy Frontend to GitHub Pages

1. Extract this ZIP archive.
2. Create a new GitHub repository (or open your existing frontend repository).
3. Upload all extracted files (including the hidden `.github/workflows/deploy.yml`, `.gitignore`, `.nojekyll`, and `.env.example` files) to the repository root and push to the `main` branch.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment → Source**, select **GitHub Actions**.
6. Open the **Actions** tab, select **Deploy Zero Line Frontend to GitHub Pages**, and run (or watch) the workflow.
7. Once complete, open the published GitHub Pages URL shown in the workflow summary.

## Separate Backend Deployment (Not Hosted on GitHub Pages)

GitHub Pages serves static frontend files only and **cannot** execute Cloud Functions, Firestore Security Rules, Razorpay webhooks, or WhatsApp Cloud API webhooks. For production clinic usage, deploy your separate M0–M13 backend project via Firebase CLI:

```bash
firebase deploy --only firestore:rules,firestore:indexes
firebase deploy --only functions
```

Store all private credentials (`RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_APP_SECRET`, `WHATSAPP_VERIFY_TOKEN`) in **Google Cloud Secret Manager** — never in this GitHub repository or client-side JavaScript.
