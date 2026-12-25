const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_ANON_KEY || '';

function isConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_KEY);
}

async function sbFetch(path, options = {}) {
  const url = `${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${text.slice(0, 200)}`);
  return text ? JSON.parse(text) : null;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  // Graceful fallback when Supabase env vars are not yet connected
  if (!isConfigured()) {
    if (req.method === 'GET') {
      return res.status(200).json({ live: false, stats: {}, proofs: [] });
    }
    return res.status(200).json({ live: false, saved: false });
  }

  try {
    if (req.method === 'GET') {
      const styleId = typeof req.query?.styleId === 'string' ? req.query.styleId.trim() : '';
      const statsRows = await sbFetch('style_stats?select=style_id,uses_count,upvotes');
      const stats = {};
      for (const r of statsRows || []) {
        stats[r.style_id] = { uses: r.uses_count || 0, upvotes: r.upvotes || 0 };
      }

      let proofs = [];
      if (styleId) {
        proofs = (await sbFetch(`style_proofs?style_id=eq.${encodeURIComponent(styleId)}&order=created_at.desc&limit=20`)) || [];
      } else {
        proofs = (await sbFetch('style_proofs?order=created_at.desc&limit=60')) || [];
      }
      return res.status(200).json({ live: true, stats, proofs });
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const { action, styleId } = body;
      if (!styleId || typeof styleId !== 'string') {
        return res.status(400).json({ error: 'Missing styleId' });
      }

      if (action === 'use' || action === 'upvote') {
        const existing = await sbFetch(`style_stats?style_id=eq.${encodeURIComponent(styleId)}&select=uses_count,upvotes`);
        const cur = existing?.[0] || { uses_count: 0, upvotes: 0 };
        const nextUses = cur.uses_count + (action === 'use' ? 1 : 0);
        const nextUpvotes = cur.upvotes + (action === 'upvote' ? 1 : 0);
        await sbFetch('style_stats', {
          method: 'POST',
          headers: { Prefer: 'resolution=merge-duplicates' },
          body: JSON.stringify({
            style_id: styleId,
            uses_count: nextUses,
            upvotes: nextUpvotes,
            updated_at: new Date().toISOString(),
          }),
        });
        return res.status(200).json({ live: true, styleId, uses: nextUses, upvotes: nextUpvotes });
      }

      if (action === 'add_proof') {
        const mediaUrl = String(body.mediaUrl || '').trim();
        if (!/^https?:\/\//i.test(mediaUrl)) {
          return res.status(400).json({ error: 'Invalid mediaUrl' });
        }
        const author = String(body.author || 'Thành viên').trim().slice(0, 40) || 'Thành viên';
        const toolUsed = String(body.toolUsed || 'AI').trim().slice(0, 30) || 'AI';
        const note = String(body.note || '').trim().slice(0, 180);
        const inserted = await sbFetch('style_proofs', {
          method: 'POST',
          headers: { Prefer: 'return=representation' },
          body: JSON.stringify({
            style_id: styleId,
            author,
            tool_used: toolUsed,
            media_url: mediaUrl,
            note,
          }),
        });
        return res.status(200).json({ live: true, proof: inserted?.[0] || null });
      }

      return res.status(400).json({ error: 'Unknown action' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return res.status(500).json({ live: false, error: err instanceof Error ? err.message : 'Server error' });
  }
}
