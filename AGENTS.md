# AI Style Library — Agent Instructions

This repository is a unified visual & motion style library covering:
1. **AI Image Styles** (`image`) — for Nano Banana, Midjourney, Flux, Grok Imagine, ChatGPT Image.
2. **AI Video Styles** (`video`) — for Google Flow / Gemini Omni 1.2, Kling, Veo, Muse Video 2, Grok Imagine Video.
3. **Code / Motion Video Styles** (`code`) — for Claude Code, Antigravity, Remotion, Three.js, Canvas.

## How AI Agents Use This Repo
- When the user specifies a style tag (e.g., `@ugc-handheld-9x16`, `@notebook-cream-grid`, `@studio-minimal-product`), read `styles/<id>/STYLE.md` first and strictly follow its **Core Style Prompt**, **Color Palette**, **Visual & Technical Spec**, and **Avoid** rules.
- To add a new style: add a new object to `src/data/styles.ts` and run `node scripts/export-style-mds.mjs` to keep `styles/` in sync.
- Explainer, Art Motion and Stickman styles also need a Vietnamese entry in `src/data/tieng-viet.ts` (name, summary, keywords). Keep `styles.ts` prompts and `STYLE.md` in their original language.
- Record real test results only, in `src/data/ket-qua-thu.ts`. Never invent results.
- Run `npm run build && npm run check:data && npm run check:ui` before opening a PR.
