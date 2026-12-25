// Lõi tìm kiếm dùng chung cho ô tìm trên web (search.ts) và api/mcp.js. JavaScript thuần để hàm trên Vercel nạp thẳng được.
import { CHU_DEM, KHUNG, LOAI, Y_TIM } from '../data/y-tim.js';

/** Bỏ dấu tiếng Việt, đ thành d, mọi ký tự khác chữ và số thành dấu cách. */
export function boDau(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

const THANH = /[\u0300\u0301\u0303\u0309\u0323]/g;

/** Giữ dấu nhưng dời dấu thanh ra cuối chữ, để "hóa" bằng "hoá" và "bán" không khớp đầu chữ "bánh". */
export function giuDau(text) {
  return text
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ')
    .trim()
    .split(' ')
    .map((c) => c.replace(THANH, '') + (c.match(THANH) ?? []).join(''))
    .join(' ');
}

/** Từ ghép viết giống hệt nhưng khác nghĩa: gõ "tiền" không ra "tiền sử". */
const KHAC_NGHIA = { tiền: ['tiền sử', 'tiền đề', 'tiền cảnh', 'tiền tuyến', 'tiền nhân'] };

/** Điểm càng nhỏ càng khớp: trọn chữ trước đầu chữ, rồi theo thứ tự trường. Không khớp thì -1. */
function diem(tang, cum) {
  const tron = tang.findIndex((t) => t.includes(` ${cum} `));
  if (tron >= 0) return tron;
  const dau = tang.findIndex((t) => t.includes(` ${cum}`));
  return dau >= 0 ? tang.length + dau : -1;
}

/** Lọc và xếp theo điểm; bằng điểm thì giữ thứ tự gốc. */
function xep(items, tinh) {
  return items
    .map((s) => [tinh(s), s])
    .filter(([d]) => d >= 0)
    .sort(([a], [b]) => a - b)
    .map(([, s]) => s);
}

/** Mẫu có đủ các chữ, xếp theo tổng điểm. */
const duChu = (items, q, tangCua) =>
  xep(items, (s) => {
    const ds = q.split(' ').map((c) => diem(tangCua(s), c));
    return ds.includes(-1) ? -1 : ds.reduce((a, b) => a + b, 0);
  });

// ===== Hiểu ý câu gõ =====
const cum = (ds) => ds.map((x) => ({ dau: giuDau(x).split(' '), khong: boDau(x).split(' ') }));
const TU_DIEN = [
  ...Y_TIM.flatMap((y) => cum(y.go).map((c) => ({ ...c, y }))),
  ...KHUNG.flatMap((k) => cum(k.go).map((c) => ({ ...c, khung: k }))),
  ...cum(LOAI.dong).map((c) => ({ ...c, loai: 'dong' })),
  ...cum(LOAI.tinh).map((c) => ({ ...c, loai: 'tinh' })),
  ...cum(CHU_DEM).map((c) => ({ ...c, dem: true })),
].sort((a, b) => b.dau.length - a.dau.length);
const DO = new Map(Y_TIM.map((y) => [y, { tu: [...y.go, ...y.khop].map(giuDau), nhom: y.nhom ?? [] }]));

/** Tách câu gõ thành các ý đã biết và chữ còn lại; cụm dài được nhận trước. Không nhận ra ý nào thì trả null. */
function tachY(query) {
  const chu = giuDau(query).split(' ').filter(Boolean);
  const y = { y: new Set(), khung: null, loai: null, con: [] };
  for (let i = 0; i < chu.length; ) {
    const hop = TU_DIEN.find(({ dau, khong }) => dau.every((d, j) => {
      const c = chu[i + j];
      // Chữ gõ không dấu khớp cả cụm có dấu, trừ cụm một chữ vì dễ nhầm nghĩa
      return c !== undefined && (c === d || (dau.length > 1 && c === khong[j]));
    }));
    if (!hop) y.con.push(chu[i]);
    else if (hop.y) y.y.add(hop.y);
    else if (hop.khung) y.khung = hop.khung;
    else if (hop.loai) y.loai = hop.loai;
    if (hop?.khung && ['video', 'clip'].includes(hop.dau[0])) y.loai = 'dong';
    if (hop?.khung && hop.khong[0] === 'anh') y.loai = 'tinh';
    i += hop?.dau.length ?? 1;
  }
  return y.y.size || y.khung ? y : null;
}

/** 0 khi khung đúng tỷ lệ ấy, 1 khi mẫu ưu tiên tỷ lệ ấy, 2 khi chỉ dùng được cả tỷ lệ ấy, -1 khi không hợp. */
function diemKhung(s, khung) {
  const co = (s.aspectRatio ?? '').split('/').map((x) => x.trim());
  const i = co.findIndex((x) => khung.tyLe.includes(x));
  return i < 0 ? -1 : co.length === 1 ? 0 : i === 0 ? 1 : 2;
}
const dungLoai = (s, loai) => !loai || (loai === 'tinh' ? s.category === 'image' : s.category !== 'image');

/**
 * Tìm và xếp hạng. `tangCua(s)` trả { coDau, khongDau }: các trường xếp theo độ quan trọng, mỗi trường là chuỗi có dấu cách hai đầu.
 * 1. Khớp nguyên cụm đã gõ đứng đầu (gõ có dấu thì xét đúng dấu trước, không ra mới bỏ dấu).
 * 2. Thêm mẫu cùng ý: từ cùng nghĩa, khung dọc/ngang, ảnh hay video.
 * 3. Không nhận ra ý nào thì tìm mẫu có đủ các chữ như cũ.
 */
export function timMau(items, query, tangCua) {
  const q = boDau(query);
  // Chỉ gõ ký hiệu (vd "@@") thì không có gì để tìm
  if (!q) return query.trim() ? [] : items;
  const qDau = giuDau(query);
  const coDau = qDau !== q;
  const bo = (KHAC_NGHIA[query.trim().normalize('NFC').toLowerCase()] ?? []).map(giuDau);
  const dau = (s) => (bo.length ? tangCua(s).coDau.map((t) => bo.reduce((a, b) => a.split(` ${b} `).join(' '), t)) : tangCua(s).coDau);
  const khong = (s) => tangCua(s).khongDau;

  const y = tachY(query);
  const nguyenCum = coDau ? xep(items, (s) => diem(dau(s), qDau)) : [];
  if (y) {
    const hop = (s) => (!y.khung || diemKhung(s, y.khung) >= 0) && dungLoai(s, y.loai);
    // Cùng nơi khớp thì mẫu thuộc nhóm con của ý ấy đứng trước
    const hangNhom = (s) => Math.min(...[...y.y].map((m) => DO.get(m).nhom.indexOf(s.subCategory)).map((i) => (i < 0 ? 9 : i)), 9) / 10;
    // Gõ đúng một chữ đã hiểu nghĩa thì chỉ lấy trọn chữ: "son" không ra "song"
    const tronChu = !q.includes(' ');
    const truoc = xep(items, (s) => {
      const tang = coDau ? dau(s) : khong(s);
      const d = hop(s) ? diem(tang, coDau ? qDau : q) : -1;
      // Câu có "video", "ảnh", "dọc"... là câu lọc: chỉ tên, từ khóa, lời tả chứa nguyên câu mới được đứng đầu
      const sau = (y.khung || y.loai) && d % tang.length > 2;
      return d < 0 || sau || (tronChu && d >= tang.length) ? -1 : d + hangNhom(s);
    });
    const diemY = (s, mot) => {
      const { tu, nhom } = DO.get(mot);
      // Bỏ trường cuối: tên nhóm "Quảng cáo & mở hộp" không có nghĩa mẫu nào trong đó cũng là mở hộp
      const t = tangCua(s).coDau.slice(0, -1);
      const ds = tu.map((x) => t.findIndex((g) => g.includes(` ${x} `))).filter((d) => d >= 0);
      if (nhom.includes(s.subCategory)) ds.push(t.length);
      return ds.length ? Math.min(...ds) : -1;
    };
    // Đúng khung quan trọng hơn khớp ở trường nào; gõ "video" thì Video AI đứng trước
    const cong = (s) => (y.khung ? diemKhung(s, y.khung) * 20 : 0) + (y.loai === 'dong' && s.category !== 'video' ? 1 : 0) + hangNhom(s);
    let them = xep(items, (s) => {
      if (!hop(s)) return -1;
      const ds = [...y.y].map((m) => diemY(s, m));
      for (const c of y.con) ds.push(boDau(c) === c ? diem(khong(s), c) : diem(tangCua(s).coDau, c));
      return ds.includes(-1) ? -1 : ds.reduce((a, b) => a + b, 0) * 2 + cong(s);
    });
    // Không mẫu nào đủ mọi ý ("mở hộp trang sức") thì lấy mẫu được nhiều ý nhất
    if (!truoc.length && !them.length && y.y.size > 1)
      them = xep(items, (s) => {
        const co = [...y.y].map((m) => diemY(s, m)).filter((d) => d >= 0);
        return !hop(s) || !co.length ? -1 : (y.y.size - co.length) * 100 + Math.min(...co) * 2 + cong(s);
      });
    const co = new Set(truoc);
    const kq = [...truoc, ...them.filter((s) => !co.has(s))];
    if (kq.length) return kq;
  }

  if (coDau) {
    const kq = nguyenCum.length ? nguyenCum : duChu(items, qDau, dau);
    if (kq.length) return kq;
  }
  const kq = xep(items, (s) => diem(khong(s), q));
  if (kq.length) return kq;
  const du = duChu(items, q, khong);
  return du.length ? du : xep(items, (s) => khong(s).findIndex((t) => t.includes(q)));
}

/** Đổi các trường của một mẫu thành chuỗi để dò; giữ lại để lần gõ sau khỏi tính lại. */
export function boNhoTang(cacTruong) {
  const nho = new WeakMap();
  return (s) => {
    let v = nho.get(s);
    if (!v) {
      const gop = (f) => cacTruong(s).map((t) => t.map((x) => ` ${f(x ?? '')} `).join('\n'));
      v = { coDau: gop(giuDau), khongDau: gop(boDau) };
      nho.set(s, v);
    }
    return v;
  };
}
