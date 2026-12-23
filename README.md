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
- `src/data.js`: links, dates, projects, awards and press
- `src/badge/`: the 3D scenes. `lanyard.js` is a badge (strap, card, physics), `hero.js` the big one, `rack.js` the rail of awards, `laptop.js` the laptop in the projects section, `textures.js` everything that is printed on them
- A new project: add it to `projects` in `data.js` and to `projects.items` in both languages. `page` is a tall screenshot of the whole site (1152 px wide, webp, at most 4096 px high) for the laptop's screen, `image` a single screen for browsers without WebGL
- `public/lid.webp`: the stickers on the laptop's lid (1280×883, transparent)
- A new award: add it to `awards` in `data.js` and to `awards.items` in both languages. It appears on the back of the big badge, on the rack and in the list. Give it colours in `LOOK` and a drawing in `DRAW` in `textures.js`
- `public/Shikhi_Ibrahimov_CV.pdf`: the CV behind the download button
- `public/og.jpg`: 1200×630 link preview
- Font: Archivo, which covers the full Azerbaijani alphabet. Check `ə Ə` before switching

## Deploy

Vercel builds `main` automatically (preset Vite, output `dist`).
