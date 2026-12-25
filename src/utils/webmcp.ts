import type { StyleItem } from '../data/styles';
import { buildHybridStyleMd } from './aiHandoff';

interface ModelContextTool {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextLike {
  registerTool?: (tool: ModelContextTool) => void;
}

/**
 * Registers W3C WebMCP tools on supporting AI-native browsers (Chrome/Edge 2026+)
 * without affecting standard browsers.
 */
export function registerWebMcpTools(
  styles: StyleItem[],
  onOpenStyle: (id: string) => void,
): boolean {
  if (typeof document === 'undefined') return false;
  const mc = (document as unknown as { modelContext?: ModelContextLike }).modelContext
    ?? (navigator as unknown as { modelContext?: ModelContextLike }).modelContext;
  if (!mc?.registerTool) return false;

  const origin = window.location.origin;

  try {
    mc.registerTool({
      name: 'search_styles',
      title: 'Search AI Visual Styles',
      description: 'Search the AI Style Library by keyword, goal, or category and return matching styles with STYLE.md URLs.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string' },
          category: { type: 'string' },
          limit: { type: 'number' },
        },
      },
      execute: (input) => {
        const q = String(input.query ?? '').toLowerCase().trim();
        const cat = String(input.category ?? '').toLowerCase().trim();
        const limit = Math.min(20, Number(input.limit) || 8);
        return styles
          .filter((s) => !cat || s.category === cat)
          .filter((s) => !q || `${s.id} ${s.tag} ${s.nameVi} ${s.nameEn} ${s.subCategory} ${s.summaryVi}`.toLowerCase().includes(q))
          .slice(0, limit)
          .map((s) => ({
            id: s.id,
            tag: s.tag,
            nameVi: s.nameVi,
            category: s.category,
            styleMdUrl: `${origin}/s/${s.id}.md`,
          }));
      },
    });

    mc.registerTool({
      name: 'open_style',
      title: 'Open Style Detail',
      description: 'Open a specific style card in the UI by its id.',
      inputSchema: {
        type: 'object',
        properties: { id: { type: 'string' } },
        required: ['id'],
      },
      execute: (input) => {
        const id = String(input.id ?? '');
        const found = styles.find((s) => s.id === id || s.tag === id);
        if (!found) return { ok: false, error: 'Style not found' };
        onOpenStyle(found.id);
        return { ok: true, id: found.id, styleMdUrl: `${origin}/s/${found.id}.md` };
      },
    });

    mc.registerTool({
      name: 'mix_styles',
      title: 'Mix Two Visual Styles (70/30)',
      description: 'Generate a conflict-free HYBRID-STYLE.md combining Foundation Style A and Accent Style B.',
      inputSchema: {
        type: 'object',
        properties: {
          primaryId: { type: 'string' },
          secondaryId: { type: 'string' },
          ratio: { type: 'number' },
        },
        required: ['primaryId', 'secondaryId'],
      },
      execute: (input) => {
        const a = styles.find((s) => s.id === input.primaryId || s.tag === input.primaryId);
        const b = styles.find((s) => s.id === input.secondaryId || s.tag === input.secondaryId);
        if (!a || !b) return { ok: false, error: 'Style not found' };
        const ratio = Math.max(50, Math.min(90, Number(input.ratio) || 70));
        return { ok: true, hybridStyleMd: buildHybridStyleMd(a, b, ratio, origin) };
      },
    });
    return true;
  } catch {
    return false;
  }
}
