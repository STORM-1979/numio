import { Resvg } from "@resvg/resvg-js";
import { readFileSync, writeFileSync } from "fs";
import { join } from "path";

const root = process.cwd();
const font = readFileSync(join(root, "app/_fonts/InterTight-var.ttf"));

const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop stop-color="#0a4d22"/>
      <stop offset="1" stop-color="#032a10"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.82" cy="0.18" r="0.6">
      <stop offset="0" stop-color="#a9d8b3" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#a9d8b3" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <!-- frame -->
  <rect x="48" y="48" width="1104" height="534" rx="28" fill="none" stroke="#ffffff" stroke-opacity="0.12"/>

  <!-- eyebrow -->
  <text x="96" y="150" font-family="Inter Tight" font-weight="600" font-size="24" letter-spacing="3" fill="#a9d8b3">ADVANCED FINANCE PLATFORM</text>

  <!-- wordmark -->
  <text x="92" y="320" font-family="Inter Tight" font-weight="700" font-size="150" letter-spacing="-5" fill="#ffffff">Numio<tspan fill="#a9d8b3">.</tspan></text>

  <!-- tagline -->
  <text x="96" y="400" font-family="Inter Tight" font-weight="400" font-size="40" fill="#dfe8e1">Your business finances, finally in focus.</text>

  <!-- footer line -->
  <text x="96" y="528" font-family="Inter Tight" font-weight="500" font-size="24" fill="#9fb6a6">Spend control · Scheduled payments · Real-time reconciliation</text>

  <!-- accent dot cluster -->
  <circle cx="1060" cy="150" r="14" fill="#dce6c9"/>
  <circle cx="1100" cy="150" r="14" fill="#a9d8b3"/>
</svg>`;

const resvg = new Resvg(svg, {
  fitTo: { mode: "width", value: 1200 },
  font: {
    fontBuffers: [font],
    defaultFontFamily: "Inter Tight",
    loadSystemFonts: false,
  },
});

const png = resvg.render().asPng();
writeFileSync(join(root, "app/opengraph-image.png"), png);
writeFileSync(join(root, "app/twitter-image.png"), png);
console.log("OG written:", png.length, "bytes");
