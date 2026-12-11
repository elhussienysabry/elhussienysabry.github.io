import * as THREE from 'three';

/**
 * Canvas textures keep the scenes sharp with no image downloads.
 * Everything is drawn once per mount and reused.
 */

export function makeGridTexture(detail = 8, line = 'rgba(207, 238, 244, 0.16)', accent = false) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, size, size);

  ctx.strokeStyle = line;
  ctx.lineWidth = accent ? 1.4 : 1;
  const step = size / detail;
  for (let i = 1; i < detail; i += 1) {
    const p = Math.round(i * step) + 0.5;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  ctx.strokeStyle = accent ? 'rgba(127, 227, 242, 0.9)' : line;
  ctx.lineWidth = 2;
  const tick = size * 0.05;
  const corners: Array<[number, number, number, number]> = [
    [0, 0, 1, 1],
    [size, 0, -1, 1],
    [0, size, 1, -1],
    [size, size, -1, -1],
  ];
  for (const [x, y, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x + dx * size * 0.02, y + dy * size * 0.02);
    ctx.lineTo(x + dx * (size * 0.02 + tick), y + dy * size * 0.02);
    ctx.moveTo(x + dx * size * 0.02, y + dy * size * 0.02);
    ctx.lineTo(x + dx * size * 0.02, y + dy * (size * 0.02 + tick));
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Soft round contact shadow. */
export function makeShadowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 8, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(0, 0, 0, 0.6)');
  gradient.addColorStop(0.55, 'rgba(0, 0, 0, 0.24)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

/** Soft radial pool, tinted at draw time. */
export function makeGlowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
  gradient.addColorStop(0.4, 'rgba(255, 255, 255, 0.16)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Engineering nameplate: a smoked plaque with a cyan index and a mono caption.
 * Drawn as a sprite so it always faces the camera and stays legible.
 */
export function makeTagTexture(code: string, label: string) {
  const w = 760;
  const h = 150;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(12, 17, 19, 0.86)';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(127, 227, 242, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, w - 3, h - 3);

  ctx.fillStyle = 'rgba(127, 227, 242, 0.95)';
  ctx.fillRect(24, 32, 5, 86);

  ctx.textBaseline = 'middle';
  ctx.font = '600 54px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(127, 227, 242, 0.95)';
  ctx.fillText(code, 46, 76);

  const codeWidth = ctx.measureText(code).width;
  ctx.font = '500 54px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(239, 246, 247, 0.95)';
  ctx.fillText(label, 46 + codeWidth + 24, 76);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** A tiny analytical chart, used on the serving panel of the hero scene. */
export function makeChartTexture() {
  const w = 480;
  const h = 300;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#101619';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(207, 238, 244, 0.14)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 5; i += 1) {
    const y = (h - 60) * (i / 5) + 24;
    ctx.beginPath();
    ctx.moveTo(28, y);
    ctx.lineTo(w - 24, y);
    ctx.stroke();
  }

  const bars = [0.32, 0.5, 0.42, 0.7, 0.58, 0.86, 0.74];
  const bw = (w - 72) / bars.length;
  bars.forEach((value, i) => {
    const bh = (h - 92) * value;
    const x = 36 + i * bw;
    ctx.fillStyle = i === bars.length - 2 ? '#7fe3f2' : 'rgba(160, 196, 208, 0.5)';
    ctx.fillRect(x, h - 40 - bh, bw * 0.56, bh);
  });

  ctx.fillStyle = 'rgba(207, 238, 244, 0.6)';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText('DAILY REVENUE', 32, 34);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
