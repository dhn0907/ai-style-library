import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const srcPath = path.join(root, 'src', 'data', 'styles.ts');
const text = fs.readFileSync(srcPath, 'utf8');

const startIdx = text.indexOf('export const STYLES: StyleItem[] = [');
if (startIdx === -1) throw new Error('STYLES array not found');
const arrayLiteral = text.slice(text.indexOf('= [', startIdx) + 2).replace(/;\s*$/, '');
const styles = JSON.parse(arrayLiteral);

const outBase = path.join(root, 'styles');
if (fs.existsSync(outBase)) fs.rmSync(outBase, { recursive: true, force: true });
fs.mkdirSync(outBase, { recursive: true });

for (const s of styles) {
  const dir = path.join(outBase, s.id);
  fs.mkdirSync(dir, { recursive: true });
  const md = `# ${s.nameEn} (${s.nameVi})

- **Style Tag:** \`${s.tag}\`
- **Category:** ${s.category.toUpperCase()} · ${s.subCategory}
- **Source Repo:** ${s.sourceRepo} (${s.sourceUrl})
- **Aspect Ratio:** \`${s.aspectRatio}\`
- **Compatible Tools:** ${s.compatibleTools.join(', ')}

## Summary
${s.summaryVi}

## Core Style Prompt
\`\`\`text
${s.stylePrompt}
\`\`\`

## Quick Keywords
${s.keywords.map((k) => `\`${k}\``).join(', ')}

## Best Used For
${s.bestFor.map((b) => `- ${b}`).join('\n')}
`;
  fs.writeFileSync(path.join(dir, 'STYLE.md'), md, 'utf8');
}

console.log(`Generated ${styles.length} STYLE.md files in styles/`);
