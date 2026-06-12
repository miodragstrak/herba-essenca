# Botanical Intelligence Platform MVP

Investor-ready prototype dashboard for an AgriTech SaaS platform focused on medicinal herbs used in cosmetics.

## Product Focus

- Platform: Botanical Intelligence Platform
- Pilot crop: Specialized chamomile for cosmetic ingredient production
- Dashboard: Chamomile Intelligence Dashboard
- Period: June 2026

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React
- Local JSON mock data only (no API, no database, no auth)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Project Structure

```text
app/
	globals.css
	layout.tsx
	page.tsx
components/
	dashboard/
data/
	dashboard.json
types/
	dashboard.ts
vercel.json
```

## Mock Data Strategy

All dashboard values are sourced from local JSON:

- `data/dashboard.json` contains KPI, parcel, chart, extraction, traceability, timeline, and sustainability data.

No backend logic or external data calls are used.

## Deployment

### GitHub

1. Initialize and commit the repository:

```bash
git add .
git commit -m "Build Botanical Intelligence Platform MVP dashboard"
```

2. Create a new GitHub repository and push:

```bash
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

### Vercel

1. Import the GitHub repository in Vercel.
2. Vercel will auto-detect Next.js settings.
3. Deploy with default build settings.

Or deploy from CLI:

```bash
npm i -g vercel
vercel
```

## Notes

- The dashboard is intentionally frontend-only and demo-oriented.
- The visual system is optimized for investor/product demo storytelling.
