#!/usr/bin/env node
// Kiểm mọi link ngoài của mẫu đang hiện (hình, clip, mã demo) còn sống và đúng loại: npm run check:links
// Dùng GET kèm Range vì github.com/user-attachments từ chối HEAD.
import { STYLES } from '../src/data/library.ts';

const links = STYLES.flatMap((s) => [
  ...[s.previewUrl, s.biaUrl, s.demoVideoUrl].filter((u) => u?.startsWith('http')).map((u) => [s.id, u, /^(image|video)\//]),
  // Mã demo phải là chữ thuần để công cụ tải trang của AI đọc được
  ...(s.demoMaUrl?.startsWith('http') ? [[s.id, s.demoMaUrl, /^text\/plain/]] : []),
]);
const nguon = [...new Set(STYLES.map((s) => s.sourceUrl.split('#')[0]).filter(Boolean))];
links.push(...nguon.map((u) => ['nguồn', u, /^text\/html/]));
const hong = [];
async function thu([id, u, dung]) {
  let ly = '';
  for (let lan = 0; lan < 4; lan++) {
    // GitHub trả 429/503 khi gọi dồn: nghỉ rồi thử lại
    if (lan) await new Promise((k) => setTimeout(k, 2000 * 2 ** lan));
    try {
      const r = await fetch(u, { headers: { range: 'bytes=0-0' }, signal: AbortSignal.timeout(10000) });
      const loai = r.headers.get('content-type') ?? '';
      await r.body?.cancel();
      if ((r.status === 200 || r.status === 206) && dung.test(loai)) return;
      ly = `${r.status} ${loai}`;
    } catch (e) {
      ly = e.name;
    }
  }
  hong.push(`[${id}] ${ly}: ${u}`);
}
const hang = [...links];
await Promise.all(Array.from({ length: 8 }, async () => { for (let l; (l = hang.pop()); ) await thu(l); }));
if (hong.length) {
  console.error(`${hong.length}/${links.length} link hỏng:\n- ${hong.join('\n- ')}`);
  process.exit(1);
}
console.log(`${links.length} link hình, clip, mã demo và nguồn đều sống.`);
