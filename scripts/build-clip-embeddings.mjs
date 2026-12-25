import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import { AutoProcessor, CLIPVisionModelWithProjection, RawImage } from '@huggingface/transformers';
import { TAT_CA } from '../src/data/library.ts';
import { TAM_AN } from '../src/data/demo.ts';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUT_FILE = path.join(PUBLIC_DIR, 'style-embeddings.json');
// Máy Windows dùng bản ffmpeg có sẵn này; máy khác lấy ffmpeg trong PATH hoặc biến FFMPEG
const FFMPEG = [process.env.FFMPEG, 'D:\\AI Agent\\projects\\01_video-affiliate-amazon\\factory\\tools\\ffmpeg\\ffmpeg-9.1-essentials_build\\bin\\ffmpeg.exe'].find((p) => p && fs.existsSync(p)) ?? 'ffmpeg';

// 1. Mọi mẫu trong kho (styles.ts và các file dữ liệu riêng), trừ mẫu tạm ẩn
const activeStyles = TAT_CA.filter((s) => !(s.id in TAM_AN));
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
  const candidate = s.biaUrl || s.previewUrl || '';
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
  if (vid) {
    const TMP_FRAME = path.join(os.tmpdir(), `clip-${process.pid}-${s.id}.jpg`);
    try {
      const target = vid.startsWith('/') ? path.join(PUBLIC_DIR, vid.slice(1)) : vid;
      if (!vid.startsWith('/') || fs.existsSync(target)) {
        execFileSync(FFMPEG, ['-y', '-ss', '1', '-i', target, '-frames:v', '1', '-q:v', '4', TMP_FRAME], {
          stdio: 'ignore',
          timeout: 15000,
        });
        if (fs.existsSync(TMP_FRAME)) {
          const img = await RawImage.read(TMP_FRAME);
          fs.unlinkSync(TMP_FRAME);
          return img;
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

// Tải ảnh 8 mẫu một lượt; tính vector lần lượt
const anh = [];
for (let i = 0; i < activeStyles.length; i++) {
  const s = activeStyles[i];
  if (i % 8 === 0) anh.push(...(await Promise.all(activeStyles.slice(i, i + 8).map((x) => loadStyleImage(x).catch(() => null)))));
  try {
    const img = anh[i];
    anh[i] = null;
    if (!img) {
      skipCount++;
      console.log(`  Không có hình: ${s.id}`);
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

const outObj = {
  model: MODEL_ID,
  dim: 512,
  count: okCount,
  vectors: embeddings,
};
fs.writeFileSync(OUT_FILE, JSON.stringify(outObj), 'utf8');
const kb = Math.round(fs.statSync(OUT_FILE).size / 1024);
console.log(`DONE! Saved ${okCount} CLIP visual embeddings (${skipCount} skipped) -> public/style-embeddings.json (${kb} KB)`);
