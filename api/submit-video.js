const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_ANON_KEY || '';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return res.status(200).json({
      live: false,
      error: 'Chưa gắn SUPABASE_URL và SUPABASE_ANON_KEY trên Vercel.',
    });
  }

  const base = SUPABASE_URL.replace(/\/$/, '');

  if (req.method === 'GET') {
    try {
      const r = await fetch(`${base}/rest/v1/style_submissions?order=created_at.desc&limit=50`, {
        headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
      });
      const rows = await r.json();
      return res.status(200).json({ live: true, submissions: Array.isArray(rows) ? rows : [] });
    } catch (err) {
      return res.status(500).json({ live: false, error: err instanceof Error ? err.message : 'Error' });
    }
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const { action } = body;

  if (action === 'prepare') {
    const rawName = String(body.fileName || 'clip.mp4').toLowerCase().replace(/[^a-z0-9._-]+/g, '-');
    const ext = rawName.endsWith('.webm') ? 'webm' : rawName.endsWith('.mov') ? 'mov' : 'mp4';
    const objectPath = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    return res.status(200).json({
      live: true,
      objectPath,
      uploadUrl: `${base}/storage/v1/object/submitted-videos/${objectPath}`,
      publicUrl: `${base}/storage/v1/object/public/submitted-videos/${objectPath}`,
      anonKey: SUPABASE_KEY,
    });
  }

  if (action === 'save') {
    try {
      const r = await fetch(`${base}/rest/v1/style_submissions`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
        body: JSON.stringify({
          title: String(body.title || '').trim().slice(0, 120),
          category: String(body.category || 'video').trim().slice(0, 30),
          contributor: String(body.contributor || 'Thành viên').trim().slice(0, 50),
          description: String(body.description || '').trim().slice(0, 300),
          video_url: String(body.videoUrl || '').trim(),
          file_size_kb: Number(body.fileSizeKb) || 0,
          duplicate_check_note: String(body.duplicateCheckNote || '').trim().slice(0, 240),
          status: 'pending',
        }),
      });
      const text = await r.text();
      if (!r.ok) return res.status(500).json({ ok: false, error: text.slice(0, 200) });
      return res.status(200).json({ ok: true, submission: text ? JSON.parse(text)?.[0] : null });
    } catch (err) {
      return res.status(500).json({ ok: false, error: err instanceof Error ? err.message : 'Save error' });
    }
  }

  return res.status(400).json({ error: 'Unknown action' });
}
