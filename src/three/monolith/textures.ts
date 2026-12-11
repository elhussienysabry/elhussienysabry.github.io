import * as THREE from 'three';

/**
 * Small canvas textures keep the scene sharp without downloading image assets.
 * A grid plate is drawn once per mount and reused by every slab.
 */
export function makeGridTexture(detail = 8, line = 'rgba(237, 231, 217, 0.16)', accent = false) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, size, size);

  // Faint field grid.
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

  // Registration ticks at the corners.
  ctx.strokeStyle = accent ? 'rgba(181, 96, 58, 0.9)' : line;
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

/** Soft round contact shadow, used under the stack. */
export function makeShadowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 8, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
  gradient.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}
