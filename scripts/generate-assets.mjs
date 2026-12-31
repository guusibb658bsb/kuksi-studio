/**
 * Generates raster brand assets from inline SVG:
 *   public/og-cover.png       1200×630 Open Graph / Twitter card
 *   public/apple-touch-icon.png 180×180
 *   public/favicon.ico        16, 32 and 48 px
 *
 * Run with: npm run assets
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const publicDir = path.resolve('public');
await mkdir(publicDir, { recursive: true });

const faviconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="256" height="256">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
      <stop stop-color="#1B2029"/><stop offset="1" stop-color="#0B0D10"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="16" fill="url(#bg)"/>
  <rect x="3" y="3" width="58" height="58" rx="13" fill="none" stroke="#D9B46B" stroke-opacity=".6" stroke-width="2"/>
  <path d="M19 17V47M19 32L35 17M19 32L36 47" fill="none" stroke="#F5F3EE" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="45" cy="19" r="4" fill="#D9B46B"/>
</svg>`;

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop stop-color="#151A21"/><stop offset=".5" stop-color="#0E1117"/><stop offset="1" stop-color="#090B0E"/>
    </linearGradient>
    <radialGradient id="glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1030 120) rotate(90) scale(430 430)">
      <stop stop-color="#D9B46B" stop-opacity=".3"/><stop offset="1" stop-color="#D9B46B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#F0D18F"/><stop offset="1" stop-color="#D9B46B"/>
    </linearGradient>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M64 0H0V64" fill="none" stroke="#F5F3EE" stroke-opacity=".045" stroke-width="1"/>
    </pattern>
    <radialGradient id="fade" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(600 315) rotate(90) scale(420 720)">
      <stop stop-color="white"/><stop offset="1" stop-color="black"/>
    </radialGradient>
    <mask id="gridMask"><rect width="1200" height="630" fill="url(#fade)"/></mask>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)" mask="url(#gridMask)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <g opacity=".8">
    <circle cx="1014" cy="248" r="224" fill="none" stroke="#D9B46B" stroke-opacity=".22"/>
    <circle cx="1014" cy="248" r="168" fill="none" stroke="#F5F3EE" stroke-opacity=".12" stroke-dasharray="4 9"/>
    <circle cx="1014" cy="248" r="100" fill="none" stroke="#D9B46B" stroke-opacity=".34"/>
  </g>

  <g transform="rotate(3 1014 300)">
    <rect x="886" y="148" width="256" height="322" rx="34" fill="#151A21" stroke="#D9B46B" stroke-opacity=".55" stroke-width="2"/>
    <rect x="900" y="162" width="228" height="294" rx="24" fill="none" stroke="#F5F3EE" stroke-opacity=".1"/>
    <text x="1014" y="374" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="250" font-weight="600" fill="#F5F3EE">K</text>
    <circle cx="1096" cy="208" r="15" fill="#D9B46B"/>
  </g>
  <path d="M88 84L94 100L110 106L94 112L88 128L82 112L66 106L82 100L88 84Z" fill="#D9B46B" opacity=".85"/>

  <text x="84" y="122" fill="#D9B46B" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" letter-spacing="6.5">INDEPENDENT DIGITAL STUDIO</text>

  <text x="76" y="292" fill="#F5F3EE" font-family="Georgia, 'Times New Roman', serif" font-size="138" font-weight="600" letter-spacing="11">KUKSI</text>
  <text x="84" y="348" fill="#D9B46B" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="700" letter-spacing="19">STUDIO</text>

  <rect x="84" y="388" width="420" height="2" fill="url(#gold)" opacity=".7" />

  <text x="84" y="462" fill="#F5F3EE" font-family="Georgia, 'Times New Roman', serif" font-size="50" font-style="italic">Turning Ideas Into Digital Reality.</text>

  <text x="84" y="530" fill="#A9ADB5" font-family="Arial, Helvetica, sans-serif" font-size="21" letter-spacing="1.2">Web Development · UI/UX Design · Digital Products</text>
  <text x="84" y="578" fill="#D9B46B" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700" letter-spacing="1.4">@kuksihub  ·  delfinvitamin@gmail.com</text>
</svg>`;

await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9 }).toFile(path.join(publicDir, 'og-cover.png'));

const appleIcon = faviconSvg
  .replace('width="256" height="256"', 'width="180" height="180"')
  .replace('<rect width="64" height="64" rx="16" fill="url(#bg)"/>', '<rect width="64" height="64" fill="url(#bg)"/>');
await sharp(Buffer.from(appleIcon)).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));

// ICO container with PNG-compressed images (supported by all modern browsers).
const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(
  icoSizes.map((size) => sharp(Buffer.from(faviconSvg)).resize(size, size).png({ compressionLevel: 9 }).toBuffer()),
);

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoImages.length, 4);

let offset = 6 + icoImages.length * 16;
const entries = icoImages.map((image, index) => {
  const entry = Buffer.alloc(16);
  entry.writeUInt8(icoSizes[index], 0);
  entry.writeUInt8(icoSizes[index], 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(image.length, 8);
  entry.writeUInt32LE(offset, 12);
  offset += image.length;
  return entry;
});

await writeFile(path.join(publicDir, 'favicon.ico'), Buffer.concat([header, ...entries, ...icoImages]));

console.log('Generated public/og-cover.png, public/apple-touch-icon.png and public/favicon.ico');
