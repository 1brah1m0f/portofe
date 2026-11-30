# Shikhi Ibrahimov — Portfolio

Personal portfolio site built with React, Vite and Tailwind CSS v4. Bilingual (English / Azerbaijani) with dark and light themes.

## Run locally

Requires Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content

- `src/content.js` — all visible text, in `en` and `az`
- `src/data.js` — links, dates, tags, project URLs
- `public/shikhi.png` — profile photo
- `public/Shikhi_Ibrahimov_CV_Software_Engineer.pdf` — latest CV served by the "Download CV" button; update the version query in `src/data.js` when replacing it to refresh cached downloads
- `public/Shikhi_Ibrahimov_Recommendation_Orbit_Catapult.pdf` — linked from the Recommendation section
- `public/og.jpg` — 1200×630 link preview image (LinkedIn, Telegram, etc.); `index.html` points to it via the live URL
- Fonts: Plus Jakarta Sans (headings) and Inter (text), both with full Azerbaijani alphabet support — check `ə Ə` coverage before switching fonts
- Project screenshots: drop an image into `public/projects/` and set `image: '/projects/name.png'` on the project in `src/data.js` (otherwise an icon cover is shown)
- Mark a fresh award with `isNew: true` in `src/data.js` to show a "New" badge
- News / posts under an award: add `news: [{ source: 'LinkedIn', url: '...' }]` to that award in `src/data.js`

## Deploy

Vercel or Netlify: import the repo, framework preset **Vite**, build command `npm run build`, output directory `dist`.
