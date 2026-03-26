# Innovara

A multi-page React/Vite corporate site inspired by enterprise consultancies like TCS and Deloitte. It includes analytics/monitoring hooks, a serverless contact endpoint, and a GitHub Actions workflow that builds and deploys the static `dist/` bundle to GitHub Pages.

## Features
- **Enterprise sections** split across pages (home hero, delivery timeline, events/news; hubs and detail pages for services, industries, products, research, insights, careers, newsroom, investors, who-we-are, legal, and contact)
- **Analytics & monitoring** (Google Analytics via `VITE_GA_ID`, Sentry via `VITE_SENTRY_DSN`) initialized in `src/main.tsx`
- **Secure contact form** that POSTs to `/api/contact` and fakes SMTP delivery via `api/contact.ts` (configure `CONTACT_SMTP_URL` + optional email overrides)
- **GitHub Actions** workflow (`.github/workflows/ci.yml`) that builds the app and publishes `dist/` to GitHub Pages

## Local development
```bash
npm install
npm run dev
```

The dev server opens at `http://localhost:5173/`—the contact form will be a dry run unless you expose a `/api/contact` endpoint via your hosting platform (e.g., Vercel functions, Netlify functions).

## Environment variables
Copy `.env.example` to `.env` (or set env vars in your host) and provide:
- `VITE_GA_ID` – Google Analytics measurement ID
- `VITE_SENTRY_DSN` – Sentry DSN for error monitoring
- `CONTACT_SMTP_URL` – SMTP URL (`smtp://user:pass@smtp.host:port`)
- `CONTACT_TEAM_EMAIL` – address to receive inquiries
- `CONTACT_FROM_EMAIL` – envelope sender used by SMTP

## Contact handler
`api/contact.ts` expects a JSON POST and optionally uses `CONTACT_SMTP_URL` to deliver email via `nodemailer`. When SMTP is missing, it logs the payload so the workflow still succeeds.

## Deployment
1. Push to `main` – GitHub Actions installs dependencies, runs `npm run build`, then deploys `dist/` to GitHub Pages via `peaceiris/actions-gh-pages@v3`.
2. If you prefer Netlify/Vercel, use their CLI or deploy directly from the repo; the `api/contact.ts` file works on Vercel functions, Netlify functions, etc.

## Tips
- `npm run build` is already wired in the workflow; run it locally to ensure everything compiles before pushing.
- The contact form fetches `/api/contact`; on static hosts without serverless functions, mirror that path with your own endpoint or reverse proxy.
- Update `VITE_APP_NAME`, `TEAM_LOCATION`, etc., by editing `src/App.tsx` data arrays—no build changes required.
