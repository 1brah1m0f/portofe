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

- `src/content.js`: all visible text, in `en` and `az`
- `src/data.js`: links, dates, tags, project URLs, awards and press
- `src/badge/`: the 3D badge in the hero. `textures.js` draws its two faces from the content files, so a new award shows up on the back by itself
- `public/Shikhi_Ibrahimov_CV.pdf`: the CV behind the "Download CV" button
- `public/diploma.jpg`: the Holberton diploma
- `public/og.jpg`: 1200×630 link preview
- Font: Archivo, which covers the full Azerbaijani alphabet. Check `ə Ə` before switching

## Deploy

Vercel builds `main` automatically (preset Vite, output `dist`).
