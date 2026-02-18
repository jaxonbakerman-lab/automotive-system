# Automotive Content System — Daily Ops

A 30-day content system for automotive shop customer acquisition. Tracks daily prompts, checklists, and KPIs with persistent local storage.

## Deploy to Vercel (3 steps)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create automotive-ops --public --push
   ```

2. **Import on Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repo
   - Framework preset: **Create React App** (auto-detected)
   - Click **Deploy** — done

3. **Your app is live** at `https://your-project.vercel.app`

## Local Development

```bash
npm install
npm start
```

Opens at [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
```

## Data Persistence

KPI data is stored in `localStorage` under the key `automotive-ops-v2`. Data persists across sessions in the same browser. Each day's entry is keyed by date (`YYYY-MM-DD`).

To back up your data, open DevTools → Application → Local Storage and export the `automotive-ops-v2` key.

## Features

- **Today tab** — Day selector, prompt card, checklist, authenticity filter, KPI logger
- **All 30 Prompts** — Browse and filter by pillar (Teaching / Proof / Mistakes / Convo)
- **KPI Log** — Historical view of all logged data with repurpose flags on high-signal posts
