import kanjiOpenData from './kanjiOpenData.json';
import type { ExtendedLevel, JLPTLevel } from './schema';

/**
 * Single source of truth for JLPT N5 & N4 kanji sets, derived directly from
 * kanjiOpenData.json so furigana progression (>N5 / >N4) and the Kanji Explorer
 * never disagree.
 */
const N5_KANJI = new Set<string>();
const N4_KANJI = new Set<string>();

for (const entry of kanjiOpenData as Array<{ char: string; level: JLPTLevel }>) {
  if (entry.level === 'N5') N5_KANJI.add(entry.char);
  else if (entry.level === 'N4') N4_KANJI.add(entry.char);
}

const LEVEL_RANK: Record<ExtendedLevel, number> = {
  N5: 1,
  N4: 2,
  N3: 3,
  N2: 4,
  N1: 5,
};

/**
 * Infers the highest JLPT difficulty level among kanji characters in `kanjiText`.
 * If all kanji are N5 -> 'N5'; if max is N4 -> 'N4'; otherwise 'N3'.
 */
export function inferKanjiLevel(kanjiText: string): ExtendedLevel {
  let maxRank = 0;
  for (const ch of kanjiText) {
    if (!/[\u4e00-\u9faf\u3400-\u4dbf]/.test(ch)) continue;
    const r = N5_KANJI.has(ch) ? 1 : N4_KANJI.has(ch) ? 2 : 3;
    if (r > maxRank) maxRank = r;
  }
  if (maxRank <= 1) return 'N5';
  if (maxRank === 2) return 'N4';
  return 'N3';
}

export function getLevelRank(level?: ExtendedLevel): number {
  return level ? LEVEL_RANK[level] : 3;
}
