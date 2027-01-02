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
  'grammarV4Final.ts',
];
const grammarIds = collectTopLevelIds(grammarFiles);
const guideIds = collectTopLevelIds(['guides.ts', 'workplaceGuides.ts']);
const pitfallIds = collectTopLevelIds(['pitfalls.ts', 'pitfallsExtra.ts']);
const readingFiles = ['reading.ts', 'readingWorkplace.ts', 'readingExtraFinal.ts'];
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

// 3. Validate 100% grammar quickChecks coverage & reading questions coverage
const checkedGrammarIds = new Set();
for (const f of grammarFiles) {
  const s = fs.readFileSync(path.join(contentDir, f), 'utf8');
  const blocks = s.split(/\n  \{\s*\n    id:\s*'/);
  for (let i = 1; i < blocks.length; i++) {
    const id = blocks[i].slice(0, blocks[i].indexOf("'"));
    if (blocks[i].includes('quickChecks:')) checkedGrammarIds.add(id);
  }
}
const qcMetaSlice = studyMetaSrc.slice(studyMetaSrc.indexOf('export const GRAMMAR_QUICK_CHECKS'));
for (const m of qcMetaSlice.matchAll(/^  '([^']+)':\s*\[/gm)) {
  checkedGrammarIds.add(m[1]);
}
const checksFinalSrc = fs.readFileSync(path.join(contentDir, 'grammarChecksFinal.ts'), 'utf8');
for (const m of checksFinalSrc.matchAll(/^  '([^']+)':\s*\[/gm)) {
  checkedGrammarIds.add(m[1]);
}
for (const gid of grammarIds) {
  if (!checkedGrammarIds.has(gid)) {
    errors.push(`[quickChecks] Missing CBT quickChecks for grammar entry: ${gid}`);
  }
}

const checkedReadingIds = new Set();
for (const rf of readingFiles) {
  const s = fs.readFileSync(path.join(contentDir, rf), 'utf8');
  const blocks = s.split(/\n  \{\s*\n    id:\s*'/);
  for (let i = 1; i < blocks.length; i++) {
    const id = blocks[i].slice(0, blocks[i].indexOf("'"));
    if (blocks[i].includes('questions:')) checkedReadingIds.add(id);
  }
}
const readingExtraSrc = fs.readFileSync(path.join(contentDir, 'readingExtraFinal.ts'), 'utf8');
const coreQSlice = readingExtraSrc.slice(
  0,
  readingExtraSrc.indexOf('export const EXTRA_READING_PASSAGES')
);
for (const m of coreQSlice.matchAll(/^  '([^']+)':\s*\[/gm)) {
  checkedReadingIds.add(m[1]);
}
for (const rid of readingIds) {
  if (!checkedReadingIds.has(rid)) {
    errors.push(`[reading] Missing CBT comprehension questions for passage: ${rid}`);
  }
}

// 4. Validate all drop-in overlay packs + cross-references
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

// 5. Scan content files for ruby integrity, raw kanji leaks, CBT option count >= 3, and broken refs
const contentFiles = fs
  .readdirSync(contentDir)
  .filter(
    (f) =>
      f.endsWith('.ts') &&
      !['schema.ts', 'index.ts', 'rubyParser.ts', 'kanjiLevels.ts', 'grammarDepthFinal.ts'].includes(f)
  );

let rubyCount = 0;
let cbtOptionSets = 0;
const rubyRe = /([\u4e00-\u9faf\u3400-\u4dbf々〆〇ヶ]+)[[［]([^\]］|｜]+)(?:[|｜](N[1-5]))?[\]］]/g;
const jpFieldRe = /\b(?:jp|exampleJp|exampleFormalJp|promptJp|wrong|right):\s*'([^']+)'/;

for (const file of contentFiles) {
  const src = fs.readFileSync(path.join(contentDir, file), 'utf8');
  const matches = src.match(rubyRe) ?? [];
  rubyCount += matches.length;

  // Check CBT options count >= 3
  for (const m of src.matchAll(/options:\s*\[([\s\S]*?)\],\s*\n\s*answerIndex:/g)) {
    cbtOptionSets++;
    const optCount = (m[1].match(/'[^']*'/g) ?? []).length;
    if (optCount < 3) {
      errors.push(`[cbt:${file}] Question has fewer than 3 options (${optCount}): ${m[0].slice(0, 80)}`);
    }
  }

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
    // Check raw unannotated kanji leaks in Japanese sentence fields (excluding kana.ts / sourceSlots.ts)
    if (!['kana.ts', 'sourceSlots.ts'].includes(file)) {
      const fm = line.match(jpFieldRe);
      if (fm) {
        const strippedRuby = fm[1].replace(rubyRe, '');
        if (/[\u4e00-\u9faf]/.test(strippedRuby)) {
          errors.push(`[ruby-leak:${file}:${idx + 1}] Unannotated kanji in sentence: ${fm[1]}`);
        }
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

// 6. Validate reading grammarRefs across all reading modules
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

// 7. Validate 100% tunnel coverage (zero orphans) + valid routes + masterable steps
const tunnelsSrc = fs.readFileSync(path.join(root, 'src', 'core', 'tunnels.ts'), 'utf8');
const tunneledGrammar = new Set();
const tunneledGuides = new Set();
const tunneledPitfalls = new Set();
const tunneledReadings = new Set();

for (const m of tunnelsSrc.matchAll(/route:\s*\{\s*section:\s*'([^']+)'(?:,\s*(?:id|clusterId|char):\s*'([^']+)')?\s*\}/g)) {
  const sec = m[1];
  const id = m[2];
  if (sec === 'grammar') {
    if (!grammarIds.has(id)) errors.push(`[tunnels.ts] Broken route: grammar:${id}`);
    else tunneledGrammar.add(id);
  } else if (sec === 'guides') {
    if (!guideIds.has(id)) errors.push(`[tunnels.ts] Broken route: guides:${id}`);
    else tunneledGuides.add(id);
  } else if (sec === 'pitfalls') {
    if (!pitfallIds.has(id)) errors.push(`[tunnels.ts] Broken route: pitfalls:${id}`);
    else tunneledPitfalls.add(id);
  } else if (sec === 'reading') {
    if (!id || !readingIds.has(id)) errors.push(`[tunnels.ts] Broken route: reading:${id}`);
    else tunneledReadings.add(id);
  } else if (!['kana', 'spoken', 'kanji', 'vocab'].includes(sec)) {
    errors.push(`[tunnels.ts] Unmasterable tunnel step section: ${sec}`);
  }
}

for (const gid of grammarIds) {
  if (!tunneledGrammar.has(gid)) errors.push(`[tunnels.ts] Orphan grammar not in 4-Stage Path: ${gid}`);
}
for (const gid of guideIds) {
  if (!tunneledGuides.has(gid)) errors.push(`[tunnels.ts] Orphan guide not in 4-Stage Path: ${gid}`);
}
for (const pid of pitfallIds) {
  if (!tunneledPitfalls.has(pid)) errors.push(`[tunnels.ts] Orphan pitfall not in 4-Stage Path: ${pid}`);
}
for (const rid of readingIds) {
  if (!tunneledReadings.has(rid)) errors.push(`[tunnels.ts] Orphan reading not in 4-Stage Path: ${rid}`);
}

// 8. Validate vocab uniqueness & kanjiOpenData quality gates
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
  'vocabN3SswFinal.ts',
];
const vocabIds = new Set();
let vocabCount = 0;
for (const vf of vocabFiles) {
  const s = fs.readFileSync(path.join(contentDir, vf), 'utf8');
  for (const m of s.matchAll(/(?:id:\s*'((?:vc|vf|va|v4|vw|vk|vl|vs|vtc|vpf|vhd|vfc|vtw|vm1|vm2|vqa|vsp|vau|vcp|vcc|vso|vna|vnd|vca|vno|vcv|vsy|vaf)-[a-z0-9-]+)'|\['((?:ln[345]|vca|vno|vcv|vsy|vaf)-[a-z0-9-]+)',)/g)) {
    const vid = m[1] || m[2];
    vocabCount++;
    if (vocabIds.has(vid)) errors.push(`[${vf}] Duplicate vocab ID: ${vid}`);
    vocabIds.add(vid);
  }
}

const kanjiData = JSON.parse(fs.readFileSync(path.join(contentDir, 'kanjiOpenData.json'), 'utf8'));
for (const k of kanjiData) {
  if (!k.meaningId || !k.meaningId.trim()) errors.push(`[kanjiOpenData] Empty meaningId for ${k.char}`);
  if (!Array.isArray(k.compounds) || k.compounds.length < 2) {
    errors.push(`[kanjiOpenData] Fewer than 2 compounds for ${k.char} (${k.compounds?.length ?? 0})`);
  }
  for (const c of k.compounds ?? []) {
    if (!c.reading || !c.reading.trim()) {
      errors.push(`[kanjiOpenData] Empty reading in compound ${c.word} for ${k.char}`);
    }
    if (/\([^)]*$/.test(c.meaning)) {
      errors.push(`[kanjiOpenData] Unclosed paren in compound ${c.word}: ${c.meaning}`);
    }
    if (/(pagi,\s*saya|^sebuah |nasi mentah|kekhawatiran|pekerjaan laboratorium|mengunjungi seseorang)/i.test(c.meaning)) {
      errors.push(`[kanjiOpenData] Uncleaned MT artifact in ${c.word}: ${c.meaning}`);
    }
  }
}

console.log(`Validated content files: ${contentFiles.length}`);
console.log(
  `Entries: ${grammarIds.size} grammar (ordered ${orderMap.size}, checks ${checkedGrammarIds.size}), ${guideIds.size} guides, ${pitfallIds.size} pitfalls, ${readingIds.size} readings (checks ${checkedReadingIds.size}), ${vocabCount} vocab items, ${kanjiData.length} kanji`
);
console.log(
  `4-Stage Path coverage: ${tunneledGrammar.size}/${grammarIds.size} grammar, ${tunneledGuides.size}/${guideIds.size} guides, ${tunneledPitfalls.size}/${pitfallIds.size} pitfalls, ${tunneledReadings.size}/${readingIds.size} readings`
);
console.log(`SKM N3 syllabus mapped: ${skmMapped}/${skmTotal} · CBT question option sets: ${cbtOptionSets}`);
console.log(`Indexed inline ruby tokens: ${rubyCount}`);
if (warnings.length) {
  console.warn('Warnings:\n' + warnings.map((w) => `  - ${w}`).join('\n'));
}
if (errors.length) {
  console.error(`Errors (${errors.length}):\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log('Content validation v2 passed with 0 errors.');
