import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const overlaysDir = path.join(root, 'src', 'content', 'overlays');
const contentDir = path.join(root, 'src', 'content');

const errors = [];
const warnings = [];

function collectTopLevelIds(files) {
  const set = new Set();
  for (const f of files) {
    const full = path.join(contentDir, f);
    if (!fs.existsSync(full)) continue;
    const s = fs.readFileSync(full, 'utf8');
    for (const m of s.matchAll(/^ {2,4}id:\s*'([^']+)'/gm)) {
      set.add(m[1]);
    }
  }
  return set;
}

// 1. Collect all known content IDs across modular files
const grammarFiles = [
  'grammarFoundationMnn.ts',
  'grammar.ts',
  'grammarExtra.ts',
  'grammarMnn.ts',
  'grammarSkmN3.ts',
  'grammarV3.ts',
];
const grammarIds = collectTopLevelIds(grammarFiles);
const guideIds = collectTopLevelIds(['guides.ts', 'workplaceGuides.ts']);
const pitfallIds = collectTopLevelIds(['pitfalls.ts']);
const readingFiles = ['reading.ts', 'readingWorkplace.ts'];
const readingIds = collectTopLevelIds(readingFiles);

// 2. Validate studyOrder completeness (1..N for every grammar entry)
const studyMetaSrc = fs.readFileSync(path.join(contentDir, 'grammarStudyMeta.ts'), 'utf8');
const studyOrderSlice = studyMetaSrc.slice(
  0,
  studyMetaSrc.indexOf('export const GRAMMAR_QUICK_CHECKS')
);
const orderMap = new Map();
for (const m of studyOrderSlice.matchAll(/'([^']+)':\s*(\d+)/g)) {
  orderMap.set(m[1], Number(m[2]));
}
for (const gid of grammarIds) {
  if (!orderMap.has(gid)) {
    errors.push(`[grammarStudyMeta.ts] Missing studyOrder for grammar entry: ${gid}`);
  }
}
for (const mappedId of orderMap.keys()) {
  if (!grammarIds.has(mappedId)) {
    errors.push(`[grammarStudyMeta.ts] studyOrder references unknown grammar ID: ${mappedId}`);
  }
}

// 3. Validate all drop-in overlay packs + cross-references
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
          const pool =
            p.targetType === 'grammar'
              ? grammarIds
              : p.targetType === 'guide'
                ? guideIds
                : p.targetType === 'pitfall'
                  ? pitfallIds
                  : null;
          if (pool && !pool.has(p.targetId)) {
            errors.push(`[overlay:${file}] Broken patch target: ${p.targetType}:${p.targetId}`);
          }
        }
        for (const s of json.syllabusChecklist ?? []) {
          if (file.includes('skm')) {
            skmTotal++;
            if (s.mappedToId) skmMapped++;
          }
          if (
            s.mappedToId &&
            !grammarIds.has(s.mappedToId) &&
            !pitfallIds.has(s.mappedToId) &&
            !guideIds.has(s.mappedToId)
          ) {
            errors.push(`[overlay:${file}] Broken syllabus target: ${s.id} -> ${s.mappedToId}`);
          }
        }
      }
    } catch (err) {
      errors.push(`[overlay:${file}] Invalid JSON: ${err.message}`);
    }
  }
}

// 4. Scan content files for ruby integrity, kana-bridged ruby, romaji typos, and broken refs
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

// 5. Validate reading grammarRefs across all reading modules & tunnel routes
for (const rf of readingFiles) {
  const readingSrc = fs.readFileSync(path.join(contentDir, rf), 'utf8');
  for (const m of readingSrc.matchAll(/grammarRefs:\s*\[([^\]]+)\]/g)) {
    for (const idm of m[1].matchAll(/'([^']+)'/g)) {
      if (!grammarIds.has(idm[1]) && !pitfallIds.has(idm[1])) {
        errors.push(`[${rf}] Broken grammarRef: ${idm[1]}`);
      }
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

// 6. Validate vocab uniqueness & kanjiOpenData quality gates
const vocabFiles = [
  'vocab.ts',
  'vocabFoundation.ts',
  'vocabMnnCore1.ts',
  'vocabMnnCore2.ts',
  'vocabLexiconN5.ts',
  'vocabLexiconN4.ts',
  'vocabWorkplace.ts',
  'vocabJapanLife.ts',
  'vocabSectors.ts',
  'vocabSswN3Core.ts',
  'vocabLexiconN3.ts',
];
const vocabIds = new Set();
let vocabCount = 0;
for (const vf of vocabFiles) {
  const s = fs.readFileSync(path.join(contentDir, vf), 'utf8');
  for (const m of s.matchAll(/(?:id:\s*'((?:vc|vf|va|v4|vw|vk|vl|vs|vtc|vpf|vhd|vfc|vtw|vm1|vm2|vqa|vsp|vau|vcp|vcc|vso|vna|vnd)-[a-z0-9-]+)'|\['(ln[345]-\d{3})',)/g)) {
    const vid = m[1] || m[2];
    vocabCount++;
    if (vocabIds.has(vid)) errors.push(`[${vf}] Duplicate vocab ID: ${vid}`);
    vocabIds.add(vid);
  }
}

const kanjiData = JSON.parse(fs.readFileSync(path.join(contentDir, 'kanjiOpenData.json'), 'utf8'));
for (const k of kanjiData) {
  if (!k.meaningId || !k.meaningId.trim()) errors.push(`[kanjiOpenData] Empty meaningId for ${k.char}`);
  if (!Array.isArray(k.compounds) || k.compounds.length === 0) {
    errors.push(`[kanjiOpenData] 0 compounds for ${k.char}`);
  }
  for (const c of k.compounds ?? []) {
    if (/\([^)]*$/.test(c.meaning)) {
      errors.push(`[kanjiOpenData] Unclosed paren in compound ${c.word}: ${c.meaning}`);
    }
    if (/(pagi,\s*saya|^sebuah )/i.test(c.meaning)) {
      errors.push(`[kanjiOpenData] Uncleaned MT artifact in ${c.word}: ${c.meaning}`);
    }
  }
}

console.log(`Validated content files: ${contentFiles.length}`);
console.log(
  `Entries: ${grammarIds.size} grammar (ordered ${orderMap.size}), ${guideIds.size} guides, ${pitfallIds.size} pitfalls, ${readingIds.size} readings, ${vocabCount} vocab items, ${kanjiData.length} kanji`
);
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
