#!/usr/bin/env node
/* Erzeugt die PNG-App-Icons (192/512/apple-touch 180) ohne Abhängigkeiten.
   Szene wird pro Pixel in normierten Koordinaten gezeichnet und als PNG
   (zlib aus node:zlib + CRC32) kodiert. Aufruf: node tools/generate-icons.mjs */
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const mix = (a, b, t) => a + (b - a) * t;
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const ellipse = (u, v, cu, cv, ru, rv) => ((u - cu) / ru) ** 2 + ((v - cv) / rv) ** 2 <= 1;
function rrect(u, v, x0, y0, x1, y1, r) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const dx = Math.abs(u - cx) - ((x1 - x0) / 2 - r);
  const dy = Math.abs(v - cy) - ((y1 - y0) / 2 - r);
  const outside = Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
  return outside + Math.min(Math.max(dx, dy), 0) <= r;
}
function segDist(u, v, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const t = clamp01(((u - ax) * dx + (v - ay) * dy) / (dx * dx + dy * dy));
  return Math.hypot(u - (ax + t * dx), v - (ay + t * dy));
}
function star(u, v, cu, cv, r) {
  const du = Math.abs(u - cu), dv = Math.abs(v - cv);
  return (du <= r && dv <= r * 0.45) || (dv <= r && du <= r * 0.45);
}

function pixel(u, v) {
  // Himmel-Gradient
  let c = hex('#8ecdf5');
  const mid = hex('#dceffd'), low = hex('#fdf8e9');
  if (v < 0.65) c = c.map((x, i) => Math.round(mix(x, mid[i], v / 0.65)));
  else c = c.map((x, i) => Math.round(mix(mid[i], low[i], (v - 0.65) / 0.35)));
  // Sonne
  if (ellipse(u, v, 0.82, 0.18, 0.11, 0.11)) c = hex('#ffd54f');
  // Wolken
  if (ellipse(u, v, 0.25, 0.22, 0.13, 0.055) || ellipse(u, v, 0.33, 0.19, 0.09, 0.045) || ellipse(u, v, 0.65, 0.15, 0.10, 0.04)) c = hex('#ffffff');
  // Schnee-Hügel
  if (ellipse(u, v, 0.5, 1.35, 0.78, 0.56)) c = hex('#eef7ff');
  // Schlitten: Kufe (Linie + aufgebogene Spitze)
  if (segDist(u, v, 0.19, 0.72, 0.80, 0.72) < 0.018 || segDist(u, v, 0.80, 0.72, 0.88, 0.63) < 0.018) c = hex('#37474f');
  // Stützen
  if ((Math.abs(u - 0.29) < 0.012 || Math.abs(u - 0.5) < 0.012 || Math.abs(u - 0.71) < 0.012) && v > 0.65 && v < 0.72) c = hex('#8d5a2b');
  // Holzbrett
  if (rrect(u, v, 0.20, 0.59, 0.82, 0.66, 0.035)) c = hex('#a9713d');
  if (u > 0.20 && u < 0.82 && v > 0.62 && v < 0.635) c = hex('#8d5a2b');
  // Sitz + Lehne
  if (rrect(u, v, 0.27, 0.42, 0.38, 0.60, 0.05)) c = hex('#c62828');
  if (rrect(u, v, 0.34, 0.50, 0.56, 0.61, 0.05)) c = hex('#e53935');
  // Kopf + Mütze
  if (ellipse(u, v, 0.43, 0.42, 0.075, 0.075)) c = hex('#ffd9b3');
  if (ellipse(u, v, 0.43, 0.40, 0.082, 0.06) && v < 0.415) c = hex('#c62828');
  if (rrect(u, v, 0.34, 0.375, 0.52, 0.405, 0.03)) c = hex('#c62828');
  // Sternchen
  if (star(u, v, 0.19, 0.34, 0.045) || star(u, v, 0.85, 0.43, 0.035)) c = hex('#f9a825');
  return c;
}

const CRC_TABLE = (() => {
  const t = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function encodePNG(size) {
  const raw = Buffer.alloc(size * (size * 4 + 1));
  let p = 0;
  for (let y = 0; y < size; y++) {
    raw[p++] = 0; // Filter: None
    for (let x = 0; x < size; x++) {
      const [r, g, b] = pixel((x + 0.5) / size, (y + 0.5) / size);
      raw[p++] = r; raw[p++] = g; raw[p++] = b; raw[p++] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6; // 8 Bit, RGBA
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

for (const [file, size] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) {
  writeFileSync(join(ROOT, file), encodePNG(size));
  console.log(file, size + 'x' + size);
}
