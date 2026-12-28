export interface KanaCell {
  h: string;
  k: string;
  r: string;
  /** True when pronunciation deviates slightly from the naive row+vowel pattern (shi, chi, tsu, fu, etc.). */
  irregular?: boolean;
}

export interface KanaRow {
  row: string;
  cells: Array<KanaCell | null>;
}

export const GOJUON_ROWS: KanaRow[] = [
  {
    row: '∅',
    cells: [
      { h: 'あ', k: 'ア', r: 'a' },
      { h: 'い', k: 'イ', r: 'i' },
      { h: 'う', k: 'ウ', r: 'u' },
      { h: 'え', k: 'エ', r: 'e' },
      { h: 'お', k: 'オ', r: 'o' },
    ],
  },
  {
    row: 'k',
    cells: [
      { h: 'か', k: 'カ', r: 'ka' },
      { h: 'き', k: 'キ', r: 'ki' },
      { h: 'く', k: 'ク', r: 'ku' },
      { h: 'け', k: 'ケ', r: 'ke' },
      { h: 'こ', k: 'コ', r: 'ko' },
    ],
  },
  {
    row: 's',
    cells: [
      { h: 'さ', k: 'サ', r: 'sa' },
      { h: 'し', k: 'シ', r: 'shi', irregular: true },
      { h: 'す', k: 'ス', r: 'su' },
      { h: 'せ', k: 'セ', r: 'se' },
      { h: 'そ', k: 'ソ', r: 'so' },
    ],
  },
  {
    row: 't',
    cells: [
      { h: 'た', k: 'タ', r: 'ta' },
      { h: 'ち', k: 'チ', r: 'chi', irregular: true },
      { h: 'つ', k: 'ツ', r: 'tsu', irregular: true },
      { h: 'て', k: 'テ', r: 'te' },
      { h: 'と', k: 'ト', r: 'to' },
    ],
  },
  {
    row: 'n',
    cells: [
      { h: 'な', k: 'ナ', r: 'na' },
      { h: 'に', k: 'ニ', r: 'ni' },
      { h: 'ぬ', k: 'ヌ', r: 'nu' },
      { h: 'ね', k: 'ネ', r: 'ne' },
      { h: 'の', k: 'ノ', r: 'no' },
    ],
  },
  {
    row: 'h',
    cells: [
      { h: 'は', k: 'ハ', r: 'ha' },
      { h: 'ひ', k: 'ヒ', r: 'hi' },
      { h: 'ふ', k: 'フ', r: 'fu', irregular: true },
      { h: 'へ', k: 'ヘ', r: 'he' },
      { h: 'ほ', k: 'ホ', r: 'ho' },
    ],
  },
  {
    row: 'm',
    cells: [
      { h: 'ま', k: 'マ', r: 'ma' },
      { h: 'み', k: 'ミ', r: 'mi' },
      { h: 'む', k: 'ム', r: 'mu' },
      { h: 'め', k: 'メ', r: 'me' },
      { h: 'も', k: 'モ', r: 'mo' },
    ],
  },
  {
    row: 'y',
    cells: [
      { h: 'や', k: 'ヤ', r: 'ya' },
      null,
      { h: 'ゆ', k: 'ユ', r: 'yu' },
      null,
      { h: 'よ', k: 'ヨ', r: 'yo' },
    ],
  },
  {
    row: 'r',
    cells: [
      { h: 'ら', k: 'ラ', r: 'ra' },
      { h: 'り', k: 'リ', r: 'ri' },
      { h: 'る', k: 'ル', r: 'ru' },
      { h: 'れ', k: 'レ', r: 're' },
      { h: 'ろ', k: 'ロ', r: 'ro' },
    ],
  },
  {
    row: 'w / n',
    cells: [
      { h: 'わ', k: 'ワ', r: 'wa' },
      null,
      null,
      null,
      { h: 'を', k: 'ヲ', r: 'o (wo)', irregular: true },
    ],
  },
  {
    row: 'ん',
    cells: [{ h: 'ん', k: 'ン', r: 'n' }, null, null, null, null],
  },
];

export const DAKUTEN_ROWS: KanaRow[] = [
  {
    row: 'g',
    cells: [
      { h: 'が', k: 'ガ', r: 'ga' },
      { h: 'ぎ', k: 'ギ', r: 'gi' },
      { h: 'ぐ', k: 'グ', r: 'gu' },
      { h: 'げ', k: 'ゲ', r: 'ge' },
      { h: 'ご', k: 'ゴ', r: 'go' },
    ],
  },
  {
    row: 'z',
    cells: [
      { h: 'ざ', k: 'ザ', r: 'za' },
      { h: 'じ', k: 'ジ', r: 'ji', irregular: true },
      { h: 'ず', k: 'ズ', r: 'zu' },
      { h: 'ぜ', k: 'ゼ', r: 'ze' },
      { h: 'ぞ', k: 'ゾ', r: 'zo' },
    ],
  },
  {
    row: 'd',
    cells: [
      { h: 'だ', k: 'ダ', r: 'da' },
      { h: 'ぢ', k: 'ヂ', r: 'ji (di)', irregular: true },
      { h: 'づ', k: 'ヅ', r: 'zu (du)', irregular: true },
      { h: 'で', k: 'デ', r: 'de' },
      { h: 'ど', k: 'ド', r: 'do' },
    ],
  },
  {
    row: 'b',
    cells: [
      { h: 'ば', k: 'バ', r: 'ba' },
      { h: 'び', k: 'ビ', r: 'bi' },
      { h: 'ぶ', k: 'ブ', r: 'bu' },
      { h: 'べ', k: 'ベ', r: 'be' },
      { h: 'ぼ', k: 'ボ', r: 'bo' },
    ],
  },
  {
    row: 'p',
    cells: [
      { h: 'ぱ', k: 'パ', r: 'pa' },
      { h: 'ぴ', k: 'ピ', r: 'pi' },
      { h: 'ぷ', k: 'プ', r: 'pu' },
      { h: 'ぺ', k: 'ペ', r: 'pe' },
      { h: 'ぽ', k: 'ポ', r: 'po' },
    ],
  },
];

export const YOUON_ROWS: KanaRow[] = [
  {
    row: 'ky',
    cells: [
      { h: 'きゃ', k: 'キャ', r: 'kya' },
      { h: 'きゅ', k: 'キュ', r: 'kyu' },
      { h: 'きょ', k: 'キョ', r: 'kyo' },
    ],
  },
  {
    row: 'sh',
    cells: [
      { h: 'しゃ', k: 'シャ', r: 'sha' },
      { h: 'しゅ', k: 'シュ', r: 'shu' },
      { h: 'しょ', k: 'ショ', r: 'sho' },
    ],
  },
  {
    row: 'ch',
    cells: [
      { h: 'ちゃ', k: 'チャ', r: 'cha' },
      { h: 'ちゅ', k: 'チュ', r: 'chu' },
      { h: 'ちょ', k: 'チョ', r: 'cho' },
    ],
  },
  {
    row: 'ny',
    cells: [
      { h: 'にゃ', k: 'ニャ', r: 'nya' },
      { h: 'にゅ', k: 'ニュ', r: 'nyu' },
      { h: 'にょ', k: 'ニョ', r: 'nyo' },
    ],
  },
  {
    row: 'hy',
    cells: [
      { h: 'ひゃ', k: 'ヒャ', r: 'hya' },
      { h: 'ひゅ', k: 'ヒュ', r: 'hyu' },
      { h: 'ひょ', k: 'ヒョ', r: 'hyo' },
    ],
  },
  {
    row: 'my',
    cells: [
      { h: 'みゃ', k: 'ミャ', r: 'mya' },
      { h: 'みゅ', k: 'ミュ', r: 'myu' },
      { h: 'みょ', k: 'ミョ', r: 'myo' },
    ],
  },
  {
    row: 'ry',
    cells: [
      { h: 'りゃ', k: 'リャ', r: 'rya' },
      { h: 'りゅ', k: 'リュ', r: 'ryu' },
      { h: 'りょ', k: 'リョ', r: 'ryo' },
    ],
  },
  {
    row: 'gy',
    cells: [
      { h: 'ぎゃ', k: 'ギャ', r: 'gya' },
      { h: 'ぎゅ', k: 'ギュ', r: 'gyu' },
      { h: 'ぎょ', k: 'ギョ', r: 'gyo' },
    ],
  },
  {
    row: 'j',
    cells: [
      { h: 'じゃ', k: 'ジャ', r: 'ja' },
      { h: 'じゅ', k: 'ジュ', r: 'ju' },
      { h: 'じょ', k: 'ジョ', r: 'jo' },
    ],
  },
  {
    row: 'by',
    cells: [
      { h: 'びゃ', k: 'ビャ', r: 'bya' },
      { h: 'びゅ', k: 'ビュ', r: 'byu' },
      { h: 'びょ', k: 'ビョ', r: 'byo' },
    ],
  },
  {
    row: 'py',
    cells: [
      { h: 'ぴゃ', k: 'ピャ', r: 'pya' },
      { h: 'ぴゅ', k: 'ピュ', r: 'pyu' },
      { h: 'ぴょ', k: 'ピョ', r: 'pyo' },
    ],
  },
];

export interface ConfusableGroup {
  script: 'Katakana' | 'Hiragana';
  chars: Array<{ glyph: string; reading: string; cue: string }>;
}

export const CONFUSABLE_GROUPS: ConfusableGroup[] = [
  {
    script: 'Katakana',
    chars: [
      { glyph: 'シ', reading: 'shi', cue: 'Dua titik bertumpuk vertikal; garis panjang ditarik dari bawah ke atas (arah sama dengan し).' },
      { glyph: 'ツ', reading: 'tsu', cue: 'Dua titik berjajar mendatar di atas; garis panjang ditarik dari atas ke bawah (arah sama dengan つ).' },
    ],
  },
  {
    script: 'Katakana',
    chars: [
      { glyph: 'ン', reading: 'n', cue: 'Titik lebih datar; garis panjang menyapu ke atas dari kiri bawah (mirip シ).' },
      { glyph: 'ソ', reading: 'so', cue: 'Titik lebih tegak; garis panjang turun dari kanan atas ke kiri bawah (mirip ツ).' },
    ],
  },
  {
    script: 'Katakana',
    chars: [
      { glyph: 'ク', reading: 'ku', cue: 'Terbuka di atas, tanpa garis melintang di tengah.' },
      { glyph: 'タ', reading: 'ta', cue: 'Seperti ク dengan satu goresan pendek memotong di dalam.' },
      { glyph: 'ケ', reading: 'ke', cue: 'Ada garis datar panjang di atas yang menembus ke kanan.' },
    ],
  },
  {
    script: 'Katakana',
    chars: [
      { glyph: 'フ', reading: 'fu', cue: 'Satu sudut lengkung sederhana tanpa tiang kiri.' },
      { glyph: 'ワ', reading: 'wa', cue: 'Seperti フ ditambah tiang pendek di kiri.' },
      { glyph: 'ウ', reading: 'u', cue: 'Seperti ワ ditambah satu goresan kecil di atas.' },
    ],
  },
  {
    script: 'Hiragana',
    chars: [
      { glyph: 'ぬ', reading: 'nu', cue: 'Berakhir dengan simpul melingkar di kanan bawah.' },
      { glyph: 'め', reading: 'me', cue: 'Terbuka halus tanpa simpul di ujung.' },
    ],
  },
  {
    script: 'Hiragana',
    chars: [
      { glyph: 'わ', reading: 'wa', cue: 'Ujung kanan melengkung ke dalam, tanpa simpul.' },
      { glyph: 'れ', reading: 're', cue: 'Ujung kanan mencuat keluar ke kanan.' },
      { glyph: 'ね', reading: 'ne', cue: 'Ujung kanan membentuk simpul kecil.' },
    ],
  },
  {
    script: 'Hiragana',
    chars: [
      { glyph: 'は', reading: 'ha', cue: 'Satu garis mendatar di bagian kanan.' },
      { glyph: 'ほ', reading: 'ho', cue: 'Dua garis mendatar di bagian kanan, tertutup di atas.' },
    ],
  },
  {
    script: 'Hiragana',
    chars: [
      { glyph: 'る', reading: 'ru', cue: 'Ada simpul bulat tertutup di bagian bawah.' },
      { glyph: 'ろ', reading: 'ro', cue: 'Terbuka di bagian bawah tanpa simpul.' },
    ],
  },
];
