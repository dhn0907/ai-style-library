import { AutoProcessor, CLIPVisionModelWithProjection, RawImage, env } from '@huggingface/transformers';

// Run fully in browser using HuggingFace CDN (0 server cost, 0 Boss tokens)
env.allowLocalModels = false;
env.useBrowserCache = true;

const MODEL_ID = 'Xenova/clip-vit-base-patch32';

interface EmbeddingStore {
  model: string;
  dim: number;
  count: number;
  vectors: Record<string, string>;
}

let cachedProcessor: Awaited<ReturnType<typeof AutoProcessor.from_pretrained>> | null = null;
let cachedVision: Awaited<ReturnType<typeof CLIPVisionModelWithProjection.from_pretrained>> | null = null;
let cachedDb: Record<string, Float32Array> | null = null;

function decodeBase64Int8(b64: string): Float32Array {
  const bin = atob(b64);
  const len = bin.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
  const int8 = new Int8Array(bytes.buffer);
  const out = new Float32Array(len);
  let norm = 0;
  for (let i = 0; i < len; i++) {
    out[i] = int8[i] / 127;
    norm += out[i] * out[i];
  }
  norm = Math.sqrt(norm) || 1;
  for (let i = 0; i < len; i++) out[i] /= norm;
  return out;
}

function normalizeVec(arr: Float32Array | number[]): Float32Array {
  const out = new Float32Array(arr.length);
  let norm = 0;
  for (let i = 0; i < arr.length; i++) norm += arr[i] * arr[i];
  norm = Math.sqrt(norm) || 1;
  for (let i = 0; i < arr.length; i++) out[i] = arr[i] / norm;
  return out;
}

function dotProduct(a: Float32Array, b: Float32Array): number {
  let sum = 0;
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) sum += a[i] * b[i];
  return sum;
}

async function ensureDb(): Promise<Record<string, Float32Array>> {
  if (cachedDb) return cachedDb;
  const res = await fetch('/style-embeddings.json');
  if (!res.ok) throw new Error('Không tải được dữ liệu dấu vân tay thị giác.');
  const store: EmbeddingStore = await res.json();
  const map: Record<string, Float32Array> = {};
  for (const [id, b64] of Object.entries(store.vectors || {})) {
    map[id] = decodeBase64Int8(b64);
  }
  cachedDb = map;
  return map;
}

async function ensureModel(onStatus?: (msg: string) => void) {
  if (!cachedProcessor || !cachedVision) {
    onStatus?.('Đang tải bộ não thị giác CLIP lần đầu (~65MB, 0đ token)...');
    cachedProcessor = await AutoProcessor.from_pretrained(MODEL_ID);
    cachedVision = await CLIPVisionModelWithProjection.from_pretrained(MODEL_ID, { dtype: 'q8' });
  }
  return { processor: cachedProcessor, vision: cachedVision };
}

/** Chuyển file ảnh (hoặc ảnh dán từ Ctrl+V) sang JPEG data URL tối đa 384px để chạy CLIP cực nhanh */
export async function imageFileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    const cleanup = () => URL.revokeObjectURL(url);
    img.onerror = () => {
      cleanup();
      reject(new Error('Không đọc được file ảnh này.'));
    };
    img.onload = () => {
      const maxDim = 384;
      const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
      const w = Math.max(1, Math.round((img.naturalWidth || maxDim) * scale));
      const h = Math.max(1, Math.round((img.naturalHeight || maxDim) * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0, w, h);
      cleanup();
      resolve(canvas.toDataURL('image/jpeg', 0.88));
    };
    img.src = url;
  });
}

/** Cắt 3 khung hình đại diện (15%, 50%, 80%) từ file video MP4 ngay trên trình duyệt */
export async function extractFramesFromVideoFile(file: File): Promise<string[]> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.src = url;

    const cleanup = () => URL.revokeObjectURL(url);

    video.onerror = () => {
      cleanup();
      reject(new Error('Không đọc được khung hình từ file video này.'));
    };

    video.onloadedmetadata = async () => {
      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 2;
      const times = [dur * 0.15, dur * 0.5, dur * 0.8].map((t) => Math.max(0.1, Math.min(dur - 0.1, t)));
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const frames: string[] = [];

      for (const t of times) {
        await new Promise<void>((resSeek) => {
          const onSeeked = () => {
            video.removeEventListener('seeked', onSeeked);
            const w = Math.min(384, video.videoWidth || 384);
            const h = Math.round(w * ((video.videoHeight || 384) / (video.videoWidth || 384)));
            canvas.width = w;
            canvas.height = h;
            ctx?.drawImage(video, 0, 0, w, h);
            frames.push(canvas.toDataURL('image/jpeg', 0.85));
            resSeek();
          };
          video.addEventListener('seeked', onSeeked);
          video.currentTime = t;
        });
      }
      cleanup();
      resolve(frames);
    };
  });
}

export interface VisualMatchResult {
  id: string;
  scorePct: number; // 0..100
  rawSim: number;
}

/**
 * Nhận 1–3 ảnh (base64 data URLs từ link hoặc file video) -> tính vector CLIP trung bình
 * -> so toán học với 249 mẫu trong kho, trả về Top 3 mẫu giống nhất về mặt hình ảnh!
 */
export async function matchFramesVisually(
  frameDataUrls: string[],
  onStatus?: (msg: string) => void,
  topK = 3,
): Promise<VisualMatchResult[]> {
  if (frameDataUrls.length === 0) return [];
  const [db, { processor, vision }] = await Promise.all([ensureDb(), ensureModel(onStatus)]);

  onStatus?.(`Đang soi ${frameDataUrls.length} khung hình bằng AI thị giác CLIP...`);

  const sumVec = new Float32Array(512);
  let validFrames = 0;

  for (const dataUrl of frameDataUrls) {
    try {
      const rawImg = await RawImage.fromURL(dataUrl);
      const inputs = await processor(rawImg);
      const { image_embeds } = await vision(inputs);
      const vec = normalizeVec(image_embeds.data as Float32Array);
      for (let i = 0; i < 512; i++) sumVec[i] += vec[i];
      validFrames++;
    } catch {
      // skip unreadable frame
    }
  }

  if (validFrames === 0) return [];
  const queryVec = normalizeVec(sumVec);

  const scored: VisualMatchResult[] = [];
  for (const [id, vec] of Object.entries(db)) {
    const sim = dotProduct(queryVec, vec);
    // CLIP cosine similarity for same-style visuals typically falls in 0.55..0.95
    const pct = Math.max(40, Math.min(99, Math.round(sim * 100)));
    scored.push({ id, scorePct: pct, rawSim: sim });
  }

  scored.sort((a, b) => b.rawSim - a.rawSim);
  return scored.slice(0, topK);
}
