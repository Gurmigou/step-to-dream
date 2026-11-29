// Builds the 1200×630 link-preview image (public/og.jpg) shown when the site is shared
// in Telegram, Instagram or Facebook. Run with: npm run og
//
// Text is drawn as vector outlines from the site's own fonts (scripts/og/fonts), because
// sharp on macOS ignores custom font files when rendering text.
import sharp from "sharp";
import opentype from "opentype.js";
import { fileURLToPath } from "node:url";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));

const W = 1200, H = 630;
const PX = 700, PY = 56, PW = 420, PH = 500; // rounded photo with an offset gold outline, like the site
const RADIUS = 34;

const font = (f) => opentype.loadSync(here(`./fonts/${f}`));
const unbounded = font("unbounded.ttf"), cormorant = font("cormorant.ttf"), inter = font("inter.ttf");

// One line of text as an SVG path; `spacing` is extra letter spacing in px.
const text = (f, str, x, y, size, color, spacing = 0) => {
  let d = "", cx = x;
  for (const ch of str) {
    const g = f.charToGlyph(ch);
    d += g.getPath(cx, y, size).toPathData(2);
    cx += (g.advanceWidth / f.unitsPerEm) * size + spacing;
  }
  return `<path d="${d}" fill="${color}"/>`;
};

const photo = await sharp(here("../../src/assets/hero.jpg"))
  .resize(PW, PH, { fit: "cover", position: "centre" })
  .composite([{
    input: Buffer.from(`<svg width="${PW}" height="${PH}"><rect width="${PW}" height="${PH}" rx="${RADIUS}" fill="#fff"/></svg>`),
    blend: "dest-in",
  }])
  .png()
  .toBuffer();

const outline = `<rect x="${PX + 16}" y="${PY + 16}" width="${PW}" height="${PH}" rx="${RADIUS}" fill="none" stroke="#B59A73" stroke-width="2"/>`;

const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect x="72" y="92" width="322" height="42" rx="21" fill="none" stroke="#B59A73" stroke-width="1.5"/>
  ${text(inter, "АВТОРСЬКА ПРОГРАМА", 98, 119, 17, "#E8DCC8", 2)}
  ${text(unbounded, "ЗА КРОК", 70, 250, 78, "#F7F4EE", -1.5)}
  ${text(cormorant, "до мрії", 210, 360, 128, "#B59A73")}
  ${text(inter, "Кристина Кириленко", 72, 470, 28, "#F7F4EE")}
  ${text(inter, "Коучинг і менторство · онлайн", 72, 510, 22, "#B9C7C3")}
</svg>`;

await sharp({ create: { width: W, height: H, channels: 3, background: "#28443F" } })
  .composite([
    { input: Buffer.from(`<svg width="${W}" height="${H}">${outline}</svg>`), left: 0, top: 0 },
    { input: photo, left: PX, top: PY },
    { input: Buffer.from(svg), left: 0, top: 0 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(here("../../public/og.jpg"));

console.log("wrote public/og.jpg");
