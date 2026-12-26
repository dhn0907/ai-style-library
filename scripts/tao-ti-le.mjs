#!/usr/bin/env node
// Ghi src/data/ti-le-hinh.ts: tỉ lệ ngang/dọc thật của hình trên thẻ, để web dựng khung đúng trước khi hình tải xong.
// Dùng: node scripts/tao-ti-le.mjs   (chạy lại mỗi khi thêm mẫu hoặc đổi hình; check:data báo nếu quên)
// Hình ở máy chủ ngoài chỉ tải một lần rồi giữ số cũ; thêm --lai để đo lại cả những hình đó.
import fs from 'node:fs';
import path from 'node:path';
import { STYLES } from '../src/data/library.ts';
import { TI_LE } from '../src/data/ti-le-hinh.ts';
import { tiLeCuaFile } from './lib/kich-thuoc.mjs';

const goc = path.join(import.meta.dirname, '..');
const lai = process.argv.includes('--lai');
const theoTiLe = new Map();
const hong = [];
for (const s of STYLES) {
  if (s.customDemo) continue;
  const u = s.demoVideoUrl || s.biaUrl || s.previewUrl;
  let t = !u.startsWith('/') && !lai ? TI_LE.get(s.id) : undefined;
  if (!t) {
    const b = u.startsWith('/') ? fs.readFileSync(path.join(goc, 'public', u)) : Buffer.from(await (await fetch(u)).arrayBuffer());
    t = tiLeCuaFile(b);
  }
  if (!t) hong.push(`${s.id}: ${u}`);
  else theoTiLe.set(t, [...(theoTiLe.get(t) ?? []), s.id]);
}
if (hong.length) {
  console.error(`Không đọc được tỉ lệ, chưa ghi file:\n- ${hong.join('\n- ')}`);
  process.exit(1);
}
const dong = [...theoTiLe].sort(([a], [b]) => a - b).map(([t, ids]) => `  [${t}, '${ids.join(' ')}'],`);
fs.writeFileSync(
  path.join(goc, 'src/data/ti-le-hinh.ts'),
  `// File do scripts/tao-ti-le.mjs sinh ra, không sửa tay. Mỗi dòng: tỉ lệ ngang/dọc thật của hình trên thẻ, rồi id các mẫu.
const THEO_TI_LE: [number, string][] = [
${dong.join('\n')}
];

export const TI_LE = new Map(THEO_TI_LE.flatMap(([tiLe, ids]) => ids.split(' ').map((id) => [id, tiLe] as const)));
`,
);
console.log(`Đã ghi tỉ lệ của ${[...theoTiLe.values()].flat().length} mẫu, ${theoTiLe.size} tỉ lệ khác nhau.`);
