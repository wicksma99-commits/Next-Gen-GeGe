import { readdirSync, readFileSync, writeFileSync, statSync } from 'fs';
import { join } from 'path';

const REPLACEMENTS = [
  [/text-\[#1a3a7a\]/g, 'text-brand-900'],
  [/bg-\[#1a3a7a\]/g, 'bg-brand-900'],
  [/text-\[#1a2f5e\]/g, 'text-heading'],
  [/text-\[#f97316\]/g, 'text-highlight-500'],
  [/bg-\[#f97316\]/g, 'bg-highlight-500'],
  [/hover:bg-\[#ea6c0a\]/g, 'hover:bg-highlight-600'],
  [/hover:bg-\[#142d61\]/g, 'hover:bg-brand-950'],
  [/text-\[#dc2626\]/g, 'text-danger-600'],
  [/bg-\[#dc2626\]/g, 'bg-danger-600'],
  [/text-\[#059669\]/g, 'text-success-600'],
  [/bg-\[#059669\]/g, 'bg-success-600'],
  [/text-\[#7c3aed\]/g, 'text-violet-600'],
  [/bg-\[#7c3aed\]/g, 'bg-violet-600'],
  [/text-\[#0891b2\]/g, 'text-cyan-600'],
  [/bg-\[#0891b2\]/g, 'bg-cyan-600'],
  [/text-\[#10b981\]/g, 'text-emerald-500'],
  [/bg-\[#10b981\]/g, 'bg-emerald-500'],
  [/text-\[#f59e0b\]/g, 'text-amber-500'],
  [/bg-\[#f59e0b\]/g, 'bg-amber-500'],
  [/text-\[#c2540a\]/g, 'text-highlight-700'],
  [/bg-\[#1a3a7a\]\/10/g, 'bg-brand-900/10'],
  [/bg-\[#f97316\]\/10/g, 'bg-highlight-500/10'],
  [/bg-\[#f97316\]\/5/g, 'bg-highlight-500/5'],
  [/from-\[#f97316\]\/5/g, 'from-highlight-500/5'],
  [/from-\[#f97316\]/g, 'from-highlight-500'],
  [/to-\[#1a3a7a\]\/5/g, 'to-brand-900/5'],
  [/to-\[#1a3a7a\]/g, 'to-brand-900'],
  [/from-\[#7c3aed\]/g, 'from-violet-600'],
  [/to-\[#a855f7\]/g, 'to-violet-500'],
  [/border-l-\[#f97316\]/g, 'border-l-highlight-500'],
  [/focus:ring-\[#1a3a7a\]\/20/g, 'focus:ring-brand-900/20'],
  [/focus:ring-\[#7c3aed\]\/20/g, 'focus:ring-violet-600/20'],
  [/from-\[#1a3a7a\]\/5/g, 'from-brand-900/5'],
  [/to-\[#2d5aa8\]/g, 'to-brand-400'],
  [/border-\[#7c3aed\]/g, 'border-violet-600'],
  [/border-\[#1a3a7a\]/g, 'border-brand-900'],
  [/border-\[#f97316\]/g, 'border-highlight-500'],
  [/focus:ring-\[#1a3a7a\]\/30/g, 'focus:ring-brand-900/30'],
  [/border-\[#1a3a7a\]\/30/g, 'border-brand-900/30'],
  [/border-\[#1a3a7a\]\/20/g, 'border-brand-900/20'],
  [/hover:bg-\[#1a3a7a\]\/10/g, 'hover:bg-brand-900/10'],
  [/hover:bg-\[#1a3a7a\]\/5/g, 'hover:bg-brand-900/5'],
  [/hover:bg-\[#1a3a7a\]\/20/g, 'hover:bg-brand-900/20'],
  [/hover:border-\[#1a3a7a\]\/40/g, 'hover:border-brand-900/40'],
  [/bg-\[#1a3a7a\]\/8/g, 'bg-brand-900/8'],
  [/bg-\[#1a3a7a\]\/15/g, 'bg-brand-900/15'],
  [/bg-\[#1a3a7a\]\/20/g, 'bg-brand-900/20'],
  [/bg-\[#1a3a7a\]\/5/g, 'bg-brand-900/5'],
  [/from-\[#1a3a7a\]/g, 'from-brand-900'],
  [/to-\[#2d5aa8\]/g, 'to-brand-800'],
  [/text-\[#2d5aa8\]/g, 'text-brand-400'],
  [/bg-\[#2d5aa8\]\/10/g, 'bg-brand-400/10'],
  [/text-blue-100/g, 'text-brand-100'],
  [/text-blue-200/g, 'text-brand-200'],
  [/text-blue-300/g, 'text-brand-300'],
  [/fill-\[#1a3a7a\]/g, 'fill-brand-900'],
  [/stroke-\[#1a3a7a\]/g, 'stroke-brand-900'],
];

function getAllFiles(dir, ext) {
  const files = [];
  for (const item of readdirSync(dir)) {
    const full = join(dir, item);
    if (statSync(full).isDirectory()) {
      files.push(...getAllFiles(full, ext));
    } else if (full.endsWith(ext)) {
      files.push(full);
    }
  }
  return files;
}

// Run replacements on both TSX and TS files (component code + data/constants)
const files = [
  ...getAllFiles('./src', '.tsx'),
  ...getAllFiles('./src', '.ts'),
];
let totalReplacements = 0;

for (const file of files) {
  let content = readFileSync(file, 'utf-8');
  let replaced = false;
  for (const [regex, replacement] of REPLACEMENTS) {
    const before = content;
    content = content.replace(regex, replacement);
    if (content !== before) replaced = true;
  }
  if (replaced) {
    writeFileSync(file, content);
    totalReplacements++;
    console.log(`Updated: ${file}`);
  }
}

console.log(`\nTotal files updated: ${totalReplacements}`);

