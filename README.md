# Balaji Portfolio — Next.js

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy on Vercel
1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: Next.js (auto-detected). No env vars needed.
4. Deploy.

## Structure
- `app/layout.js` — root layout + page metadata
- `app/page.js` — renders the Portfolio component
- `app/components/Portfolio.jsx` — the portfolio UI (client component)
- `app/globals.css` — Tailwind directives (only a couple of utility classes are used; most styling is the scoped `<style>` block inside Portfolio.jsx)
