# Shikhi Ibrahimov, portfolio

Personal site built with React, Vite and Three.js. English and Azerbaijani, dark and light.

## Run locally

Requires Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content

- `src/content.js`: all visible text, `az` first (the default language), then `en`
- `src/data.js`: links, dates, project panels, awards and press
- `src/badge/`: the 3D badges. `lanyard.js` is the badge itself (strap, card, physics), `hero.js` the big one, `rack.js` the rail of awards, `textures.js` what is printed on them
- A new award: add it to `awards` in `data.js` and to `awards.items` in both languages. It appears on the back of the big badge, on the rack and in the list. Give it a look in `LOOK` in `textures.js`; `photo` prints a photo on it
- `public/Shikhi_Ibrahimov_CV.pdf`: the CV behind the download button
- `public/og.jpg`: 1200×630 link preview
- Font: Archivo, which covers the full Azerbaijani alphabet. Check `ə Ə` before switching

## Deploy

Vercel builds `main` automatically (preset Vite, output `dist`).
