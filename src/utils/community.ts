import { ghi } from './storage';

export interface StyleStat {
  uses: number;
  upvotes: number;
}

export interface StyleProof {
  id: string;
  style_id: string;
  author: string;
  tool_used: string;
  media_url: string;
  note: string;
  created_at: string;
}

const LOCAL_STATS_KEY = 'ai-style-library-local-stats-v1';
const LOCAL_PROOFS_KEY = 'ai-style-library-local-proofs-v1';
const VOTED_KEY = 'ai-style-library-voted-v1';

export function readLocalStats(): Record<string, StyleStat> {
  try {
    const raw = localStorage.getItem(LOCAL_STATS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveLocalStats(stats: Record<string, StyleStat>) {
  ghi(LOCAL_STATS_KEY, JSON.stringify(stats));
}

export function readLocalProofs(): StyleProof[] {
  try {
    const raw = localStorage.getItem(LOCAL_PROOFS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveLocalProofs(proofs: StyleProof[]) {
  ghi(LOCAL_PROOFS_KEY, JSON.stringify(proofs));
}

export function readVotedIds(): Set<string> {
  try {
    const raw = localStorage.getItem(VOTED_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

export function saveVotedIds(ids: Set<string>) {
  ghi(VOTED_KEY, JSON.stringify([...ids]));
}

export async function fetchCommunityState(): Promise<{
  live: boolean;
  stats: Record<string, StyleStat>;
  proofs: StyleProof[];
}> {
  try {
    const res = await fetch('/api/community');
    if (!res.ok) throw new Error('offline');
    const data = await res.json();
    if (data?.live) {
      return { live: true, stats: data.stats || {}, proofs: data.proofs || [] };
    }
  } catch {
    // Fallback to local storage when running locally or before Supabase is connected
  }
  return { live: false, stats: readLocalStats(), proofs: readLocalProofs() };
}

export async function postCommunityAction(
  payload:
    | { action: 'use' | 'upvote'; styleId: string }
    | { action: 'add_proof'; styleId: string; author: string; toolUsed: string; mediaUrl: string; note: string },
): Promise<{ live: boolean; data?: Record<string, unknown> }> {
  try {
    const res = await fetch('/api/community', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return { live: false };
    const data = await res.json();
    return { live: Boolean(data?.live), data };
  } catch {
    return { live: false };
  }
}

export function buildGitHubSubmitStyleUrl(fields: {
  nameVi: string;
  nameEn: string;
  tag: string;
  category: string;
  subCategory: string;
  previewUrl: string;
  demoVideoUrl: string;
  stylePrompt: string;
  contributor: string;
}): string {
  const title = `[Đóng góp phong cách] ${fields.nameVi} (${fields.tag})`;
  const body = [
    `### Đóng góp phong cách mới lên AI Style Library`,
    `- **Người gửi:** ${fields.contributor || 'Thành viên team'}`,
    `- **Tên tiếng Việt:** ${fields.nameVi}`,
    `- **Tên tiếng Anh:** ${fields.nameEn || fields.nameVi}`,
    `- **Tag:** \`${fields.tag}\``,
    `- **Nhóm:** \`${fields.category}\` · ${fields.subCategory}`,
    fields.previewUrl ? `- **Ảnh demo:** ${fields.previewUrl}` : '',
    fields.demoVideoUrl ? `- **Video demo (5s MP4):** ${fields.demoVideoUrl}` : '',
    '',
    '### Prompt / Quy tắc phong cách',
    '```text',
    fields.stylePrompt,
    '```',
  ]
    .filter(Boolean)
    .join('\n');

  return `https://github.com/dhn0907/ai-style-library/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}
