import type { ExtendedLevel } from './schema';

/**
 * Standard JLPT N5 (~103) and N4 (~181) kanji lookup sets.
 * Used by rubyParser so any ruby annotation without an explicit `|N5`/`|N4`
 * tag automatically inherits its true kanji level instead of defaulting to N3.
 */
const N5_KANJI = new Set(
  '一二三四五六七八九十百千万上下左右中大小長出本国人年日月火水木金土曜日時間分半前後今何毎週気天気電車駅校学生先生先友父父母子男女名語話聞読書見行来帰食飲買休会社店道外山川田花雨雪空海白赤青黒円高安新古多少広早長明入立待持知思住働作使泳走歩言'
);

const N4_KANJI = new Set(
  '不世主乗事京仕代以低住体作使便借元兄光写冬切別力勉動区医去台合同味品員問図地堂場夏夕夜太妹姉始字室家寒屋工市帰広度建弟弱強待心急悪意感所手打投教文料方旅族春昼暑暗曜有服朝業楽歌止正歩死民池注洋洗海漢牛物特犬理産用町画病発県真着知研社私秋究空答紙終習考者肉自色茶菜薬親計試説貸質走起足転近送通進運道重野銀開院集青音頭題風飯館首験魚鳥黒'
);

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
