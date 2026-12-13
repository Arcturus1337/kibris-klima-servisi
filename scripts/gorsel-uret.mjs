// Paylaşım görseli (og.png) ve logo (logo.png) üretir:  node scripts/gorsel-uret.mjs
import sharp from 'sharp';

const kar = (x, y, s, renk = '#fff') => `
  <g transform="translate(${x} ${y}) scale(${s})" stroke="${renk}" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16 6v20M7.3 11l17.4 10M24.7 11L7.3 21" stroke-width="2.2"/>
    <path d="M13 8l3 2.5L19 8M13 24l3-2.5 3 2.5" stroke-width="1.8"/>
  </g>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0b2a3c"/>
  <rect x="0" y="0" width="1200" height="14" fill="#0b6f8c"/>
  <g opacity="0.10">${kar(760, 90, 16)}</g>
  <rect x="80" y="86" width="84" height="84" rx="20" fill="#0b6f8c"/>
  ${kar(80, 86, 2.625)}
  <text x="80" y="300" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="800" font-size="92" fill="#ffffff" letter-spacing="-2">Kıbrıs Klima Servisi</text>
  <text x="80" y="372" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="500" font-size="40" fill="#9fd3e3">Montaj · Bakım · Tamir · Gaz Dolumu</text>
  <text x="80" y="430" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="400" font-size="30" fill="#c8dbe4">Lefkoşa · Girne · Gazimağusa · İskele · Güzelyurt · Lefke</text>
  <rect x="80" y="486" width="420" height="72" rx="36" fill="#c2410c"/>
  <text x="290" y="533" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="700" font-size="34" fill="#ffffff">0539 104 20 72</text>
  <text x="1120" y="533" text-anchor="end" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="500" font-size="28" fill="#9fd3e3">kibrisklimaservisi.com.tr</text>
</svg>`;

const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="7" fill="#0b6f8c"/>${kar(0, 0, 1)}
</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9, palette: true }).toFile('public/og.png');
await sharp(Buffer.from(logo)).png({ compressionLevel: 9 }).toFile('public/logo.png');
console.log('public/og.png ve public/logo.png üretildi');
