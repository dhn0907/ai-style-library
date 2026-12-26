// Đọc bề ngang, bề dọc của ảnh (webp, jpg, png) và clip mp4 ngay từ đầu file, không cần cài thêm công cụ.

function webp(b) {
  const loai = b.toString('latin1', 12, 16);
  if (loai === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  if (loai === 'VP8L') return [(b.readUInt32LE(21) & 0x3fff) + 1, ((b.readUInt32LE(21) >>> 14) & 0x3fff) + 1];
  if (loai === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}

function jpg(b) {
  for (let i = 2; i < b.length - 9; ) {
    const ma = b[i + 1];
    if (ma >= 0xc0 && ma <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(ma)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
}

/** Vào từng hộp moov > trak > tkhd, lấy track có hình; clip quay ngang bằng cờ xoay thì đổi chiều. */
function mp4(b, tu = 0, den = b.length) {
  for (let i = tu; i + 8 <= den; ) {
    let co = b.readUInt32BE(i);
    let dau = 8;
    if (co === 1) (co = Number(b.readBigUInt64BE(i + 8))), (dau = 16);
    if (co === 0) co = den - i;
    if (co < 8) return;
    const ten = b.toString('latin1', i + 4, i + 8);
    if (ten === 'moov' || ten === 'trak') {
      const kq = mp4(b, i + dau, i + co);
      if (kq) return kq;
    }
    if (ten === 'tkhd') {
      const cuoi = i + co;
      const [w, h] = [b.readUInt32BE(cuoi - 8) / 65536, b.readUInt32BE(cuoi - 4) / 65536];
      if (w && h) return b.readInt32BE(cuoi - 44) === 0 ? [h, w] : [w, h];
    }
    i += co;
  }
}

/** [ngang, dọc] của file, hoặc undefined nếu không đọc được. */
export function kichThuoc(b) {
  if (b.toString('latin1', 8, 12) === 'WEBP') return webp(b);
  if (b[0] === 0xff && b[1] === 0xd8) return jpg(b);
  if (b.toString('latin1', 1, 4) === 'PNG') return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.toString('latin1', 4, 8) === 'ftyp') return mp4(b);
}

/** Tỉ lệ ngang/dọc, ba số lẻ. */
export function tiLeCuaFile(b) {
  const k = kichThuoc(b);
  return k && Number((k[0] / k[1]).toFixed(3));
}
