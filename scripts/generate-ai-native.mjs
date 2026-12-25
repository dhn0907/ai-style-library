#!/usr/bin/env node
// Ghi danh mục cho AI đọc: public/llms.txt, styles-index.json, s/<id>.md, styles/<id>/STYLE.md.
// Chạy lại mỗi khi đổi dữ liệu mẫu: node scripts/generate-ai-native.mjs (cần Node 22.18 trở lên). check:data báo nếu quên.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, taoDanhMuc } from './lib/danh-muc.mjs';

const file = taoDanhMuc();
for (const [ten, noiDung] of file) {
  const f = path.join(ROOT, 'public', ten);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, noiDung, 'utf8');
}
console.log(`Đã ghi ${file.size} file danh mục cho AI vào public/.`);
