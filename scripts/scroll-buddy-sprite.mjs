// Converts a scroll buddy sprite (transparent PNGs) into the small webp files the site serves.
// Usage: node scripts/scroll-buddy-sprite.mjs <buddy key> <png dir>
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { SCROLL_BUDDIES, SCROLL_BUDDY_SIZE, SCROLL_BUDDY_PAD } from '../src/data/scroll-buddy.mjs';

const [key, src] = process.argv.slice(2);
const buddy = SCROLL_BUDDIES[key];
if (!buddy || !src) { console.error('usage: node scripts/scroll-buddy-sprite.mjs <key> <png dir>'); process.exit(1); }
const out = join('public', buddy.dir);
mkdirSync(out, { recursive: true });
const S = SCROLL_BUDDY_SIZE, pad = Math.round(S * SCROLL_BUDDY_PAD), inner = S - 2 * pad;
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
for (const [name, fr] of Object.entries(buddy.frames)) {
  const img = sharp(join(src, fr.src));
  const { width } = await img.metadata();
  const dy = Math.round(((fr.dy ?? 0) * inner) / width); // dy is in source pixels
  const body = await img.resize(inner, inner, { fit: 'contain', background: clear }).png().toBuffer();
  const info = await sharp({ create: { width: S, height: S, channels: 4, background: clear } })
    .composite([{ input: body, left: pad, top: pad + dy }])
    .webp({ quality: 82, alphaQuality: 85, effort: 6, smartSubsample: true })
    .toFile(join(out, `${name}.webp`));
  console.log(`${name}.webp ${(info.size / 1024).toFixed(1)}KB`);
}
