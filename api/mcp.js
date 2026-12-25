import fs from 'node:fs';
import path from 'node:path';

let cachedStyles = null;

function loadStyles() {
  if (cachedStyles) return cachedStyles;
  const p = path.join(process.cwd(), 'public', 'styles-index.json');
  if (!fs.existsSync(p)) return [];
  cachedStyles = JSON.parse(fs.readFileSync(p, 'utf8'));
  return cachedStyles;
}

const chuan = (t) => ` ${t.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
const boDau = (t) => chuan(t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd'));

/** Tìm theo tên, từ khóa, lời tả rồi phần còn lại. Gõ có dấu thì khớp đúng dấu trước; không ra mới bỏ dấu. */
function timMau(styles, query) {
  if (!query.trim()) return styles;
  const thu = (f, dauChu) => {
    const tu = f(query).trim().split(' ').filter(Boolean);
    if (!tu.length) return [];
    return styles
      .map((s) => {
        const tang = [
          `${s.nameVi} ${s.nameEn} ${s.id} ${s.tag}`,
          (s.keywordsVi || []).join(' '),
          s.summaryVi,
          `${s.category} ${s.subCategory} ${(s.bestFor || []).join(' ')} ${s.stylePrompt}`,
        ].map(f);
        const diem = tu.map((t) => tang.findIndex((x) => x.includes(dauChu + t)));
        return { s, d: diem.includes(-1) ? -1 : diem.reduce((a, b) => a + b, 0) };
      })
      .filter((x) => x.d >= 0)
      .sort((a, b) => a.d - b.d)
      .map((x) => x.s);
  };
  for (const [f, dauChu] of [[chuan, ' '], [boDau, ' '], [boDau, '']]) {
    const kq = thu(f, dauChu);
    if (kq.length) return kq;
  }
  return [];
}

const TOOLS = [
  {
    name: 'search_styles',
    description: 'Search curated AI Image, Video, Explainer 3D, Art Motion, and Stickman styles by keyword, goal, or category.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Keyword, mood, or goal, in Vietnamese (with or without diacritics) or English (e.g. bán hàng, tài chính, người que, vox, noir, mascot)' },
        category: { type: 'string', description: 'Optional category: custom, image, video, explainer, artmotion, stickman' },
        limit: { type: 'number', description: 'Max results (default 8)' },
      },
    },
  },
  {
    name: 'get_style_spec',
    description: 'Get the full STYLE.md specification and prompt for a specific style ID or @tag.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Style id or @tag (e.g. boss-mascot-owl-explainer or @notebook-cream-grid)' },
      },
      required: ['id'],
    },
  },
  {
    name: 'mix_styles',
    description: 'Blend 2 styles using the conflict-free Foundation/Accent ratio (default 70% Style A foundation + 30% Style B accent) and return a ready-to-use HYBRID-STYLE.md.',
    inputSchema: {
      type: 'object',
      properties: {
        primaryId: { type: 'string', description: 'Primary foundation style ID (e.g. boss-notebook-cream-grid)' },
        secondaryId: { type: 'string', description: 'Secondary accent style ID (e.g. ev-vox-halftone)' },
        ratio: { type: 'number', description: 'Primary weight percentage between 50 and 90 (default 70)' },
      },
      required: ['primaryId', 'secondaryId'],
    },
  },
];

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method === 'GET') {
    const styles = loadStyles();
    return res.status(200).json({
      name: 'ai-style-library-mcp',
      version: '1.0.0',
      protocol: 'MCP JSON-RPC 2.0 (POST /api/mcp)',
      stylesCount: styles.length,
      llmsTxt: 'https://ai-style-library.vercel.app/llms.txt',
      tools: TOOLS.map((t) => t.name),
    });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const { id: rpcId, method, params = {} } = body;

  if (method === 'initialize') {
    return res.status(200).json({
      jsonrpc: '2.0',
      id: rpcId,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'ai-style-library', version: '1.0.0' },
      },
    });
  }

  if (method === 'tools/list') {
    return res.status(200).json({ jsonrpc: '2.0', id: rpcId, result: { tools: TOOLS } });
  }

  if (method === 'tools/call') {
    const styles = loadStyles();
    const toolName = params.name;
    const args = params.arguments || {};

    if (toolName === 'search_styles') {
      const cat = String(args.category || '').toLowerCase().trim();
      const limit = Math.max(1, Math.min(20, Number(args.limit) || 8));
      const hits = timMau(styles.filter((s) => !cat || s.category === cat), String(args.query || '')).slice(0, limit);
      return res.status(200).json({
        jsonrpc: '2.0',
        id: rpcId,
        result: { content: [{ type: 'text', text: JSON.stringify(hits, null, 2) }] },
      });
    }

    if (toolName === 'get_style_spec') {
      const key = (args.id || '').trim();
      const found = styles.find((s) => s.id === key || s.tag === key);
      if (!found) {
        return res.status(200).json({
          jsonrpc: '2.0',
          id: rpcId,
          result: { isError: true, content: [{ type: 'text', text: `Style not found: ${key}` }] },
        });
      }
      const mdPath = path.join(process.cwd(), 'public', 's', `${found.id}.md`);
      const md = fs.existsSync(mdPath) ? fs.readFileSync(mdPath, 'utf8') : found.stylePrompt;
      return res.status(200).json({
        jsonrpc: '2.0',
        id: rpcId,
        result: { content: [{ type: 'text', text: md }] },
      });
    }

    if (toolName === 'mix_styles') {
      const a = styles.find((s) => s.id === args.primaryId || s.tag === args.primaryId);
      const b = styles.find((s) => s.id === args.secondaryId || s.tag === args.secondaryId);
      if (!a || !b) {
        return res.status(200).json({
          jsonrpc: '2.0',
          id: rpcId,
          result: { isError: true, content: [{ type: 'text', text: 'Could not find one or both style IDs.' }] },
        });
      }
      const ratio = Math.max(50, Math.min(90, Number(args.ratio) || 70));
      const secRatio = 100 - ratio;
      const hybrid = [
        `# HYBRID-STYLE.md (${ratio}% ${a.nameEn} + ${secRatio}% ${b.nameEn})`,
        '',
        `## 1. Foundation (${ratio}% — Lock Visual Identity from ${a.nameVi} / ${a.tag})`,
        `- Keep color palette, background canvas, lighting mood, and safe-zone layout strictly from: ${a.styleMdUrl}`,
        `- Base direction: ${a.summaryVi}`,
        '',
        `## 2. Accent Spice (${secRatio}% — Borrow Energy from ${b.nameVi} / ${b.tag})`,
        `- Borrow motion pacing, camera transitions, or typographic emphasis from: ${b.styleMdUrl}`,
        `- Accent direction: ${b.summaryVi}`,
        '',
        '## 3. Conflict Resolution Rule',
        `- Whenever Style A and Style B disagree on background tone, colors, or framing, ALWAYS follow Style A (${ratio}% Foundation).`,
      ].join('\n');
      return res.status(200).json({
        jsonrpc: '2.0',
        id: rpcId,
        result: { content: [{ type: 'text', text: hybrid }] },
      });
    }
  }

  return res.status(400).json({ jsonrpc: '2.0', id: rpcId ?? null, error: { code: -32601, message: 'Method not found' } });
}
