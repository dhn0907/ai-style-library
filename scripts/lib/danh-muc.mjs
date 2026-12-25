// Nội dung danh mục cho AI đọc, tính từ src/data/library.ts (đã phủ tên, lời tả, từ khóa tiếng Việt).
// generate-ai-native.mjs ghi ra public/, check-data.mjs so lại để không ai quên chạy.
import fs from 'node:fs';
import path from 'node:path';
import { STYLES } from '../../src/data/library.ts';

export const ROOT = path.join(import.meta.dirname, '../..');
const ORIGIN = 'https://ai-style-library.vercel.app';

/** Chèn tên, lời tả, từ khóa tiếng Việt lên đầu STYLE.md, sau phần khai báo --- nếu có. Prompt gốc giữ nguyên. */
export function themTiengViet(md, s) {
  const dau = /^---\r?\n[\s\S]*?\r?\n---\r?\n/.exec(md)?.[0] ?? '';
  const vi = [
    `> **Tên tiếng Việt:** ${s.nameVi}`,
    `> **Lời tả:** ${s.summaryVi}`,
    ...(s.tuKhoaVi?.length ? [`> **Từ khóa:** ${s.tuKhoaVi.join(', ')}`] : []),
  ].join('\n>\n');
  return `${dau}${dau ? '\n' : ''}${vi}\n\n${md.slice(dau.length).replace(/^\s+/, '')}`;
}

const TEN_NHOM = {
  custom: 'Tự sáng tạo (Signature Styles)',
  image: 'Ảnh AI (Midjourney, GPT Image 2, Nano Banana, Flux)',
  video: 'Video AI (Veo 3.1, Kling, Grok, Flow, Runway)',
  explainer: 'Explainer 3D & Motion Code (Remotion, HTML/Canvas)',
  artmotion: 'Art Motion (Hội họa chuyển động)',
  stickman: 'Stickman (Kể chuyện bằng người que)',
};

/** Map đường dẫn trong public/ sang nội dung file. */
export function taoDanhMuc() {
  const file = new Map();
  const ds = STYLES.map((s) => {
    const goc = fs.readFileSync(path.join(ROOT, 'styles', s.id, 'STYLE.md'), 'utf8');
    // public/styles giống hệt bản vite đưa lên web; bản ngắn /s/<id>.md có thêm phần tiếng Việt
    file.set(`styles/${s.id}/STYLE.md`, goc);
    file.set(`s/${s.id}.md`, themTiengViet(goc, s));
    return {
      id: s.id,
      tag: s.tag,
      nameVi: s.nameVi,
      nameEn: s.tenAnh || s.nameEn,
      category: s.category,
      subCategory: s.subCategory,
      aspectRatio: s.aspectRatio,
      summaryVi: s.summaryVi,
      keywordsVi: s.tuKhoaVi ?? [],
      ...(s.ngayThem ? { addedAt: s.ngayThem } : {}),
      bestFor: s.bestFor,
      compatibleTools: s.compatibleTools,
      styleMdUrl: `${ORIGIN}/s/${s.id}.md`,
      stylePrompt: s.stylePrompt,
    };
  });
  file.set('styles-index.json', JSON.stringify(ds, null, 2));

  const dong = [
    '# AI Style Library',
    '',
    `> Curated registry of ${ds.length} AI Image, AI Video, and Motion/Code visual styles with direct machine-readable STYLE.md specs. Names and descriptions are in Vietnamese; English name in parentheses.`,
    '',
    '## How AI Agents Use This Registry',
    `- Browse JSON index: ${ORIGIN}/styles-index.json`,
    `- Remote MCP endpoint: ${ORIGIN}/api/mcp`,
    '- Install as Agent Skill: `npx skills add dhn0907/ai-style-library`',
    `- Direct style spec URL pattern: ${ORIGIN}/s/<id>.md`,
    '',
  ];
  for (const nhom of new Set(ds.map((s) => s.category))) {
    const trong = ds.filter((s) => s.category === nhom);
    dong.push(`## ${TEN_NHOM[nhom] ?? nhom} (${trong.length})`);
    for (const s of trong) dong.push(`- [${s.nameVi}${s.nameEn !== s.nameVi ? ` / ${s.nameEn}` : ''} (${s.tag})](${s.styleMdUrl}): ${s.summaryVi}`);
    dong.push('');
  }
  file.set('llms.txt', dong.join('\n'));
  return file;
}
