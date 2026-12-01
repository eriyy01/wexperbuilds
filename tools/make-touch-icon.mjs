import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const size = 180;
const bg = [243, 232, 225, 255];
const ink = [43, 35, 32, 255];
const radius = 30;
const scale = size / 24;

const raw = Buffer.alloc(size * (size * 4 + 1));
for (let y = 0; y < size; y++) {
  const row = y * (size * 4 + 1);
  raw[row] = 0;
  for (let x = 0; x < size; x++) {
    const i = row + 1 + x * 4;
    let px = bg;
    const gx = x / scale, gy = y / scale;
    const inFrame = gx >= 1 && gx < 23 && gy >= 1 && gy < 23 && !(gx > 2 && gx < 22 && gy > 2 && gy < 22);
    const inTall = gx >= 5 && gx < 11 && gy >= 5 && gy < 19 && (gy >= 8 || gx >= 13 - gy);
    const inLow = gx >= 13 && gx < 21 && gy >= 13 && gy < 19 && (gy <= 16 || gx <= 21 - (gy - 16));
    if (inFrame || inTall || inLow) px = ink;
    const cx = x < radius ? radius : x > size - radius ? size - radius : x;
    const cy = y < radius ? radius : y > size - radius ? size - radius : y;
    const dx = x - cx, dy = y - cy;
    if (dx * dx + dy * dy > radius * radius) px = [0, 0, 0, 0];
    raw[i] = px[0]; raw[i + 1] = px[1]; raw[i + 2] = px[2]; raw[i + 3] = px[3];
  }
}

function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) {
    c ^= byte;
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]);
const out = path.join(process.cwd(), 'site', 'apple-touch-icon.png');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, png);
console.log(`wrote ${out} (${png.length} bytes)`);
