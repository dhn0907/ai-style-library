import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const STYLES_TS = path.join(ROOT, 'src', 'data', 'styles.ts');
const DEMO_TS = path.join(ROOT, 'src', 'data', 'demo.ts');
const STYLES_SRC_DIR = path.join(ROOT, 'styles');
const PUBLIC_DIR = path.join(ROOT, 'public');
const PUBLIC_STYLES = path.join(PUBLIC_DIR, 'styles');
const PUBLIC_S = path.join(PUBLIC_DIR, 's');

// Parse STYLES JSON array from src/data/styles.ts
const rawTs = fs.readFileSync(STYLES_TS, 'utf8');
const m = rawTs.match(/export const STYLES: StyleItem\[\] = (\[[\s\S]*\]);\s*$/);
if (!m) throw new Error('Could not parse STYLES array');
const allStyles = JSON.parse(m[1]);

// Parse hidden IDs from TAM_AN in src/data/demo.ts if present
const hiddenIds = new Set();
if (fs.existsSync(DEMO_TS)) {
  const demoRaw = fs.readFileSync(DEMO_TS, 'utf8');
  const tamAnMatch = demoRaw.match(/export const TAM_AN[\s\S]*?=\s*\{([\s\S]*?)\};/);
  if (tamAnMatch) {
    for (const hm of tamAnMatch[1].matchAll(/['"]([^'"]+)['"]\s*:/g)) {
      hiddenIds.add(hm[1]);
    }
  }
}

const activeStyles = allStyles.filter((s) => !hiddenIds.has(s.id));

fs.mkdirSync(PUBLIC_STYLES, { recursive: true });
fs.mkdirSync(PUBLIC_S, { recursive: true });

const ORIGIN = 'https://ai-style-library.vercel.app';
const indexList = [];

for (const s of activeStyles) {
  const srcMdPath = path.join(STYLES_SRC_DIR, s.id, 'STYLE.md');
  let mdContent = '';
  if (fs.existsSync(srcMdPath)) {
    mdContent = fs.readFileSync(srcMdPath, 'utf8');
  } else if (s.fullStyleMd) {
    mdContent = s.fullStyleMd;
  } else {
    mdContent = [
      `# ${s.nameEn} (${s.nameVi})`,
      '',
      `- **Tag:** \`${s.tag}\``,
      `- **Category:** ${s.category} · ${s.subCategory}`,
      `- **Aspect Ratio:** ${s.aspectRatio}`,
      `- **Tools:** ${(s.compatibleTools || []).join(', ')}`,
      s.sourceUrl ? `- **Source:** ${s.sourceUrl}` : '',
      '',
      '## Summary',
      s.summaryVi,
      '',
      '## Prompt',
      '```',
      s.stylePrompt,
      '```',
    ].filter(Boolean).join('\n');
  }

  // Publish to BOTH /styles/<id>/STYLE.md (for Copy cho AI) and /s/<id>.md (short AI-native URL)
  const outStyleDir = path.join(PUBLIC_STYLES, s.id);
  fs.mkdirSync(outStyleDir, { recursive: true });
  fs.writeFileSync(path.join(outStyleDir, 'STYLE.md'), mdContent, 'utf8');
  fs.writeFileSync(path.join(PUBLIC_S, `${s.id}.md`), mdContent, 'utf8');

  indexList.push({
    id: s.id,
    tag: s.tag,
    nameVi: s.nameVi,
    nameEn: s.tenAnh || s.nameEn,
    category: s.category,
    subCategory: s.subCategory,
    aspectRatio: s.aspectRatio,
    summaryVi: s.summaryVi,
    bestFor: s.bestFor || [],
    compatibleTools: s.compatibleTools || [],
    styleMdUrl: `${ORIGIN}/s/${s.id}.md`,
    stylePrompt: s.stylePrompt,
  });
}

// Write public/styles-index.json
fs.writeFileSync(path.join(PUBLIC_DIR, 'styles-index.json'), JSON.stringify(indexList, null, 2), 'utf8');

// Write public/llms.txt (AI-readable index standard)
const byCat = {};
for (const item of indexList) {
  (byCat[item.category] ??= []).push(item);
}
const catNames = {
  custom: 'Tự sáng tạo (Signature Styles)',
  image: 'Ảnh AI (Midjourney, GPT Image 2, Nano Banana, Flux)',
  video: 'Video AI (Veo 3.1, Kling, Grok, Flow, Runway)',
  explainer: 'Explainer 3D & Motion Code (Remotion, HTML/Canvas)',
  artmotion: 'Art Motion (Hội họa chuyển động)',
  stickman: 'Stickman Storytelling',
};

const llmsLines = [
  '# AI Style Library',
  '',
  `> Curated registry of ${indexList.length} AI Image, AI Video, and Motion/Code visual styles with direct machine-readable STYLE.md specs.`,
  '',
  '## How AI Agents Use This Registry',
  `- Browse JSON index: ${ORIGIN}/styles-index.json`,
  `- Remote MCP endpoint: ${ORIGIN}/api/mcp`,
  '- Install as Agent Skill: `npx skills add dhn0907/ai-style-library`',
  `- Direct style spec URL pattern: ${ORIGIN}/s/<id>.md`,
  '',
];

for (const [cat, items] of Object.entries(byCat)) {
  llmsLines.push(`## ${catNames[cat] || cat} (${items.length})`);
  for (const it of items) {
    llmsLines.push(`- [${it.nameVi} (${it.tag})](${it.styleMdUrl}): ${it.summaryVi}`);
  }
  llmsLines.push('');
}

fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsLines.join('\n'), 'utf8');
console.log(`Generated AI-Native files: ${indexList.length} styles -> public/llms.txt, public/styles-index.json, public/s/*.md, public/styles/*/STYLE.md`);
