import type { StyleItem } from '../data/styles';
import { GOC_THEO_ID } from '../data/library';

export function buildCombinedPrompt(style: StyleItem, subject: string): string {
  const cleanSubject = subject.trim() || style.exampleSubject;
  if (style.category === 'explainer' || style.category === 'artmotion' || style.category === 'stickman' || style.category === 'custom') {
    return `Topic / Script Idea: ${cleanSubject}\n\nStyle Reference (${style.tag} — ${style.nameEn}):\n${style.stylePrompt}${
      style.sourceUrl ? `\n\nSource Spec: ${style.sourceUrl}` : ''
    }\nAspect Ratio: ${style.aspectRatio}`;
  }
  return `Subject: ${cleanSubject}\n\nStyle Prompt (${style.tag} — ${style.nameEn}):\n${style.stylePrompt}`;
}

export function buildStyleMd(item: StyleItem): string {
  // STYLE.md luôn lấy từ bản gốc, không theo bản dịch trên giao diện
  const style = GOC_THEO_ID.get(item.id) ?? item;
  if (style.fullStyleMd && style.fullStyleMd.trim().length > 0) {
    return style.fullStyleMd;
  }
  return `# ${style.nameEn} (${style.nameVi})

- **Style Tag:** \`${style.tag}\`
- **Category:** ${style.category.toUpperCase()} · ${style.subCategory}
- **Source Repo:** ${style.sourceRepo}${style.sourceUrl ? ` (${style.sourceUrl})` : ''}
- **Aspect Ratio:** \`${style.aspectRatio}\`
- **Compatible Tools:** ${style.compatibleTools.join(', ')}

## Summary
${style.summaryVi}

## Core Style Prompt
\`\`\`text
${style.stylePrompt}
\`\`\`

## Quick Keywords
${style.keywords.map((k) => `\`${k}\``).join(', ')}
`;
}
