import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const outDir = path.resolve(process.cwd(), 'public', 'icons');
fs.mkdirSync(outDir, { recursive: true });

// CRC32 table for valid PNG chunks
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  const crcVal = crc32(Buffer.concat([typeBuf, data]));
  crcBuf.writeUInt32BE(crcVal, 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePNG(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0; // filter None
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

function blendPixel(buf, idx, r, g, b, a) {
  const alpha = Math.max(0, Math.min(1, a));
  if (alpha <= 0) return;
  const inv = 1 - alpha;
  buf[idx] = Math.round(r * alpha + buf[idx] * inv);
  buf[idx + 1] = Math.round(g * alpha + buf[idx + 1] * inv);
  buf[idx + 2] = Math.round(b * alpha + buf[idx + 2] * inv);
  buf[idx + 3] = 255;
}

// Signed distance to a rounded tactical shield centered at (0.5, 0.52)
function shieldSDF(nx, ny) {
  // Map to [-1, 1] space
  const x = Math.abs(nx - 0.5) / 0.31;
  const y = (ny - 0.5) / 0.34;
  // Top edge at y = -0.95, sides taper inward below y = 0.05 to a point at y = 1.0
  const maxW = y < 0.05 ? 1.0 : Math.max(0.01, 1.0 - Math.pow((y - 0.05) / 0.95, 1.35));
  const dx = x - maxW;
  const dyTop = -0.92 - y;
  const dyBot = y - 1.0;
  return Math.max(dx, dyTop, dyBot);
}

function renderIcon(size) {
  const buf = Buffer.alloc(size * size * 4);

  // Colors
  const bg = [11, 31, 58]; // #0B1F3A
  const card = [17, 41, 75]; // #11294B
  const cyan = [25, 195, 214]; // #19C3D6
  const emerald = [16, 185, 129]; // #10B981

  const pxSize = 1 / size;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const nx = (x + 0.5) / size;
      const ny = (y + 0.5) / size;

      // Base navy background with subtle radial glow
      const distCenter = Math.hypot(nx - 0.5, ny - 0.5);
      const glow = Math.max(0, 1 - distCenter * 1.8) * 0.25;
      buf[idx] = Math.round(bg[0] + (card[0] - bg[0]) * glow);
      buf[idx + 1] = Math.round(bg[1] + (card[1] - bg[1]) * glow);
      buf[idx + 2] = Math.round(bg[2] + (card[2] - bg[2]) * glow);
      buf[idx + 3] = 255;

      // Subtle grid lines
      if ((x % Math.round(size / 8) === 0 || y % Math.round(size / 8) === 0) && distCenter < 0.45) {
        blendPixel(buf, idx, cyan[0], cyan[1], cyan[2], 0.06);
      }

      // Shield fill & border
      const sd = shieldSDF(nx, ny);
      const aa = 1.8 * pxSize * 3;
      if (sd < aa) {
        const fillAlpha = Math.max(0, Math.min(1, (aa - sd) / (2 * aa)));
        blendPixel(buf, idx, card[0], card[1], card[2], fillAlpha * 0.96);
      }

      // Cyan outer shield border
      const borderWidth = 0.055;
      const borderDist = Math.abs(sd + borderWidth * 0.5);
      if (borderDist < borderWidth * 0.5 + aa) {
        const bAlpha = Math.max(0, Math.min(1, (borderWidth * 0.5 + aa - borderDist) / (2 * aa)));
        blendPixel(buf, idx, cyan[0], cyan[1], cyan[2], bAlpha);
      }

      // Inner radar rings & terminal chevron inside shield
      const cx = nx - 0.5;
      const cy = ny - 0.48;
      const r = Math.hypot(cx, cy);
      if (sd < -0.09) {
        // Radar ring
        if (Math.abs(r - 0.14) < 0.012) {
          blendPixel(buf, idx, cyan[0], cyan[1], cyan[2], 0.35);
        }
        // Tactical chevron ">_" inside shield
        const inTopArm = cx >= -0.09 && cx <= 0.01 && Math.abs((cy + 0.01) - (cx + 0.09) * 0.75) < 0.018;
        const inBotArm = cx >= -0.09 && cx <= 0.01 && Math.abs((cy - 0.01) + (cx + 0.09) * 0.75) < 0.018;
        const inUnderscore = cx >= 0.025 && cx <= 0.105 && Math.abs(cy - 0.065) < 0.016;
        if (inTopArm || inBotArm) {
          blendPixel(buf, idx, 240, 249, 255, 0.95);
        } else if (inUnderscore) {
          blendPixel(buf, idx, emerald[0], emerald[1], emerald[2], 0.98);
        }
      }
    }
  }

  return encodePNG(size, size, buf);
}

const targets = [
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'icon-192.png', size: 192 },
  { name: 'icon-512.png', size: 512 },
];

for (const t of targets) {
  const png = renderIcon(t.size);
  const outPath = path.join(outDir, t.name);
  fs.writeFileSync(outPath, png);
  console.log(`Generated ${outPath} (${png.length} bytes)`);
}
