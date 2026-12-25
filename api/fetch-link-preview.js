const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

function extractYouTubeId(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1).split('/')[0];
    if (u.pathname.startsWith('/shorts/')) return u.pathname.split('/')[2];
    if (u.pathname.startsWith('/embed/')) return u.pathname.split('/')[2];
    return u.searchParams.get('v');
  } catch {
    return null;
  }
}

async function fetchAsDataUrl(imgUrl) {
  const res = await fetch(imgUrl, {
    headers: { 'User-Agent': UA, Accept: 'image/*,*/*;q=0.8' },
    redirect: 'follow',
  });
  if (!res.ok) return null;
  const ctype = res.headers.get('content-type') || 'image/jpeg';
  if (!ctype.startsWith('image/')) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 1500 || buf.length > 5_000_000) return null;
  return `data:${ctype.split(';')[0]};base64,${buf.toString('base64')}`;
}

function extractOgImage(html) {
  const patterns = [
    /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
    /<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:image["']/i,
  ];
  for (const re of patterns) {
    const m = html.match(re);
    if (m?.[1]) {
      return m[1].replace(/&amp;/g, '&');
    }
  }
  return null;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const body = req.method === 'POST'
    ? (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {}))
    : req.query || {};

  const rawUrl = String(body.url || '').trim();
  if (!/^https?:\/\/.+/i.test(rawUrl)) {
    return res.status(400).json({ ok: false, error: 'Đường dẫn không hợp lệ.' });
  }

  try {
    const u = new URL(rawUrl);
    const host = u.hostname.toLowerCase();

    // 1. YouTube / YouTube Shorts -> 3 real frames
    if (host.includes('youtube.com') || host.includes('youtu.be')) {
      const vid = extractYouTubeId(rawUrl);
      if (vid) {
        const candidates = [
          `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
          `https://i.ytimg.com/vi/${vid}/1.jpg`,
          `https://i.ytimg.com/vi/${vid}/2.jpg`,
        ];
        const frames = (await Promise.all(candidates.map(fetchAsDataUrl))).filter(Boolean);
        if (frames.length > 0) {
          return res.status(200).json({ ok: true, platform: 'YouTube', frames });
        }
      }
    }

    // 2. TikTok -> official public oEmbed endpoint
    if (host.includes('tiktok.com')) {
      const oe = await fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(rawUrl)}`, {
        headers: { 'User-Agent': UA },
      });
      if (oe.ok) {
        const data = await oe.json();
        if (data?.thumbnail_url) {
          const img = await fetchAsDataUrl(data.thumbnail_url);
          if (img) {
            return res.status(200).json({ ok: true, platform: 'TikTok', frames: [img], title: data.title || '' });
          }
        }
      }
    }

    // 3. X (Twitter) -> FxTwitter public metadata API or og:image
    if (host.includes('x.com') || host.includes('twitter.com')) {
      const apiPath = u.pathname.replace(/^\//, '');
      try {
        const fx = await fetch(`https://api.fxtwitter.com/${apiPath}`, { headers: { 'User-Agent': UA } });
        if (fx.ok) {
          const fxJson = await fx.json();
          const mediaUrl =
            fxJson?.tweet?.media?.videos?.[0]?.thumbnail_url ||
            fxJson?.tweet?.media?.photos?.[0]?.url;
          if (mediaUrl) {
            const img = await fetchAsDataUrl(mediaUrl);
            if (img) return res.status(200).json({ ok: true, platform: 'X', frames: [img] });
          }
        }
      } catch {
        // fall through to og:image
      }
    }

    // 4. Facebook / Instagram / Generic public URL -> og:image
    const pageRes = await fetch(rawUrl, {
      headers: {
        'User-Agent': host.includes('facebook.com') || host.includes('fb.watch')
          ? 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)'
          : UA,
        Accept: 'text/html,application/xhtml+xml',
      },
      redirect: 'follow',
    });

    if (pageRes.ok) {
      const html = (await pageRes.text()).slice(0, 120_000);
      const ogImg = extractOgImage(html);
      if (ogImg) {
        const img = await fetchAsDataUrl(ogImg);
        if (img) {
          const plat = host.includes('facebook') || host.includes('fb.watch')
            ? 'Facebook'
            : host.includes('instagram')
              ? 'Instagram'
              : 'Web';
          return res.status(200).json({ ok: true, platform: plat, frames: [img] });
        }
      }
    }

    return res.status(200).json({
      ok: false,
      blocked: true,
      error: 'Nền tảng này đang khóa đọc ảnh bìa tự động (thường gặp ở bài Facebook riêng tư). Bạn vẫn có thể gửi link thẳng về kho duyệt bình thường!',
    });
  } catch (err) {
    return res.status(200).json({
      ok: false,
      blocked: true,
      error: 'Không đọc được ảnh xem trước từ link này. Bạn vẫn có thể gửi link thẳng về kho duyệt bình thường!',
    });
  }
}
