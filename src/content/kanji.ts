import kanjiOpenData from './kanjiOpenData.json';
import type { JLPTLevel, KanjiCompound, KanjiEntry, ParetoTier } from './schema';

const CURATED_KANJI_ENTRIES: KanjiEntry[] = [
  {
    char: '言',
    level: 'N5',
    pareto: 'core',
    meaningId: 'bicara, kata',
    onyomi: ['ゲン', 'ゴン'],
    kunyomi: ['い.う', 'こと'],
    strokes: 7,
    components: ['言', '口'],
    structureNote: 'Garis suara keluar dari mulut (口). Sering menandai kanji terkait bahasa, diskusi, dan catatan.',
    compounds: [
      { word: '言語', reading: 'げんご', meaning: 'bahasa', level: 'N3' },
      { word: '言葉', reading: 'ことば', meaning: 'kata / bahasa', level: 'N5' },
      { word: '言う', reading: 'いう', meaning: 'berkata', level: 'N5' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '語',
    level: 'N5',
    pareto: 'core',
    meaningId: 'bahasa, istilah, bercerita',
    onyomi: ['ゴ'],
    kunyomi: ['かた.る'],
    strokes: 14,
    components: ['言', '口', '五'],
    structureNote: '言 (kata) + 吾 (diri/bunyi "go"). Menyatukan konsep tutur kata terstruktur.',
    compounds: [
      { word: '日本語', reading: 'にほんご', meaning: 'bahasa Jepang', level: 'N5' },
      { word: '物語', reading: 'ものがたり', meaning: 'cerita / kisah', level: 'N3' },
      { word: '単語', reading: 'たんご', meaning: 'kosakata / kata', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '話',
    level: 'N5',
    pareto: 'core',
    meaningId: 'berbicara, topik',
    onyomi: ['ワ'],
    kunyomi: ['はな.す', 'はなし'],
    strokes: 13,
    components: ['言', '舌', '口'],
    structureNote: '言 (kata) + 舌 (lidah). Aktivitas menuturkan kata lewat lidah.',
    compounds: [
      { word: '会話', reading: 'かいわ', meaning: 'percakapan', level: 'N4' },
      { word: '電話', reading: 'でんわ', meaning: 'telepon', level: 'N5' },
      { word: '話題', reading: 'わだい', meaning: 'topik pembicaraan', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '読',
    level: 'N5',
    pareto: 'core',
    meaningId: 'membaca',
    onyomi: ['ドク', 'トク'],
    kunyomi: ['よ.む'],
    strokes: 14,
    components: ['言', '士', '売'],
    structureNote: 'Komponen 言 menandai kaitannya dengan teks/ujaran.',
    compounds: [
      { word: '読書', reading: 'どくしょ', meaning: 'kegiatan membaca', level: 'N3' },
      { word: '読む', reading: 'よむ', meaning: 'membaca', level: 'N5' },
      { word: '読解', reading: 'どっかい', meaning: 'pemahaman bacaan', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '記',
    level: 'N3',
    pareto: 'high-yield',
    meaningId: 'mencatat, merekam',
    onyomi: ['キ'],
    kunyomi: ['しる.す'],
    strokes: 10,
    components: ['言', '己'],
    structureNote: '言 (kata) + 己 (diri / urutan). Menulis catatan teratur untuk diingat.',
    compounds: [
      { word: '記事', reading: 'きじ', meaning: 'artikel berita', level: 'N3' },
      { word: '日記', reading: 'にっき', meaning: 'buku harian', level: 'N4' },
      { word: '記憶', reading: 'きおく', meaning: 'ingatan / memori', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '説',
    level: 'N3',
    pareto: 'core',
    meaningId: 'menjelaskan, teori',
    onyomi: ['セツ', 'ゼイ'],
    kunyomi: ['と.く'],
    strokes: 14,
    components: ['言', '兄', '口'],
    structureNote: '言 (kata) + 兌 (melepaskan/membuka). Membuka makna agar jelas dipahami.',
    compounds: [
      { word: '説明', reading: 'せつめい', meaning: 'penjelasan', level: 'N4' },
      { word: '小説', reading: 'しょうせつ', meaning: 'novel', level: 'N4' },
      { word: '解説', reading: 'かいせつ', meaning: 'komentar / uraian teknis', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '明',
    level: 'N4',
    pareto: 'core',
    meaningId: 'terang, jelas, esok',
    onyomi: ['メイ', 'ミョウ'],
    kunyomi: ['あか.るい', 'あ.ける'],
    strokes: 8,
    components: ['日', '月'],
    structureNote: '日 (matahari) + 月 (bulan) digabung = cahaya terang dan kejelasan.',
    compounds: [
      { word: '説明', reading: 'せつめい', meaning: 'penjelasan', level: 'N4' },
      { word: '明日', reading: 'あした', meaning: 'besok', level: 'N5' },
      { word: '明確', reading: 'めいかく', meaning: 'jelas dan tegas', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '時',
    level: 'N5',
    pareto: 'core',
    meaningId: 'waktu, jam',
    onyomi: ['ジ'],
    kunyomi: ['とき'],
    strokes: 10,
    components: ['日', '寺'],
    structureNote: '日 (matahari/hari) + 寺 (penunjuk ritme/kuil).',
    compounds: [
      { word: '時間', reading: 'じかん', meaning: 'waktu / durasi', level: 'N5' },
      { word: '時代', reading: 'じだい', meaning: 'era / zaman', level: 'N3' },
      { word: '同時', reading: 'どうじ', meaning: 'bersamaan', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '間',
    level: 'N5',
    pareto: 'core',
    meaningId: 'ruang antara, interval',
    onyomi: ['カン', 'ケン'],
    kunyomi: ['あいだ', 'ま'],
    strokes: 12,
    components: ['門', '日'],
    structureNote: '日 (cahaya matahari) masuk lewat celah 門 (gerbang) → ruang atau jarak waktu di antara dua titik.',
    compounds: [
      { word: '時間', reading: 'じかん', meaning: 'waktu', level: 'N5' },
      { word: '人間', reading: 'にんげん', meaning: 'manusia', level: 'N3' },
      { word: '間違える', reading: 'まちがえる', meaning: 'melakukan kesalahan', level: 'N4' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '問',
    level: 'N4',
    pareto: 'core',
    meaningId: 'bertanya, masalah',
    onyomi: ['モン'],
    kunyomi: ['と.う', 'と.い'],
    strokes: 11,
    components: ['門', '口'],
    structureNote: '口 (mulut) di depan 門 (gerbang) → mengetuk dan bertanya.',
    compounds: [
      { word: '問題', reading: 'もんだい', meaning: 'masalah / soal', level: 'N5' },
      { word: '質問', reading: 'しつもん', meaning: 'pertanyaan', level: 'N5' },
      { word: '訪問', reading: 'ほうもん', meaning: 'kunjungan', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '聞',
    level: 'N5',
    pareto: 'core',
    meaningId: 'mendengar, bertanya',
    onyomi: ['ブン', 'モン'],
    kunyomi: ['き.く', 'き.こえる'],
    strokes: 14,
    components: ['門', '耳'],
    structureNote: '耳 (telinga) menempel di 門 (pintu) → mendengarkan.',
    compounds: [
      { word: '新聞', reading: 'しんぶん', meaning: 'koran', level: 'N5' },
      { word: '聞く', reading: 'きく', meaning: 'mendengar / bertanya', level: 'N5' },
      { word: '聞こえる', reading: 'きこえる', meaning: 'terdengar', level: 'N4' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '開',
    level: 'N4',
    pareto: 'core',
    meaningId: 'membuka, mulai',
    onyomi: ['カイ'],
    kunyomi: ['あ.く', 'あ.ける', 'ひら.く'],
    strokes: 12,
    components: ['門', '手'],
    structureNote: 'Dua tangan melepas palang 門 (gerbang) sehingga terbuka.',
    compounds: [
      { word: '開始', reading: 'かいし', meaning: 'mulai', level: 'N3' },
      { word: '開発', reading: 'かいはつ', meaning: 'pengembangan (dev)', level: 'N3' },
      { word: '開く', reading: 'あく / ひらく', meaning: 'terbuka / membuka', level: 'N5' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '思',
    level: 'N4',
    pareto: 'core',
    meaningId: 'berpikir, merasa',
    onyomi: ['シ'],
    kunyomi: ['おも.う'],
    strokes: 9,
    components: ['田', '心'],
    structureNote: 'Kepala/ubun-ubun (田) di atas 心 (hati/pikiran).',
    compounds: [
      { word: '思う', reading: 'おもう', meaning: 'berpikir / merasa', level: 'N4' },
      { word: '思い出', reading: 'おもいで', meaning: 'kenangan', level: 'N3' },
      { word: '思考', reading: 'しこう', meaning: 'pola pikir', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '意',
    level: 'N4',
    pareto: 'core',
    meaningId: 'maksud, makna, kehendak',
    onyomi: ['イ'],
    kunyomi: [],
    strokes: 13,
    components: ['音', '日', '心'],
    structureNote: '音 (suara/bunyi) + 心 (pikiran) → suara yang muncul dari dalam pikiran.',
    compounds: [
      { word: '意味', reading: 'いみ', meaning: 'arti / makna', level: 'N4' },
      { word: '意見', reading: 'いけん', meaning: 'pendapat', level: 'N4' },
      { word: '注意', reading: 'ちゅうい', meaning: 'perhatian / peringatan', level: 'N4' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '感',
    level: 'N3',
    pareto: 'core',
    meaningId: 'merasakan, sensasi',
    onyomi: ['カン'],
    kunyomi: ['かん.じる'],
    strokes: 13,
    components: ['心', '口'],
    structureNote: 'Komponen 心 di bagian bawah langsung menandai ranah rasa dan persepsi batin.',
    compounds: [
      { word: '感じる', reading: 'かんじる', meaning: 'merasakan', level: 'N3' },
      { word: '感想', reading: 'かんそう', meaning: 'kesan', level: 'N3' },
      { word: '感覚', reading: 'かんかく', meaning: 'indera / perasaan', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '決',
    level: 'N3',
    pareto: 'core',
    meaningId: 'memutuskan, menetapkan',
    onyomi: ['ケツ'],
    kunyomi: ['き.める', 'き.まる'],
    strokes: 7,
    components: ['氵', '大'],
    structureNote: '氵 (air) memecahkan tanggul → keputusan final yang tidak berbalik.',
    compounds: [
      { word: '決定', reading: 'けってい', meaning: 'keputusan', level: 'N3' },
      { word: '解決', reading: 'かいけつ', meaning: 'penyelesaian masalah', level: 'N3' },
      { word: '決める', reading: 'きめる', meaning: 'memutuskan', level: 'N4' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '注',
    level: 'N4',
    pareto: 'high-yield',
    meaningId: 'menuang, memperhatikan',
    onyomi: ['チュウ'],
    kunyomi: ['そそ.ぐ'],
    strokes: 8,
    components: ['氵', '主'],
    structureNote: '氵 (air) + 主 (titik fokus/lampu). Memfokuskan aliran perhatian ke satu titik.',
    compounds: [
      { word: '注意', reading: 'ちゅうい', meaning: 'perhatian / hati-hati', level: 'N4' },
      { word: '注文', reading: 'ちゅうもん', meaning: 'pesanan', level: 'N4' },
      { word: '注目', reading: 'ちゅうもく', meaning: 'sorotan / perhatian', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '流',
    level: 'N3',
    pareto: 'high-yield',
    meaningId: 'mengalir, arus, gaya',
    onyomi: ['リュウ', 'ル'],
    kunyomi: ['なが.れる', 'なが.す'],
    strokes: 10,
    components: ['氵', '川'],
    structureNote: '氵 (air) mengikuti alur sungai di sisi kanan.',
    compounds: [
      { word: '流行', reading: 'りゅうこう', meaning: 'tren populer', level: 'N3' },
      { word: '交流', reading: 'こうりゅう', meaning: 'pertukaran / interaksi', level: 'N3' },
      { word: '流れる', reading: 'ながれる', meaning: 'mengalir', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '作',
    level: 'N4',
    pareto: 'core',
    meaningId: 'membuat, karya',
    onyomi: ['サク', 'サ'],
    kunyomi: ['つく.る'],
    strokes: 7,
    components: ['亻', '人'],
    structureNote: '亻 (orang) sedang membentuk/mengerjakan sesuatu.',
    compounds: [
      { word: '作成', reading: 'さくせい', meaning: 'pembuatan (dokumen/file)', level: 'N3' },
      { word: '作業', reading: 'さぎょう', meaning: 'pekerjaan / tugas teknis', level: 'N3' },
      { word: '作る', reading: 'つくる', meaning: 'membuat', level: 'N5' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '使',
    level: 'N4',
    pareto: 'core',
    meaningId: 'menggunakan, utusan',
    onyomi: ['シ'],
    kunyomi: ['つか.う'],
    strokes: 8,
    components: ['亻', '人', '口'],
    structureNote: '亻 (orang) menjalankan tugas/alat dengan perintah resmi.',
    compounds: [
      { word: '使用', reading: 'しよう', meaning: 'penggunaan', level: 'N3' },
      { word: '使う', reading: 'つかう', meaning: 'memakai', level: 'N5' },
      { word: '大使館', reading: 'たいしかん', meaning: 'kedutaan besar', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '働',
    level: 'N4',
    pareto: 'core',
    meaningId: 'bekerja',
    onyomi: ['ドウ'],
    kunyomi: ['はたら.く'],
    strokes: 13,
    components: ['亻', '人', '力'],
    structureNote: 'Kokuji (kanji buatan Jepang): 亻 (orang) + 動 (bergerak).',
    compounds: [
      { word: '働く', reading: 'はたらく', meaning: 'bekerja', level: 'N4' },
      { word: '労働', reading: 'ろうどう', meaning: 'tenaga kerja', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '変',
    level: 'N3',
    pareto: 'core',
    meaningId: 'berubah, aneh',
    onyomi: ['ヘン'],
    kunyomi: ['か.わる', 'か.える'],
    strokes: 9,
    components: ['言'],
    structureNote: 'Sering muncul pada istilah perubahan, revisi, dan variasi di teks N3.',
    compounds: [
      { word: '変更', reading: 'へんこう', meaning: 'perubahan / revisi', level: 'N3' },
      { word: '変化', reading: 'へんか', meaning: 'perubahan kondisi', level: 'N3' },
      { word: '大変', reading: 'たいへん', meaning: 'berat / sangat', level: 'N4' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '続',
    level: 'N3',
    pareto: 'core',
    meaningId: 'berlanjut, meneruskan',
    onyomi: ['ゾク'],
    kunyomi: ['つづ.く', 'つづ.ける'],
    strokes: 13,
    components: ['糸', '売'],
    structureNote: '糸 (benang) yang disambung terus tanpa putus.',
    compounds: [
      { word: '続く', reading: 'つづく', meaning: 'berlanjut', level: 'N4' },
      { word: '続ける', reading: 'つづける', meaning: 'melanjutkan', level: 'N4' },
      { word: '接続', reading: 'せつぞく', meaning: 'koneksi / sambungan', level: 'N3' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
  {
    char: '結',
    level: 'N3',
    pareto: 'core',
    meaningId: 'mengikat, hasil akhir',
    onyomi: ['ケツ'],
    kunyomi: ['むす.ぶ'],
    strokes: 12,
    components: ['糸', '士', '口'],
    structureNote: '糸 (benang) diikat rapat → kesimpulan, hasil, atau ikatan pernikahan.',
    compounds: [
      { word: '結果', reading: 'けっか', meaning: 'hasil', level: 'N3' },
      { word: '結論', reading: 'けつろん', meaning: 'kesimpulan', level: 'N3' },
      { word: '結婚', reading: 'けっこん', meaning: 'pernikahan', level: 'N4' },
    ],
    sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }, { slotId: 'klc', status: 'slot-ready' }],
  },
];

interface RawOpenKanji {
  char: string;
  level: JLPTLevel;
  pareto: ParetoTier;
  meaningId: string;
  onyomi: string[];
  kunyomi: string[];
  strokes: number;
  freq: number;
  components: string[];
  compounds: KanjiCompound[];
}

const COMP_NORM: Record<string, string> = {
  '氵': '水',
  '亻': '人',
  '扌': '手',
  '忄': '心',
};

const normalizeComps = (comps: string[]) =>
  Array.from(new Set(comps.map((c) => COMP_NORM[c] ?? c)));

const curatedMap = new Map<string, KanjiEntry>(
  CURATED_KANJI_ENTRIES.map((k) => [
    k.char,
    { ...k, components: normalizeComps(k.components) },
  ])
);

const LEVEL_RANK: Record<JLPTLevel, number> = { N5: 0, N4: 1, N3: 2 };

export const KANJI_ENTRIES: KanjiEntry[] = (() => {
  const merged: KanjiEntry[] = [];
  const seen = new Set<string>();

  for (const raw of kanjiOpenData as RawOpenKanji[]) {
    const curated = curatedMap.get(raw.char);
    if (curated) {
      merged.push({
        ...curated,
        components: normalizeComps([...curated.components, ...raw.components]).slice(0, 5),
      });
    } else {
      merged.push({
        char: raw.char,
        level: raw.level,
        pareto: raw.pareto,
        meaningId: raw.meaningId,
        onyomi: raw.onyomi,
        kunyomi: raw.kunyomi,
        strokes: raw.strokes,
        components: normalizeComps(raw.components),
        structureNote:
          raw.components.length > 1
            ? `Tersusun dari komponen ${raw.components.join(' + ')} (${raw.strokes} coretan · frekuensi #${raw.freq < 9000 ? raw.freq : '—'}).`
            : `Bentuk dasar mandiri (${raw.strokes} coretan · frekuensi #${raw.freq < 9000 ? raw.freq : '—'}).`,
        compounds: raw.compounds,
        sourceBindings: [{ slotId: 'kanjidic-open', status: 'active' }],
      });
    }
    seen.add(raw.char);
  }

  for (const curated of curatedMap.values()) {
    if (!seen.has(curated.char)) merged.push(curated);
  }

  return merged.sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level]);
})();

export const KANJI_COMPONENTS = [
  { key: 'ALL', label: 'Semua' },
  { key: '人', label: '人/亻 orang' },
  { key: '口', label: '口 mulut' },
  { key: '日', label: '日 matahari' },
  { key: '月', label: '月 bulan' },
  { key: '水', label: '水/氵 air' },
  { key: '木', label: '木 pohon' },
  { key: '土', label: '土 tanah' },
  { key: '心', label: '心/忄 hati' },
  { key: '手', label: '手/扌 tangan' },
  { key: '言', label: '言 kata' },
  { key: '辶', label: '辶 jalan' },
  { key: '宀', label: '宀 atap' },
  { key: '目', label: '目 mata' },
  { key: '刀', label: '刀/刂 pisau' },
  { key: '女', label: '女 wanita' },
  { key: '貝', label: '貝 nilai' },
  { key: '糸', label: '糸 benang' },
  { key: '力', label: '力 tenaga' },
  { key: '門', label: '門 gerbang' },
];
