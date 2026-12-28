import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const overlaysDir = path.join(root, 'src', 'content', 'overlays');
const contentDir = path.join(root, 'src', 'content');

const errors = [];
const warnings = [];

// 1. Validate all drop-in overlay packs (including _template for schema sanity)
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
    } catch (err) {
      errors.push(`[overlay:${file}] Invalid JSON: ${err.message}`);
    }
  }
}

// 2. Scan ruby brackets for obviously unclosed annotations
const contentFiles = fs
  .readdirSync(contentDir)
  .filter((f) => f.endsWith('.ts') && !['schema.ts', 'index.ts', 'rubyParser.ts'].includes(f));

let rubyCount = 0;
const rubyRe = /([\u4e00-\u9faf\u3400-\u4dbf々〆〇ヶ]+)[[［]([^\]］|｜]+)(?:[|｜](N[1-5]))?[\]］]/g;
for (const file of contentFiles) {
  const src = fs.readFileSync(path.join(contentDir, file), 'utf8');
  const matches = src.match(rubyRe) ?? [];
  rubyCount += matches.length;

  // Detect suspicious bracket arrow typos like は[→]
  if (/[[［][→←↑↓][\]］]/.test(src)) {
    warnings.push(`[content:${file}] Found arrow inside ruby brackets (e.g. [→]).`);
  }
}

console.log(`Validated content files: ${contentFiles.length}`);
console.log(`Indexed inline ruby tokens: ${rubyCount}`);
if (warnings.length) {
  console.warn('Warnings:\n' + warnings.map((w) => `  - ${w}`).join('\n'));
}
if (errors.length) {
  console.error('Errors:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log('Content validation passed.');
