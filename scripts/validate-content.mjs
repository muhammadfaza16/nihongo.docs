import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const overlaysDir = path.join(root, 'src', 'content', 'overlays');
const contentDir = path.join(root, 'src', 'content');

const errors = [];
const warnings = [];

// 1. Collect all known content IDs
const grammarFiles = ['grammar.ts', 'grammarExtra.ts', 'grammarMnn.ts', 'grammarSkmN3.ts', 'grammarV3.ts'];
const grammarIds = new Set();
for (const f of grammarFiles) {
  const full = path.join(contentDir, f);
  if (!fs.existsSync(full)) continue;
  const s = fs.readFileSync(full, 'utf8');
  for (const m of s.matchAll(/^ {2,4}id:\s*'([^']+)'/gm)) grammarIds.add(m[1]);
}
const guideIds = new Set(
  [...fs.readFileSync(path.join(contentDir, 'guides.ts'), 'utf8').matchAll(/^ {2,4}id:\s*'([^']+)'/gm)].map((m) => m[1])
);
const pitfallIds = new Set(
  [...fs.readFileSync(path.join(contentDir, 'pitfalls.ts'), 'utf8').matchAll(/^ {2,4}id:\s*'([^']+)'/gm)].map((m) => m[1])
);
const readingIds = new Set(
  [...fs.readFileSync(path.join(contentDir, 'reading.ts'), 'utf8').matchAll(/^ {2,4}id:\s*'([^']+)'/gm)].map((m) => m[1])
);

// 2. Validate all drop-in overlay packs + cross-references
let skmMapped = 0;
let skmTotal = 0;
if (fs.existsSync(overlaysDir)) {
  const files = fs.readdirSync(overlaysDir).filter((f) => f.endsWith('.json'));
  for (const file of files) {
    const full = path.join(overlaysDir, file);
    try {
      const json = JSON.parse(fs.readFileSync(full, 'utf8'));
      for (const req of ['packId', 'name', 'slotId', 'version']) {
        if (typeof json[req] !== 'string' || !json[req].trim()) {
          errors.push(`[overlay:${file}] Missing or invalid "${req}"`);
        }
      }
      if (json.patches && !Array.isArray(json.patches)) {
        errors.push(`[overlay:${file}] "patches" must be an array`);
      }
      if (!file.startsWith('_')) {
        for (const p of json.patches ?? []) {
          const pool = p.targetType === 'grammar' ? grammarIds : p.targetType === 'guide' ? guideIds : p.targetType === 'pitfall' ? pitfallIds : null;
          if (pool && !pool.has(p.targetId)) {
            errors.push(`[overlay:${file}] Broken patch target: ${p.targetType}:${p.targetId}`);
          }
        }
        for (const s of json.syllabusChecklist ?? []) {
          if (file.includes('skm')) {
            skmTotal++;
            if (s.mappedToId) skmMapped++;
          }
          if (s.mappedToId && !grammarIds.has(s.mappedToId) && !pitfallIds.has(s.mappedToId) && !guideIds.has(s.mappedToId)) {
            errors.push(`[overlay:${file}] Broken syllabus target: ${s.id} -> ${s.mappedToId}`);
          }
        }
      }
    } catch (err) {
      errors.push(`[overlay:${file}] Invalid JSON: ${err.message}`);
    }
  }
}

// 3. Scan content files for ruby integrity, kana-bridged ruby, romaji typos, and broken refs
const contentFiles = fs
  .readdirSync(contentDir)
  .filter((f) => f.endsWith('.ts') && !['schema.ts', 'index.ts', 'rubyParser.ts', 'kanjiLevels.ts'].includes(f));

let rubyCount = 0;
const rubyRe = /([\u4e00-\u9faf\u3400-\u4dbf々〆〇ヶ]+)[[［]([^\]］|｜]+)(?:[|｜](N[1-5]))?[\]］]/g;
for (const file of contentFiles) {
  const src = fs.readFileSync(path.join(contentDir, file), 'utf8');
  const matches = src.match(rubyRe) ?? [];
  rubyCount += matches.length;

  const lines = src.split(/\r?\n/);
  lines.forEach((line, idx) => {
    for (const m of line.matchAll(/(.)\[([ぁ-んァ-ヶー]+(?:\|N[1-5])?)\]/g)) {
      if (!/[\u4e00-\u9faf\u3400-\u4dbf々〆〇ヶ]/.test(m[1])) {
        errors.push(`[ruby:${file}:${idx + 1}] Non-kanji before ruby bracket: ${m[0]}`);
      }
    }
    for (const m of line.matchAll(/([\u4e00-\u9faf])([ぁ-ん])([\u4e00-\u9faf]+)\[([ぁ-ん]+)/g)) {
      if (m[4].includes(m[2])) {
        errors.push(`[ruby:${file}:${idx + 1}] Kana-bridged ruby token: ${m[0]}`);
      }
    }
    if (/romaji:\s*'[^']*?([aiueo])\1\1[^']*'/.test(line)) {
      warnings.push(`[romaji:${file}:${idx + 1}] Suspicious triple vowel in romaji.`);
    }
  });

  for (const m of src.matchAll(/targetId:\s*'([^']+)',\s*targetKind:\s*'([^']+)'/g)) {
    const pool = m[2] === 'grammar' ? grammarIds : pitfallIds;
    if (!pool.has(m[1])) errors.push(`[minidiff:${file}] Broken target: ${m[2]}:${m[1]}`);
  }
}

// 4. Validate reading grammarRefs & tunnel routes
const readingSrc = fs.readFileSync(path.join(contentDir, 'reading.ts'), 'utf8');
for (const m of readingSrc.matchAll(/grammarRefs:\s*\[([^\]]+)\]/g)) {
  for (const idm of m[1].matchAll(/'([^']+)'/g)) {
    if (!grammarIds.has(idm[1]) && !pitfallIds.has(idm[1])) {
      errors.push(`[reading.ts] Broken grammarRef: ${idm[1]}`);
    }
  }
}
const tunnelsSrc = fs.readFileSync(path.join(root, 'src', 'core', 'tunnels.ts'), 'utf8');
for (const m of tunnelsSrc.matchAll(/section:\s*'([^']+)'(?:,\s*id:\s*'([^']+)')?/g)) {
  const sec = m[1];
  const id = m[2];
  if (sec === 'grammar' && !grammarIds.has(id)) errors.push(`[tunnels.ts] Broken route: grammar:${id}`);
  if (sec === 'guides' && !guideIds.has(id)) errors.push(`[tunnels.ts] Broken route: guides:${id}`);
  if (sec === 'pitfalls' && !pitfallIds.has(id)) errors.push(`[tunnels.ts] Broken route: pitfalls:${id}`);
  if (sec === 'reading' && id && !readingIds.has(id)) errors.push(`[tunnels.ts] Broken route: reading:${id}`);
}

console.log(`Validated content files: ${contentFiles.length}`);
console.log(`Entries: ${grammarIds.size} grammar, ${guideIds.size} guides, ${pitfallIds.size} pitfalls, ${readingIds.size} readings`);
console.log(`SKM N3 syllabus mapped: ${skmMapped}/${skmTotal}`);
console.log(`Indexed inline ruby tokens: ${rubyCount}`);
if (warnings.length) {
  console.warn('Warnings:\n' + warnings.map((w) => `  - ${w}`).join('\n'));
}
if (errors.length) {
  console.error('Errors:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log('Content validation passed.');
