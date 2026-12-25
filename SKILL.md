---
name: ai-style-library
description: Curated registry of 250+ AI Image, AI Video (Veo 3.1, Kling, Flow, Grok), Explainer 3D, Art Motion, and Stickman visual styles. Use when the user references a style @tag (e.g. @mascot-owl-explainer, @notebook-cream-grid, @warm-noir-real-proof, @ev-vox-halftone) or asks to pick, apply, or mix visual styles for videos, images, or Remotion/HTML motion graphics.
---

# AI Style Library Skill

This repository (`https://github.com/dhn0907/ai-style-library`, live at `https://ai-style-library.vercel.app/`) is an AI-Native Visual Style Registry.

## Quick Workflow
1. **Find a style:** Read `https://ai-style-library.vercel.app/llms.txt` or `https://ai-style-library.vercel.app/styles-index.json` (or local `styles/` directory if installed locally).
2. **Read the exact spec:** Open `styles/<id>/STYLE.md` (or fetch `https://ai-style-library.vercel.app/s/<id>.md`).
3. **Apply strictly:** Follow the exact color palette, typography, camera/motion rhythm, and safe-zone rules (e.g. 18% bottom Reels/TikTok safe zone) specified in `STYLE.md` without drifting off-style.
4. **Mix 2 styles cleanly (70/30 rule):** When blending two styles, lock **70% Foundation** (colors, canvas, lighting, layout) from Style A and borrow **30% Accent** (motion rhythm, camera move, or typography energy) from Style B.

## Remote MCP Endpoint
Connect any MCP-compatible client directly to:
`https://ai-style-library.vercel.app/api/mcp`
