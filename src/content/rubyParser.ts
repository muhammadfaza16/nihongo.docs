import { getLevelRank, inferKanjiLevel } from './kanjiLevels';
import type { ExtendedLevel, FuriganaMode } from './schema';

export interface RubySegment {
  text: string;
  reading?: string;
  level?: ExtendedLevel;
}

const RUBY_TOKEN_RE = /([\u4e00-\u9faf\u3400-\u4dbf々〆〇ヶ]+)[[［]([^\]］|｜]+)(?:[|｜](N[1-5]))?[\]］]/g;
const CJK_INNER_SPACE_RE = /([\u3040-\u30ff\u4e00-\u9faf\u3400-\u4dbf々〆〇ヶ\]］]) (?=[\u3040-\u30ff\u4e00-\u9faf\u3400-\u4dbf々〆〇ヶ0-9])/g;

/**
 * Parses inline ruby markup into typed tokens.
 * Format: `昨日[きのう|N5]の会議[かいぎ|N4]は長[なが|N5]かった。`
 * Plain text without brackets is preserved as-is.
 * Strips artificial ASCII spaces between adjacent Japanese characters so text
 * flows naturally without awkward mid-clause line breaks (except explicit chunked examples containing `／`).
 */
const parseCache = new Map<string, RubySegment[]>();
const stripCache = new Map<string, string>();
const MAX_CACHE = 4000;

export function parseRuby(input: string): RubySegment[] {
  const cached = parseCache.get(input);
  if (cached) return cached;

  const normalized = input.includes('／') ? input : input.replace(CJK_INNER_SPACE_RE, '$1');
  const segments: RubySegment[] = [];
  let lastIndex = 0;

  for (const match of normalized.matchAll(RUBY_TOKEN_RE)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      segments.push({ text: normalized.slice(lastIndex, start) });
    }
    segments.push({
      text: match[1],
      reading: match[2],
      level: (match[3] as ExtendedLevel | undefined) ?? inferKanjiLevel(match[1]),
    });
    lastIndex = start + match[0].length;
  }

  if (lastIndex < normalized.length) {
    segments.push({ text: normalized.slice(lastIndex) });
  }

  if (parseCache.size >= MAX_CACHE) parseCache.clear();
  parseCache.set(input, segments);
  return segments;
}

/** Strips ruby annotations so plain text can be indexed, copied, or searched cleanly. */
export function stripRuby(input: string): string {
  const cached = stripCache.get(input);
  if (cached !== undefined) return cached;
  const normalized = input.includes('／') ? input : input.replace(CJK_INNER_SPACE_RE, '$1');
  const res = normalized.replace(RUBY_TOKEN_RE, '$1');
  if (stripCache.size >= MAX_CACHE) stripCache.clear();
  stripCache.set(input, res);
  return res;
}

/** Returns kana-only reading text by replacing annotated segments with their reading. */
export function toReadingText(input: string): string {
  return input.replace(RUBY_TOKEN_RE, '$2');
}

/**
 * Decides whether a token's furigana should be rendered visibly or hidden.
 * In `hover` mode, furigana is rendered in DOM with a CSS hover reveal class.
 */
export function shouldShowFurigana(
  mode: FuriganaMode,
  tokenLevel?: ExtendedLevel
): 'visible' | 'hover' | 'hidden' {
  if (mode === 'off') return 'hidden';
  if (mode === 'all') return 'visible';
  if (mode === 'hover') return 'hover';

  const rank = getLevelRank(tokenLevel);
  if (mode === 'above-n5') return rank > getLevelRank('N5') ? 'visible' : 'hidden';
  if (mode === 'above-n4') return rank > getLevelRank('N4') ? 'visible' : 'hidden';
  return 'visible';
}

export const FURIGANA_MODE_META: Record<
  FuriganaMode,
  { label: string; short: string; description: string }
> = {
  all: {
    label: 'All',
    short: 'All',
    description: 'Tampilkan semua furigana di atas kanji.',
  },
  'above-n5': {
    label: 'Above N5',
    short: '>N5',
    description: 'Sembunyikan furigana N5, tampilkan N4/N3+.',
  },
  'above-n4': {
    label: 'Above N4',
    short: '>N4',
    description: 'Sembunyikan furigana N5–N4, tampilkan N3+.',
  },
  hover: {
    label: 'Hover',
    short: 'Hover',
    description: 'Teks kanji bersih; furigana muncul saat diarahkan kursor/sentuh.',
  },
  off: {
    label: 'Off',
    short: 'Off',
    description: 'Sembunyikan semua furigana (mode baca murni).',
  },
};
