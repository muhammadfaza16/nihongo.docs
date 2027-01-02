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

export interface ExtendedKatakanaRow {
  group: string;
  items: Array<{ k: string; r: string; example: string; meaning: string }>;
}

/**
 * Extended Katakana combinations (外来語専用音) required for foreign names,
 * workplace tools, and loanwords (DIJG Appendix 1).
 */
export const EXTENDED_KATAKANA_ROWS: ExtendedKatakanaRow[] = [
  {
    group: 'F (ファ行)',
    items: [
      { k: 'ファ', r: 'fa', example: 'ファイル', meaning: 'file / map dokumen' },
      { k: 'フィ', r: 'fi', example: 'フィルム', meaning: 'film / plastik pembungkus' },
      { k: 'フェ', r: 'fe', example: 'カフェ', meaning: 'kafe' },
      { k: 'フォ', r: 'fo', example: 'フォークリフト', meaning: 'forklift (gudang/pabrik)' },
    ],
  },
  {
    group: 'T / D (ティ・ディ)',
    items: [
      { k: 'ティ', r: 'ti', example: 'パーティー', meaning: 'pesta / perayaan' },
      { k: 'ディ', r: 'di', example: 'ディレクター', meaning: 'direktur / pengarah' },
      { k: 'トゥ', r: 'tu', example: 'タトゥー', meaning: 'tato' },
      { k: 'ドゥ', r: 'du', example: 'ドゥー', meaning: 'bunyi "du" (nama asing)' },
    ],
  },
  {
    group: 'SH / J / CH (シェ・チェ)',
    items: [
      { k: 'シェ', r: 'she', example: 'シェア', meaning: 'berbagi (share)' },
      { k: 'ジェ', r: 'je', example: 'ジェット', meaning: 'jet / semburan' },
      { k: 'チェ', r: 'che', example: 'チェック', meaning: 'pengecekan (check K3)' },
    ],
  },
  {
    group: 'W / V (ウィ・ヴ)',
    items: [
      { k: 'ウィ', r: 'wi', example: 'ウイルス', meaning: 'virus' },
      { k: 'ウェ', r: 'we', example: 'ウェブサイト', meaning: 'situs web' },
      { k: 'ウォ', r: 'wo', example: 'ウォーター', meaning: 'air minum (water)' },
      { k: 'ヴ', r: 'vu / v', example: 'ヴァイオリン', meaning: 'biola (bunyi v)' },
    ],
  },
  {
    group: 'TS (ツァ行)',
    items: [
      { k: 'ツァ', r: 'tsa', example: 'モーツァルト', meaning: 'Mozart' },
      { k: 'ツェ', r: 'tse', example: 'ツェルト', meaning: 'tenda darurat' },
      { k: 'ツォ', r: 'tso', example: 'カンツォーネ', meaning: 'canzone' },
    ],
  },
];

export const PITCH_MORA_EXAMPLES = [
  {
    pair: 'びょういん (4 ketuk) vs びよういん (5 ketuk)',
    beats: 'びょ・う・い・ん  vs  び・よ・う・い・ん',
    sayA: 'びょういん',
    sayB: 'びよういん',
    meaning: 'Rumah sakit (病院) vs Salon kecantikan (美容院) — huruf ょ kecil menyatu jadi 1 ketukan!',
  },
  {
    pair: 'はし (H-L) vs はし (L-H)',
    beats: 'HA-shi (turun)  vs  ha-SHI (naik)',
    sayA: 'はし',
    sayB: 'はし',
    meaning: 'Sumpit (箸: HA-shi) vs Jembatan (橋: ha-SHI).',
  },
  {
    pair: 'あめ (H-L) vs あめ (L-H)',
    beats: 'A-me (turun)  vs  a-ME (naik)',
    sayA: 'あめ',
    sayB: 'あめ',
    meaning: 'Hujan (雨: A-me) vs Permen (飴: a-ME).',
  },
  {
    pair: 'きって (3 ketuk) vs きて (2 ketuk)',
    beats: 'き・っ・て  vs  き・て',
    sayA: 'きって',
    sayB: 'きて',
    meaning: 'Prangko (切手) vs Datanglah (来て) — っ kecil tetap dihitung 1 ketukan diam penuh.',
  },
];

export const KANA_CONFUSABLE_CHECKS = [
  {
    promptJp: '「（　）フト」— Bacaan yang benar untuk "shift kerja" (shifuto) adalah...',
    promptId: 'Bedakan シ (shi) vs ツ (tsu) vs ソ (so) vs ン (n).',
    options: ['シ (シフト)', 'ツ (ツフト)', 'ソ (ソフト)', 'ン (ンフト)'],
    answerIndex: 0,
    why: 'シ (shi) punya 2 titik bertumpuk vertikal dan garis menyapu ke atas → シフト (shifuto).',
  },
  {
    promptJp: '「パソコ（　）」— Huruf penutup yang benar untuk "pasokon" (PC) adalah...',
    promptId: 'Bedakan ン (n) vs ソ (so) di akhir kata.',
    options: ['ン (パソコン)', 'ソ (パソコソ)', 'シ (パソコシ)', 'ツ (パソコツ)'],
    answerIndex: 0,
    why: 'ン (n) titiknya lebih mendatar dan garis panjangnya menyapu dari kiri bawah ke kanan atas.',
  },
  {
    promptJp: '「チェ（　）ク」— Cara menuliskan bunyi jeda konsonan pada "chekku" (cek) adalah...',
    promptId: 'Pilih sokuon Katakana yang tepat (ツ kecil vs besar).',
    options: ['ッ (チェック)', 'ツ (チェツク)', 'シ (チェシク)', 'ー (チェーク)'],
    answerIndex: 0,
    why: 'Jeda konsonan ganda (kk) di Katakana ditulis dengan ッ berukuran kecil: チェック.',
  },
  {
    promptJp: '「わ・れ・ね」— Huruf Hiragana yang dibaca "ne" (memiliki simpul bulat di kanan bawah) adalah...',
    promptId: 'Fokus pada ujung kanan bawah huruf.',
    options: ['ね', 'れ', 'わ', 'ぬ'],
    answerIndex: 0,
    why: 'ね (ne) berakhir dengan simpul kecil di kanan bawah; れ (re) mencuat ke luar; わ (wa) melengkung halus ke dalam.',
  },
];
