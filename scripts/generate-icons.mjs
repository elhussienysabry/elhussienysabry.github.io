/**
 * Rasterises the ES favicon monogram into PNG icons with no image dependency.
 * Geometry mirrors public/favicon.svg (64 × 64 grid).
 */
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const INK = [0x15, 0x16, 0x1f];
const CREAM = [0xff, 0xfd, 0xf8];

const bars = [
  [12, 16, 6.5, 32],
  [12, 16, 16, 6.5],
  [12, 28.75, 13, 6.5],
  [12, 41.5, 16, 6.5],
  [36, 16, 16, 6.5],
  [36, 16, 6.5, 16],
  [36, 28.75, 16, 6.5],
  [49.5, 28.75, 6.5, 19.25],
  [36, 41.5, 16, 6.5],
];

const inRoundedSquare = (x, y, size, radius) => {
  if (x < 0 || y < 0 || x > size || y > size) return false;
  if (radius <= 0) return true;
  const cx = Math.min(Math.max(x, radius), size - radius);
  const cy = Math.min(Math.max(y, radius), size - radius);
  return (x - cx) ** 2 + (y - cy) ** 2 <= radius * radius;
};

const inBar = (x, y, scale, offset) =>
  bars.some(([bx, by, bw, bh]) => {
    const x0 = offset + bx * scale;
    const y0 = offset + by * scale;
    return x >= x0 && x < x0 + bw * scale && y >= y0 && y < y0 + bh * scale;
  });

function render(size, { radius = 14, padding = 0 } = {}) {
  const scale = (size - padding * 2) / 64;
  const offset = padding;
  const samples = 4;
  const pixels = Buffer.alloc(size * size * 4);

  for (let py = 0; py < size; py += 1) {
    for (let px = 0; px < size; px += 1) {
      let tileHits = 0;
      let inkHits = 0;
      for (let sy = 0; sy < samples; sy += 1) {
        for (let sx = 0; sx < samples; sx += 1) {
          const x = px + (sx + 0.5) / samples;
          const y = py + (sy + 0.5) / samples;
          const localRadius = radius * scale;
          const outside = radius <= 0 ? false : !inRoundedSquare(x - offset, y - offset, size - padding * 2, localRadius);
          if (outside) continue;
          tileHits += 1;
          if (inBar(x, y, scale, offset)) inkHits += 1;
        }
      }
      const total = samples * samples;
      const alpha = tileHits / total;
      const index = (py * size + px) * 4;
      if (alpha === 0) continue;
      const creamShare = inkHits / tileHits;
      const color = [0, 1, 2].map((channel) => Math.round(INK[channel] * (1 - creamShare) + CREAM[channel] * creamShare));
      pixels[index] = color[0];
      pixels[index + 1] = color[1];
      pixels[index + 2] = color[2];
      pixels[index + 3] = Math.round(alpha * 255);
    }
  }

  return pixels;
}

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

function encodePng(size, pixels) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8;
  header[9] = 6;
  const stride = size * 4 + 1;
  const raw = Buffer.alloc(stride * size);
  for (let row = 0; row < size; row += 1) {
    raw[row * stride] = 0;
    pixels.copy(raw, row * stride + 1, row * size * 4, (row + 1) * size * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const targets = [
  { file: 'public/favicon-32x32.png', size: 32, radius: 14 },
  { file: 'public/apple-touch-icon.png', size: 180, radius: 0 },
];

for (const target of targets) {
  const pixels = render(target.size, { radius: target.radius, padding: target.radius === 0 ? 10 : 0 });
  writeFileSync(join(root, target.file), encodePng(target.size, pixels));
  console.log(`wrote ${target.file}`);
}
