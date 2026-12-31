/**
 * Lightweight romaji -> hiragana converter for Ctrl+K search so queries like
 * "nakereba", "chau", "wakeda", "ippon", or "shika" match Japanese kana directly.
 */
const ROMAJI_TABLE: Array<[string, string]> = [
  ['ltsu', 'っ'], ['xtu', 'っ'], ['xtsu', 'っ'],
  ['kya', 'きゃ'], ['kyu', 'きゅ'], ['kyo', 'きょ'],
  ['sha', 'しゃ'], ['shu', 'しゅ'], ['sho', 'しょ'], ['sya', 'しゃ'], ['syu', 'しゅ'], ['syo', 'しょ'],
  ['cha', 'ちゃ'], ['chu', 'ちゅ'], ['cho', 'ちょ'], ['tya', 'ちゃ'], ['tyu', 'ちゅ'], ['tyo', 'ちょ'],
  ['nya', 'にゃ'], ['nyu', 'にゅ'], ['nyo', 'にょ'],
  ['hya', 'ひゃ'], ['hyu', 'ひゅ'], ['hyo', 'ひょ'],
  ['mya', 'みゃ'], ['myu', 'みゅ'], ['myo', 'みょ'],
  ['rya', 'りゃ'], ['ryu', 'りゅ'], ['ryo', 'りょ'],
  ['gya', 'ぎゃ'], ['gyu', 'ぎゅ'], ['gyo', 'ぎょ'],
  ['ja', 'じゃ'], ['ju', 'じゅ'], ['jo', 'じょ'], ['jya', 'じゃ'], ['jyu', 'じゅ'], ['jyo', 'じょ'],
  ['bya', 'びゃ'], ['byu', 'びゅ'], ['byo', 'びょ'],
  ['pya', 'ぴゃ'], ['pyu', 'ぴゅ'], ['pyo', 'ぴょ'],
  ['shi', 'し'], ['chi', 'ち'], ['tsu', 'つ'], ['fu', 'ふ'],
  ['ka', 'か'], ['ki', 'き'], ['ku', 'く'], ['ke', 'け'], ['ko', 'こ'],
  ['sa', 'さ'], ['si', 'し'], ['su', 'す'], ['se', 'せ'], ['so', 'そ'],
  ['ta', 'た'], ['ti', 'ち'], ['tu', 'つ'], ['te', 'て'], ['to', 'と'],
  ['na', 'な'], ['ni', 'に'], ['nu', 'ぬ'], ['ne', 'ね'], ['no', 'の'],
  ['ha', 'は'], ['hi', 'ひ'], ['hu', 'ふ'], ['he', 'へ'], ['ho', 'ほ'],
  ['ma', 'ま'], ['mi', 'み'], ['mu', 'む'], ['me', 'め'], ['mo', 'も'],
  ['ya', 'や'], ['yu', 'ゆ'], ['yo', 'よ'],
  ['ra', 'ら'], ['ri', 'り'], ['ru', 'る'], ['re', 'れ'], ['ro', 'ろ'],
  ['wa', 'わ'], ['wo', 'を'],
  ['ga', 'が'], ['gi', 'ぎ'], ['gu', 'ぐ'], ['ge', 'げ'], ['go', 'ご'],
  ['za', 'ざ'], ['zi', 'じ'], ['ji', 'じ'], ['zu', 'ず'], ['ze', 'ぜ'], ['zo', 'ぞ'],
  ['da', 'だ'], ['di', 'ぢ'], ['du', 'づ'], ['de', 'で'], ['do', 'ど'],
  ['ba', 'ば'], ['bi', 'び'], ['bu', 'ぶ'], ['be', 'べ'], ['bo', 'ぼ'],
  ['pa', 'ぱ'], ['pi', 'ぴ'], ['pu', 'ぷ'], ['pe', 'ぺ'], ['po', 'ぽ'],
  ['a', 'あ'], ['i', 'い'], ['u', 'う'], ['e', 'え'], ['o', 'お'],
];

const CONSONANTS = new Set('bcdfghjklmpqrstvwxyz'.split(''));

export function romajiToHiragana(input: string): string {
  const s = input.toLowerCase().trim();
  if (!/^[a-z\s'-]+$/.test(s)) return '';
  let out = '';
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === ' ' || ch === '-' || ch === "'") {
      i++;
      continue;
    }
    // Sokuon (double consonant, except nn)
    if (ch === s[i + 1] && CONSONANTS.has(ch)) {
      out += 'っ';
      i++;
      continue;
    }
    // Handle standalone 'n' before non-vowel or end
    if (ch === 'n') {
      const next = s[i + 1];
      if (next === 'n' || next === "'") {
        out += 'ん';
        i += 2;
        continue;
      }
      if (!next || (!'aiueoy'.includes(next) && next !== 'n')) {
        out += 'ん';
        i++;
        continue;
      }
    }
    let matched = false;
    for (const [rom, kana] of ROMAJI_TABLE) {
      if (s.startsWith(rom, i)) {
        out += kana;
        i += rom.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      out += ch;
      i++;
    }
  }
  return out;
}

const KANA_TO_ROMAJI: Record<string, string> = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  じゃ: 'ja', じゅ: 'ju', じょ: 'jo',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo',
  てぃ: 'ti', でぃ: 'di', うぃ: 'wi', うぇ: 'we', うぉ: 'wo',
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', を: 'o', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
};

/**
 * Converts hiragana/katakana (and ruby-stripped readings) to clean Hepburn romaji.
 * Handles sokuon (っ/ッ), katakana long vowel mark (ー), and okurigana dots (た.べる).
 */
export function kanaToRomaji(input: string): string {
  // Normalize katakana (ァ-ヶ) -> hiragana
  const hira = input.replace(/[\u30a1-\u30f6]/g, (c) =>
    String.fromCharCode(c.charCodeAt(0) - 0x60)
  );
  let out = '';
  let i = 0;
  while (i < hira.length) {
    const ch = hira[i];
    // Sokuon (small tsu): double next consonant
    if (ch === 'っ') {
      const nextPair = hira.slice(i + 1, i + 3);
      const nextRom = KANA_TO_ROMAJI[nextPair] ?? KANA_TO_ROMAJI[hira[i + 1]] ?? '';
      if (nextRom) {
        out += nextRom.startsWith('ch') ? 't' : nextRom[0];
      }
      i++;
      continue;
    }
    // Long vowel mark (ー)
    if (ch === 'ー') {
      const prev = out.slice(-1);
      if ('aiueo'.includes(prev)) out += prev;
      i++;
      continue;
    }
    // Okurigana separator dot (e.g. た.べる -> ta·beru -> taberu or ta-beru)
    if (ch === '.') {
      out += '.';
      i++;
      continue;
    }
    const pair = hira.slice(i, i + 2);
    if (pair.length === 2 && pair in KANA_TO_ROMAJI) {
      out += KANA_TO_ROMAJI[pair];
      i += 2;
      continue;
    }
    if (ch in KANA_TO_ROMAJI) {
      // Distinguish n before vowel/y with apostrophe (e.g. しんい -> shin'i)
      if (ch === 'ん') {
        const nxt = KANA_TO_ROMAJI[hira[i + 1]] ?? '';
        out += nxt && /^[aiueoy]/.test(nxt) ? "n'" : 'n';
      } else {
        out += KANA_TO_ROMAJI[ch];
      }
      i++;
      continue;
    }
    if (ch === '。') out += '. ';
    else if (ch === '、') out += ', ';
    else if (ch === '「' || ch === '」') out += '"';
    else out += ch;
    i++;
  }
  return out.replace(/\s+/g, ' ').trim();
}

