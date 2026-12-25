import type { StyleItem } from '../data/styles.ts';
import { boDau } from './search.ts';

export interface FileMau {
  loai: 'clip' | 'anh';
  url: string;
}

/** Máy chủ không cho trang khác tải file (không có CORS) và nguồn không ghi giấy phép để tự lưu. */
const BI_CHAN = /^https:\/\/github\.com\/user-attachments\//;
export const chanTai = (url: string) => BI_CHAN.test(url);

const laDong = (s: StyleItem) => s.isAnimatedDemo && /\.(gif|webp)(\?|$)/i.test(s.previewUrl) && s.category !== 'artmotion';

/** Clip và ảnh tĩnh có thể tải của một mẫu. */
export function fileCuaMau(s: StyleItem): FileMau[] {
  const clip = s.clipDayDu || s.demoVideoUrl || s.fileTai?.clip || (laDong(s) ? s.previewUrl : '');
  const anh = s.fileTai?.anh || s.previewUrl || s.demoVideoUrl;
  return [...(clip ? [{ loai: 'clip' as const, url: clip }] : []), ...(anh ? [{ loai: 'anh' as const, url: anh }] : [])];
}

const DUOI: Record<string, string> = { 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov', 'image/gif': 'gif', 'image/webp': 'webp', 'image/png': 'png', 'image/jpeg': 'jpg' };

/** Loại thật theo mấy byte đầu, vì máy chủ có thể báo sai loại. */
async function loaiThat(b: Blob): Promise<string> {
  const a = new Uint8Array(await b.slice(0, 12).arrayBuffer());
  const chu = String.fromCharCode(...a);
  if (chu.startsWith('\x89PNG')) return 'image/png';
  if (a[0] === 0xff && a[1] === 0xd8) return 'image/jpeg';
  if (chu.startsWith('GIF8')) return 'image/gif';
  if (chu.startsWith('RIFF') && chu.endsWith('WEBP')) return 'image/webp';
  if (chu.slice(4, 8) === 'ftyp') return chu.startsWith('qt', 8) ? 'video/quicktime' : 'video/mp4';
  if (a[0] === 0x1a && a[1] === 0x45) return 'video/webm';
  throw new Error('File không phải ảnh hoặc clip');
}

function veJpg(nguon: CanvasImageSource, w: number, h: number): Promise<Blob> {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const x = cv.getContext('2d')!;
  x.fillStyle = '#fff';
  x.fillRect(0, 0, w, h);
  x.drawImage(nguon, 0, 0, w, h);
  return new Promise((k, no) => cv.toBlob((b) => (b ? k(b) : no(new Error('Không tạo được ảnh'))), 'image/jpeg', 0.92));
}

/** Một khung của ảnh động (viTri từ 0 đến 1); trình duyệt không có ImageDecoder thì lấy khung đầu. */
async function motKhung(b: Blob, loai: string, viTri: number): Promise<Blob | null> {
  if (!('ImageDecoder' in window)) return null;
  const d = new ImageDecoder({ data: await b.arrayBuffer(), type: loai });
  try {
    await d.tracks.ready;
    await d.completed;
    const n = d.tracks.selectedTrack?.frameCount ?? 1;
    const { image } = await d.decode({ frameIndex: Math.floor(n * viTri) });
    const jpg = await veJpg(image, image.displayWidth, image.displayHeight);
    image.close();
    return jpg;
  } finally {
    d.close();
  }
}

async function tuVideo(url: string): Promise<Blob> {
  const v = document.createElement('video');
  v.muted = true;
  v.src = url;
  await new Promise((k, no) => ((v.onloadeddata = k), (v.onerror = no)));
  await new Promise((k) => ((v.onseeked = k), (v.currentTime = v.duration / 2)));
  return veJpg(v, v.videoWidth, v.videoHeight);
}

async function thanhAnhTinh(b: Blob, loai: string, viTri: number): Promise<Blob> {
  if (loai === 'image/png' || loai === 'image/jpeg') return b;
  const url = URL.createObjectURL(b);
  try {
    if (loai.startsWith('video/')) return await tuVideo(url);
    const khung = await motKhung(b, loai, viTri).catch(() => null);
    if (khung) return khung;
    const img = new Image();
    img.src = url;
    await img.decode();
    return await veJpg(img, img.naturalWidth, img.naturalHeight);
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Tải file về máy với tên theo phong cách. Lỗi thì ném ra để giao diện báo và đưa link gốc. */
export async function taiVe(s: StyleItem, f: FileMau): Promise<string> {
  const r = await fetch(f.url);
  if (!r.ok) throw new Error(`Máy chủ trả ${r.status}`);
  let b = await r.blob();
  let loai = await loaiThat(b);
  if (f.loai === 'anh') {
    // GIF người que thường có nhân vật ở đoạn đầu, giữa clip hay là cảnh phụ
    b = await thanhAnhTinh(b, loai, s.category === 'stickman' ? 1 / 6 : 1 / 2);
    loai = await loaiThat(b);
  }
  const ten = `${boDau(s.nameVi).replace(/ /g, '-') || s.id}-${f.loai}-mau.${DUOI[loai]}`;
  const url = URL.createObjectURL(new Blob([b], { type: loai }));
  const a = document.createElement('a');
  a.href = url;
  a.download = ten;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return ten;
}
