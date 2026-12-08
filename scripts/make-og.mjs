// Renders the Field Notes default share image (1200x630) from the site's
// design tokens in src/styles/global.css. SITE.ogImage in src/config.ts
// points at the output file.
//
// Usage (from the repo root): node scripts/make-og.mjs [output.jpg]
// Default output: public/field-notes-og.jpg
//
// Fonts are the macOS system fonts the site names (Menlo, Helvetica Neue,
// Charter). On another OS the fallbacks render instead: check the result.
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outFile = path.resolve(
  process.argv[2] ?? path.join(repoRoot, "public", "field-notes-og.jpg")
);

const W = 1200;
const H = 630;
const X = 96; // left margin

// Colours from global.css (light theme): --page, --accent-ink,
// --text-primary, --gridline-strong, --text-secondary.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#f7f7f4"/>
  <text x="${X}" y="250" font-family="Menlo, monospace" font-size="26" font-weight="500"
        letter-spacing="3" fill="#184f95">HUMAN FACTORS / SYSTEMS</text>
  <text x="${X - 4}" y="372" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="132"
        font-weight="700" letter-spacing="-1.3" fill="#0b0b0b">Field Notes</text>
  <line x1="${X}" y1="436" x2="${W - X}" y2="436" stroke="#d3d2c9" stroke-width="2"/>
  <text x="${X}" y="500" font-family="Charter, Georgia, serif" font-size="38" fill="#52514e">Mark Opalski</text>
</svg>`;

await sharp(Buffer.from(svg))
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(outFile);
process.stdout.write(`wrote ${outFile}\n`);
