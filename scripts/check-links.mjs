#!/usr/bin/env node
// Kiểm mọi link hình/clip ngoài còn sống và đúng loại: npm run check:links
// Dùng GET kèm Range vì github.com/user-attachments từ chối HEAD.
import { STYLES } from '../src/data/library.ts';

const links = STYLES.flatMap((s) => [s.previewUrl, s.demoVideoUrl].filter((u) => u?.startsWith('http')).map((u) => [s.id, u]));
const hong = [];
async function thu([id, u]) {
  let ly = '';
  for (let lan = 0; lan < 3; lan++) {
    try {
      const r = await fetch(u, { headers: { range: 'bytes=0-0' }, signal: AbortSignal.timeout(10000) });
      const loai = r.headers.get('content-type') ?? '';
      await r.body?.cancel();
      if ((r.status === 200 || r.status === 206) && /^(image|video)\//.test(loai)) return;
      ly = `${r.status} ${loai}`;
    } catch (e) {
      ly = e.name;
    }
  }
  hong.push(`[${id}] ${ly}: ${u}`);
}
const hang = [...links];
await Promise.all(Array.from({ length: 16 }, async () => { for (let l; (l = hang.pop()); ) await thu(l); }));
if (hong.length) {
  console.error(`${hong.length}/${links.length} link hỏng:\n- ${hong.join('\n- ')}`);
  process.exit(1);
}
console.log(`${links.length} link hình và clip đều sống.`);
