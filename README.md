# За крок до мрії

Landing page for Krystyna Kyrylenko's coaching program, built with [Astro](https://astro.build). Mobile-first, follows the original 390px design mockup, with a responsive desktop layout.

## Run

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview
```

## Where to edit

| What | File |
|---|---|
| Links (Instagram, Telegram, booking, diagnostic PDF, offer, privacy), prices, open spots | `src/config/site.ts` |
| Repeated copy: cards, sessions, FAQ, reviews, method, changes, nav | `src/data/content.ts` |
| Section markup and section-specific styles | `src/components/sections/*.astro` |
| Colors, fonts, shared primitives (`.pill`, `.num`, `.card`, `.hscroll`) | `src/styles/global.css` |
| Photos and certificates (auto-optimized to WebP) | `src/assets/` |

## Deploy

The site is fully static: `npm run build` writes everything to `dist/` (pages, images, `og.jpg`, the diagnostic PDF).
Any static host works: Netlify, Cloudflare Pages, Vercel or GitHub Pages. Use build command `npm run build`,
output folder `dist`, Node 22 or newer.

Once the domain is known, set it in `astro.config.mjs` so Telegram, Instagram and Facebook link previews get an
absolute `og:image` URL:

```js
export default defineConfig({ site: "https://your-domain.com" });
```

`npm run og` regenerates the link-preview image `public/og.jpg`.
