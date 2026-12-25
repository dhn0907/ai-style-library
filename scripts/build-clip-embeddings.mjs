import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { AutoProcessor, CLIPVisionModelWithProjection, RawImage } from '@huggingface/transformers';

const ROOT = process.cwd();
const STYLES_TS = path.join(ROOT, 'src', 'data', 'styles.ts');
const DEMO_TS = path.join(ROOT, 'src', 'data', 'demo.ts');
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUT_FILE = path.join(PUBLIC_DIR, 'style-embeddings.json');
const TMP_FRAME = path.join(ROOT, 'scripts', '_tmp_clip_frame.jpg');
const FFMPEG = 'D:\\AI Agent\\projects\\01_video-affiliate-amazon\\factory\\tools\\ffmpeg\\ffmpeg-9.1-essentials_build\\bin\\ffmpeg.exe';

// 1. Parse STYLES + DEMO overrides + TAM_AN
const rawTs = fs.readFileSync(STYLES_TS, 'utf8');
const m = rawTs.match(/export const STYLES: StyleItem\[\] = (\[[\s\S]*\]);\s*$/);
if (!m) throw new Error('Could not parse STYLES');
const allStyles = JSON.parse(m[1]);

const hiddenIds = new Set();
const previewOverrides = new Map();
if (fs.existsSync(DEMO_TS)) {
  const demoRaw = fs.readFileSync(DEMO_TS, 'utf8');
  const tamAnMatch = demoRaw.match(/export const TAM_AN[\s\S]*?=\s*\{([\s\S]*?)\};/);
  if (tamAnMatch) {
    for (const hm of tamAnMatch[1].matchAll(/['"]([^'"]+)['"]\s*:/g)) hiddenIds.add(hm[1]);
  }
  // Extract local previewUrl / biaUrl overrides if present
  for (const dm of demoRaw.matchAll(/['"]([a-z0-9-]+)['"]\s*:\s*\{([^}]+)\}/gi)) {
    const id = dm[1];
    const body = dm[2];
    const pm = body.match(/(?:previewUrl|biaUrl)\s*:\s*['"]([^'"]+)['"]/);
    if (pm) previewOverrides.set(id, pm[1]);
  }
}

const activeStyles = allStyles.filter((s) => !hiddenIds.has(s.id));
console.log(`Active styles to embed: ${activeStyles.length}`);

// 2. Load CLIP Vision model (exact same model used in browser!)
const MODEL_ID = 'Xenova/clip-vit-base-patch32';
console.log(`Loading ${MODEL_ID} (q8)...`);
const processor = await AutoProcessor.from_pretrained(MODEL_ID);
const visionModel = await CLIPVisionModelWithProjection.from_pretrained(MODEL_ID, { dtype: 'q8' });

function toInt8Base64(floatArr) {
  let norm = 0;
  for (let i = 0; i < floatArr.length; i++) norm += floatArr[i] * floatArr[i];
  norm = Math.sqrt(norm) || 1;
  const bytes = new Int8Array(floatArr.length);
  for (let i = 0; i < floatArr.length; i++) {
    const v = Math.max(-1, Math.min(1, floatArr[i] / norm));
    bytes[i] = Math.round(v * 127);
  }
  return Buffer.from(bytes.buffer).toString('base64');
}

async function loadStyleImage(s) {
  const candidate = previewOverrides.get(s.id) || s.previewUrl || '';
  // Try image URL (local or remote)
  if (candidate && !candidate.endsWith('.mp4') && !candidate.endsWith('.webm')) {
    try {
      const target = candidate.startsWith('/') ? path.join(PUBLIC_DIR, candidate.slice(1)) : candidate;
      if (candidate.startsWith('/') && !fs.existsSync(target)) throw new Error('local missing');
      return await RawImage.read(target);
    } catch {
      // fall through
    }
  }
  // Try extracting 1 frame from demoVideoUrl via ffmpeg
  const vid = s.demoVideoUrl || '';
  if (vid && fs.existsSync(FFMPEG)) {
    try {
      const target = vid.startsWith('/') ? path.join(PUBLIC_DIR, vid.slice(1)) : vid;
      if (!vid.startsWith('/') || fs.existsSync(target)) {
        execFileSync(FFMPEG, ['-y', '-ss', '1', '-i', target, '-frames:v', '1', '-q:v', '4', TMP_FRAME], {
          stdio: 'ignore',
          timeout: 15000,
        });
        if (fs.existsSync(TMP_FRAME)) {
          return await RawImage.read(TMP_FRAME);
        }
      }
    } catch {
      // fall through
    }
  }
  return null;
}

const embeddings = {};
let okCount = 0;
let skipCount = 0;

for (let i = 0; i < activeStyles.length; i++) {
  const s = activeStyles[i];
  try {
    const img = await loadStyleImage(s);
    if (!img) {
      skipCount++;
      continue;
    }
    const inputs = await processor(img);
    const { image_embeds } = await visionModel(inputs);
    embeddings[s.id] = toInt8Base64(image_embeds.data);
    okCount++;
    if (okCount % 25 === 0) console.log(`  Embedded ${okCount}/${activeStyles.length}...`);
  } catch (err) {
    skipCount++;
  }
}

if (fs.existsSync(TMP_FRAME)) fs.unlinkSync(TMP_FRAME);

const outObj = {
  model: MODEL_ID,
  dim: 512,
  count: okCount,
  vectors: embeddings,
};
fs.writeFileSync(OUT_FILE, JSON.stringify(outObj), 'utf8');
const kb = Math.round(fs.statSync(OUT_FILE).size / 1024);
console.log(`DONE! Saved ${okCount} CLIP visual embeddings (${skipCount} skipped) -> public/style-embeddings.json (${kb} KB)`);
