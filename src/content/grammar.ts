import { GRAMMAR_ENRICHMENT } from './grammarEnrichment';
import { GRAMMAR_EXTRA_ENTRIES } from './grammarExtra';
import { GRAMMAR_EXTRA_EXAMPLES } from './grammarExtraExamples';
import { GRAMMAR_FOUNDATION_MNN } from './grammarFoundationMnn';
import { GRAMMAR_MNN_ENTRIES } from './grammarMnn';
import { GRAMMAR_SKM_N3_ENTRIES } from './grammarSkmN3';
import { GRAMMAR_QUICK_CHECKS, GRAMMAR_STUDY_ORDER } from './grammarStudyMeta';
import { GRAMMAR_V3_ENTRIES } from './grammarV3';
import type { GrammarCategory, GrammarEntry } from './schema';

export const GRAMMAR_CATEGORIES: Array<{
  id: GrammarCategory;
  label: string;
  description: string;
}> = [
  { id: 'particles', label: 'Partikel & Peran', description: 'Penanda peran gramatikal, relasi kata, dan partikel majemuk.' },
  { id: 'aspect-time', label: 'Waktu, Aspek & Perubahan', description: 'Bentuk 〜て, titik waktu, frekuensi, dan proses perubahan.' },
  { id: 'deontic-ability', label: 'Izin, Kewajiban & Kemampuan', description: 'Keinginan, potensi, izin, larangan, dan aturan.' },
  { id: 'logic-clauses', label: 'Alasan, Kontras & Syarat', description: 'Sebab-akibat, kontras, tujuan, skala, dan 4 kondisional.' },
  { id: 'epistemic-quote', label: 'Dugaan, Kepastian & Kutipan', description: 'Kutipan, probabilitas, kesan, kabar, dan kesimpulan logis.' },
  { id: 'voice-keigo', label: 'Arah Aksi, Voice & Keigo', description: 'Helper verba, memberi-menerima, pasif, kausatif, dan bahasa sopan.' },
];

const CORE_GRAMMAR_BASE: GrammarEntry[] = [
  // ===== PARTICLES =====
  {
    id: 'wa-particle',
    pattern: 'は (wa)',
    patternRuby: 'は',
    romaji: 'wa',
    titleId: 'Penanda Topik & Kontras',
    level: 'N5',
    pareto: 'core',
    category: 'particles',
    summary: 'Menetapkan kerangka pembahasan ("kalau bicara soal X...") atau mengontraskan dua hal.',
    signature: ['[Noun / Phrase] + は + [Predicate]'],
    coreLogic: [
      'Fungsi utama は adalah menetapkan topik kalimat agar konteks pembicaraan jelas.',
      'Informasi baru dan fokus kalimat berada di kanan は.',
      'は menggantikan が dan を secara langsung (bukan *がは atau *をは), dan menempel sesudah に / で / から / まで (には, では).',
    ],
    illegalTraps: [
      { wrong: '誰[だれ]は来[き]ましたか。', right: '誰[だれ]が来[き]ましたか。', why: 'Kata tanya (誰・何・どれ) tidak bisa menjadi topik は; wajib memakai が.' },
      { wrong: '私[わたし]はりんごをは食[た]べます。', right: '私[わたし]はりんごは食[た]べます。', why: 'は menggantikan を/が secara langsung, tidak ditumpuk (*をは / *がは).' },
    ],
    miniDiff: [
      { pattern: 'は (topik)', diff: 'Menetapkan konteks / kontras; fokus di sebelah kanan' },
      { pattern: 'が (subjek)', targetId: 'ga-particle', targetKind: 'grammar', diff: 'Menandai informasi baru / jawaban "siapa?"; fokus di kiri' },
    ],
    nuances: [
      {
        title: 'は kontras (menolak atau membandingkan)',
        body: 'Jika muncul di tengah kalimat atau pada dua frasa paralel, は menyiratkan "X sih iya, tapi Y belum tentu".',
        exampleJp: '肉[にく|N5]は 食[た|N5]べないけど、魚[さかな|N5]は 食[た|N5]べる。',
        exampleId: 'Daging sih gak makan, tapi ikan makan.',
      },
      {
        title: 'Tidak boleh setelah kata tanya',
        body: 'Kata tanya seperti 誰 / 何 / どれ tidak dapat diikuti は sebagai subjek. Wajib memakai が (誰が来た?).',
      },
    ],
    compareWith: [
      { targetId: 'wa-vs-ga', kind: 'pitfall', reason: 'Matriks cepat kapan harus pakai は vs が' },
      { targetId: 'ga-particle', kind: 'grammar', reason: 'Fokus informasi baru & subjek klausa' },
    ],
    examples: [
      {
        id: 'wa-ex-1',
        jp: 'この本[ほん|N5]は 初心者[しょしんしゃ|N3]にも 分[わ|N5]かりやすい。',
        romaji: 'Kono hon wa shoshinsha ni mo wakariyasui.',
        idTranslation: 'Buku ini mudah dipahami bahkan untuk pemula.',
        register: 'plain',
        breakdown: [
          { surface: 'この本', reading: 'このほん', gloss: 'buku ini', role: 'topik' },
          { surface: 'は', gloss: 'topik', role: 'partikel' },
          { surface: '初心者にも', reading: 'しょしんしゃにも', gloss: 'bahkan bagi pemula' },
          { surface: '分かりやすい', reading: 'わかりやすい', gloss: 'mudah dipahami', role: 'predikat' },
        ],
        source: 'original-docs',
      },
      {
        id: 'wa-ex-2',
        jp: '来週[らいしゅう|N5]の会議[かいぎ|N4]は オンラインで 行[おこな|N3]います。',
        romaji: 'Raishuu no kaigi wa onrain de okonaimasu.',
        idTranslation: 'Rapat minggu depan akan dilaksanakan secara daring.',
        register: 'polite',
        source: 'original-docs',
      },
    ],
    tags: ['topic', 'contrast', 'particle', 'core'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'wa', status: 'slot-ready' },
    ],
  },
  {
    id: 'ga-particle',
    pattern: 'が (ga)',
    patternRuby: 'が',
    romaji: 'ga',
    titleId: 'Subjek Gramatikal & Fokus Baru',
    level: 'N5',
    pareto: 'core',
    category: 'particles',
    summary: 'Mengidentifikasi pelaku/hal spesifik (informasi baru), subjek dalam anak kalimat, serta objek kata sifat/potensi.',
    signature: ['[Subject / Target] + が + [Verb / Adj / ある・いる]'],
    coreLogic: [
      'Mengunci fokus pada kata tepat di sebelah kiri が.',
      'Wajib dipakai pada klausa relatif/anak kalimat supaya tidak memecah topik utama di luar klausa.',
      'Banyak predikat keadaan/kemampuan dalam bahasa Jepang memperlakukan "objek" sebagai subjek が (好きだ, 分かる, できる, 欲しい).',
    ],
    nuances: [
      {
        title: 'Fenomena alam & penemuan langsung',
        body: 'Kejadian yang baru disadari indra hampir selalu memakai が.',
        exampleJp: 'あ、雨[あめ|N5]が 降[ふ|N5]ってきた。',
        exampleId: 'Eh, hujan mulai turun.',
      },
      {
        title: 'が sebagai konjungsi "tapi" (di akhir klausa)',
        body: 'Berbeda fungsi: setelah predikat (〜ですが / 〜たが), が bertindak sebagai penghubung kontras atau pembuka sopan.',
      },
    ],
    compareWith: [
      { targetId: 'wa-vs-ga', kind: 'pitfall', reason: 'Perbandingan lengkap は vs が' },
    ],
    examples: [
      {
        id: 'ga-ex-1',
        jp: '私[わたし|N5]が 昨日[きのう|N5] 送[おく|N4]ったメール、見[み|N5]てくれましたか。',
        romaji: 'Watashi ga kinou okutta meeru, mite kuremashita ka.',
        idTranslation: 'Email yang saya kirim kemarin, sudah sempat dilihat?',
        register: 'polite',
        note: 'が berada di dalam klausa modifier 私が昨日送った.',
        source: 'original-docs',
      },
    ],
    tags: ['subject', 'focus', 'particle', 'core'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'ga', status: 'slot-ready' },
    ],
  },
  {
    id: 'ni-particle',
    pattern: 'に (ni)',
    patternRuby: 'に',
    romaji: 'ni',
    titleId: 'Titik Waktu, Lokasi Statis & Target',
    level: 'N5',
    pareto: 'core',
    category: 'particles',
    summary: 'Partikel koordinat: menandai di mana sesuatu berada, waktu pasti, penerima aksi, atau tujuan akhir perubahan.',
    signature: [
      '[Waktu spesifik] + に',
      '[Lokasi statis / Target] + に + [いる・ある・行く・座る・置く]',
      '[Penerima] + に + [あげる・言う・教える]',
    ],
    coreLogic: [
      'Berlaku seperti titik koordinat di peta atau kalender.',
      'Jika aksi adalah perpindahan menuju titik akhir (masuk, duduk, menempel, berubah menjadi), gunakan に.',
      'Pada kalimat pasif (〜れる/られる) dan kausatif (〜せる/させる), に juga menandai agen pelaku.',
    ],
    nuances: [
      {
        title: 'Waktu relatif tidak memakai に',
        body: '今日, 明日, 昨日, 毎週, 今年 tidak menggunakan に. Hanya waktu bernomor/hari kalender (7時に, 5月に, 月曜日に).',
      },
      {
        title: 'Hasil perubahan dengan なる / する',
        body: 'Menyatakan berubah menjadi target status tertentu.',
        exampleJp: '部屋[へや|N5]が 静[しず|N4]かに なった。',
        exampleId: 'Kamarnya menjadi sunyi.',
      },
    ],
    compareWith: [
      { targetId: 'ni-vs-de', kind: 'pitfall', reason: 'Kapan pakai に vs で untuk lokasi' },
      { targetId: 'de-particle', kind: 'grammar', reason: 'Panggung aktivitas, alat, dan batas' },
    ],
    examples: [
      {
        id: 'ni-ex-1',
        jp: '7時[じ|N5]に 駅[えき|N5]の 改札[かいさつ|N3]で 会[あ|N5]いましょう。',
        romaji: 'Shichiji ni eki no kaisatsu de aimashou.',
        idTranslation: 'Ketemu jam 7 di gerbang tiket stasiun ya.',
        register: 'polite',
        note: '7時に (titik waktu) + 改札で (arena aktivitas bertemu).',
        source: 'original-docs',
      },
    ],
    tags: ['location', 'time', 'target', 'particle', 'core'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'ni', status: 'slot-ready' },
    ],
  },
  {
    id: 'de-particle',
    pattern: 'で (de)',
    patternRuby: 'で',
    romaji: 'de',
    titleId: 'Arena Aksi, Alat, Sebab & Batas',
    level: 'N5',
    pareto: 'core',
    category: 'particles',
    summary: 'Menandai tempat berlangsungnya aktivitas dinamis, sarana/alat, ruang lingkup perbandingan, serta penyebab ringan.',
    signature: [
      '[Tempat aksi] + で + [Verb dinamis]',
      '[Alat / Bahasa / Transportasi] + で',
      '[Lingkup] + で + 一番',
    ],
    coreLogic: [
      'Berbeda dari に (titik), で menandai lokasi aktivitas dinamis atau alat yang digunakan.',
      'Untuk penyebab ringan (風邪で休む), で dipakai pada kata benda peristiwa atau kondisi.',
    ],
    nuances: [
      {
        title: 'Batas jumlah / harga / waktu selesai',
        body: 'Menyatakan batas akhir pencapaian atau paket.',
        exampleJp: 'この作業[さぎょう|N3]は 30分[ぷん|N5]で 終[お|N5]わる。',
        exampleId: 'Pekerjaan ini selesai dalam 30 menit.',
      },
    ],
    compareWith: [{ targetId: 'ni-vs-de', kind: 'pitfall', reason: 'Pisahkan fungsi statis vs dinamis' }],
    examples: [
      {
        id: 'de-ex-1',
        jp: '英語[えいご|N5]の 資料[しりょう|N3]を 翻訳[ほんやく|N3]ツールで 確認[かくにん|N3]した。',
        romaji: 'Eigo no shiryou o honyaku tsuuru de kakunin shita.',
        idTranslation: 'Saya mengecek dokumen bahasa Inggris dengan alat terjemahan.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['location', 'means', 'tool', 'cause', 'particle', 'core'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'de', status: 'slot-ready' },
    ],
  },
  {
    id: 'no-particle',
    pattern: 'の (no)',
    patternRuby: 'の',
    romaji: 'no',
    titleId: 'Modifikasi Kata Benda & Nominalisasi',
    level: 'N5',
    pareto: 'core',
    category: 'particles',
    summary: 'Menghubungkan dua noun (modifikasi/kepemilikan) sekaligus mengubah kata kerja/sifat menjadi noun.',
    signature: ['[Noun A] + の + [Noun B]', '[Verb/Adj plain] + の (= kata benda / "hal")'],
    coreLogic: [
      'Di `[A] の [B]`, B adalah inti dan A adalah label/atribut B (bukan selalu kepemilikan — bisa asal, jenis, topik, atau waktu).',
      'Saat mengikuti predikat (`読むのが好きだ`), の berfungsi seperti nominalizer ("membaca" sebagai objek).',
    ],
    nuances: [
      {
        title: 'の vs こと sebagai nominalizer',
        body: 'の terasa lebih langsung/sensorik (melihat, mendengar, menunggu, suka). こと lebih cocok untuk aturan abstrak, pengalaman, dan akhir kalimat (〜ことができる, 〜ことにする).',
      },
    ],
    examples: [
      {
        id: 'no-ex-1',
        jp: '夜[よる|N5]に 走[はし|N5]るのが 習慣[しゅうかん|N3]になっている。',
        romaji: 'Yoru ni hashiru no ga shuukan ni natte iru.',
        idTranslation: 'Berlari di malam hari sudah menjadi kebiasaan.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['modifier', 'nominalizer', 'particle', 'core'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'no', status: 'slot-ready' },
    ],
  },

  // ===== ASPECT & VERB HELPERS =====
  {
    id: 'te-iru',
    pattern: '〜ている',
    patternRuby: '〜ている',
    romaji: 'te iru',
    titleId: 'Aksi Berlangsung vs Keadaan Hasil',
    level: 'N5',
    pareto: 'core',
    category: 'aspect-time',
    summary: 'Arti 〜ている ditentukan oleh sifat kata kerjanya.',
    signature: ['[Verb て-form] + いる (casual: 〜てる)'],
    coreLogic: [
      'Kata kerja duratif (食べる, 書く, 読む) → aksi sedang berlangsung.',
      'Kata kerja perubahan sesaat (結婚する, 知る, 着る, 開く, 死ぬ) → kondisi hasil yang bertahan.',
    ],
    nuances: [
      {
        title: 'Jebakan 知っている vs 知らない',
        body: 'Bentuk positif memakai 〜ている (tahu/mengenal). Negatifnya lazim 知らない (bukan *知っていない).',
      },
      {
        title: 'もう〜た ("sudah") vs まだ〜ていない ("belum")',
        body: 'Untuk menjawab "sudah?" (もう食べましたか), jawaban negatif wajib memakai 〜ていない: いいえ、まだ食べていません (bukan *まだ食べませんでした).',
      },
    ],
    compareWith: [
      { targetId: 'te-aru-oku', kind: 'grammar', reason: 'Hasil sengaja (〜てある) vs hasil alami (〜ている)' },
      { targetId: 'transitive-intransitive', kind: 'pitfall', reason: 'Hubungan 自動詞 + ている vs 他動詞 + てある' },
    ],
    examples: [
      {
        id: 'teiru-ex-1',
        jp: '彼[かれ|N4]は 東京[とうきょう|N5]に 住[す|N4]んでいて、エンジニアとして 働[はたら|N4]いている。',
        romaji: 'Kare wa Toukyou ni sunde ite, enjinia toshite hataraite iru.',
        idTranslation: 'Dia tinggal di Tokyo dan bekerja sebagai engineer.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['aspect', 'progressive', 'result-state', 'core'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'te-iru', status: 'slot-ready' },
    ],
  },
  {
    id: 'te-aru-oku',
    pattern: '〜てある / 〜ておく',
    patternRuby: '〜てある / 〜ておく',
    romaji: 'te aru / te oku',
    titleId: 'Keadaan Sengaja & Persiapan Awal',
    level: 'N4',
    pareto: 'high-yield',
    category: 'aspect-time',
    summary: '〜てある menyoroti kondisi yang sengaja sudah disiapkan; 〜ておく adalah aksi menyiapkannya lebih dulu (atau membiarkannya begitu).',
    signature: ['[Noun] が + [Verb他動詞 て-form] + ある', '[Verb て-form] + おく (casual: 〜とく)'],
    coreLogic: [
      'Pakai 〜ておく saat kamu BERENCANA melakukan persiapan sekarang demi masa depan (例: 予約しておく).',
      'Pakai 〜てある saat melihat HASIL persiapan yang sudah dilakukan seseorang (例: 予約してある).',
    ],
    nuances: [
      {
        title: '〜ておく bisa berarti "biarkan saja dulu"',
        body: 'Dalam kalimat seperti そのままにしておいて (biarkan saja begitu dulu), artinya mempertahankan kondisi yang sudah ada.',
      },
    ],
    compareWith: [{ targetId: 'te-iru', kind: 'grammar', reason: 'Keadaan netral vs keadaan yang sengaja disiapkan' }],
    examples: [
      {
        id: 'tearu-ex-1',
        jp: '会議[かいぎ|N4]の前[まえ|N5]に 資料[しりょう|N3]を 印刷[いんさつ|N3]しておいた。',
        romaji: 'Kaigi no mae ni shiryou o insatsu shite oita.',
        idTranslation: 'Sebelum rapat, saya sudah mencetak dokumennya terlebih dahulu.',
        register: 'plain',
        source: 'original-docs',
      },
      {
        id: 'tearu-ex-2',
        jp: 'ホワイトボードに 予定[よてい|N4]が 書[か|N5]いてある。',
        romaji: 'Howaitoboodo ni yotei ga kaite aru.',
        idTranslation: 'Di papan tulis sudah tertulis jadwalnya (oleh seseorang).',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['aspect', 'preparation', 'result', 'n4'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'te-aru', status: 'slot-ready' },
    ],
  },
  {
    id: 'te-shimau',
    pattern: '〜てしまう',
    patternRuby: '〜てしまう',
    romaji: 'te shimau',
    titleId: 'Tuntas Penuh / Tak Sengaja',
    level: 'N4',
    pareto: 'high-yield',
    category: 'aspect-time',
    summary: 'Bentuk ini menyatakan sesuatu selesai sepenuhnya atau terjadi tanpa disengaja.',
    signature: ['[Verb て-form] + しまう (casual: 〜ちゃう / 〜じゃう)'],
    coreLogic: [
      'Arah maknanya selalu bergantung konteks: 全部読んでしまった bisa berarti bangga selesai membaca penuh, atau menyesal sudah terlanjur tamat.',
      'Di bahasa lisan cepat, 〜てしまう hampir selalu menyusut menjadi 〜ちゃう (dan 〜でしまう menjadi 〜じゃう).',
    ],
    nuances: [
      {
        title: 'Tidak selalu negatif',
        body: 'Dalam kalimat 明日までに終わらせてしまおう (yuk kita selesaikan tuntas sebelum besok), nuansanya justru tegas dan efisien.',
      },
    ],
    examples: [
      {
        id: 'teshimau-ex-1',
        jp: '大事[だいじ|N4]なファイルを うっかり 消[け|N4]してしまった。',
        romaji: 'Daiji na fairu o ukkari keshite shimatta.',
        idTranslation: 'Saya tidak sengaja menghapus file penting.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['aspect', 'completion', 'regret', 'spoken'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'te-shimau', status: 'slot-ready' },
    ],
  },
  {
    id: 'giving-receiving',
    pattern: '〜てあげる / 〜てくれる / 〜てもらう',
    patternRuby: '〜てあげる / くれる / もらう',
    romaji: 'te ageru / te kureru / te morau',
    titleId: 'Vektor Aksi & Bantuan',
    level: 'N4',
    pareto: 'core',
    category: 'voice-keigo',
    summary: 'Menunjukkan siapa yang membantu siapa dan dari sudut pandang mana pembicara melihat bantuan itu.',
    signature: [
      '[Saya] は [Orang lain] に V-てあげる (saya → dia)',
      '[Orang lain] が ([Saya] に) V-てくれる (dia → saya/lingkaran saya)',
      '[Saya] は [Orang lain] に V-てもらう (saya menerima bantuan dari dia)',
    ],
    coreLogic: [
      'Arah panah empati = selalu menuju pembicara (atau keluarga/tim pembicara).',
      '〜てくれる menekankan kebaikan pihak luar yang berinisiatif. 〜てもらう menekankan fakta bahwa kamu mendapatkan/meminta jasa tersebut.',
      'Jangan pakai 〜てあげる ke atasan/orang yang belum dekat karena dapat terdengar merendahkan ("saya bantu nih").',
    ],
    nuances: [
      {
        title: 'Versi sopan: 〜てもらえますか / 〜てくれますか',
        body: 'Permintaan paling natural dalam hidup sehari-hari dan kantor Jepang.',
      },
    ],
    examples: [
      {
        id: 'gr-ex-1',
        jp: '先輩[せんぱい|N3]が コードを レビューしてくれた。',
        romaji: 'Senpai ga koodo o rebyuu shite kureta.',
        idTranslation: 'Senior berbaik hati me-review kode saya.',
        register: 'plain',
        source: 'original-docs',
      },
      {
        id: 'gr-ex-2',
        jp: '先輩[せんぱい|N3]に コードを レビューしてもらった。',
        romaji: 'Senpai ni koodo o rebyuu shite moratta.',
        idTranslation: 'Saya mendapatkan review kode dari senior.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['giving', 'receiving', 'favor', 'core'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'te-kureru-morau-ageru', status: 'slot-ready' },
    ],
  },

  // ===== CLAUSES & CONNECTORS =====
  {
    id: 'kara-vs-node',
    pattern: '〜から vs 〜ので',
    patternRuby: '〜から vs 〜ので',
    romaji: 'kara / node',
    titleId: 'Alasan Subjektif vs Objektif',
    level: 'N4',
    pareto: 'high-yield',
    category: 'logic-clauses',
    summary: 'Dua konektor "karena": 〜から menonjolkan penilaian pribadi/ajakan tegas, 〜ので terdengar netral, objektif, dan sopan.',
    signature: [
      '[Plain / Polite] + から',
      '[V/A plain] + ので  /  [N・na-Adj] + なので',
    ],
    coreLogic: [
      'Pakai 〜ので saat memberi alasan resmi, izin kerja, atau situasi di mana kamu tidak ingin terdengar defensif.',
      'Pakai 〜から saat alasan langsung mengarah ke perintah, saran, atau opini kuat (危ないから、触るな!).',
    ],
    formationTable: [
      { type: 'Verb / い-Adj', rule: 'plain + ので (行[い]くので · 高[たか]いので)' },
      { type: 'な-Adj / Noun', rule: '+ な + ので (静[しず]かなので · 雨[あめ]なので)' },
    ],
    illegalTraps: [
      { wrong: '雨[あめ]ので、中止[ちゅうし]になりました。', right: '雨[あめ]なので、中止[ちゅうし]になりました。', why: 'Noun dan な-Adj wajib memakai な sebelum ので.' },
      { wrong: '危[あぶ]ないので、触[さわ]るな！', right: '危[あぶ]ないから、触[さわ]るな！', why: 'Perintah keras tidak natural memakai 〜ので yang lembut; gunakan 〜から.' },
    ],
    nuances: [
      {
        title: 'Grammar trap: Noun + な + ので',
        body: 'Jangan menulis *雨ので — yang benar adalah 雨なので atau 雨ですので.',
      },
    ],
    examples: [
      {
        id: 'kn-ex-1',
        jp: '体調[たいちょう|N3]が 悪[わる|N5]いので、今日[きょう|N5]は 早退[そうたい|N3]させてください。',
        romaji: 'Taichou ga warui node, kyou wa soutai sasete kudasai.',
        idTranslation: 'Karena kondisi badan kurang baik, izinkan saya pulang lebih awal hari ini.',
        register: 'polite',
        source: 'original-docs',
      },
    ],
    tags: ['reason', 'because', 'connector', 'polite'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'node', status: 'slot-ready' },
    ],
  },
  {
    id: 'noni-temo',
    pattern: '〜のに vs 〜ても',
    patternRuby: '〜のに vs 〜ても',
    romaji: 'noni / temo',
    titleId: 'Kontras Faktual vs Hipotetis',
    level: 'N4',
    pareto: 'high-yield',
    category: 'logic-clauses',
    summary: '〜のに = "padahal" (fakta nyata yang bikin kaget/kecewa). 〜ても = "meskipun / sekalipun" (mencakup kondisi hipotetis atau umum).',
    signature: [
      '[V/A plain] + のに  /  [N・na-Adj] + なのに',
      '[V-て / A-くて / N-で] + も',
    ],
    coreLogic: [
      '〜のに hampir selalu membawa emosi pembicara (heran, kesal, tidak sesuai ekspektasi) dan TIDAK boleh diikuti perintah/keinginan.',
      '〜ても netral dan bisa dipakai untuk aturan umum maupun pengandaian masa depan.',
    ],
    illegalTraps: [
      { wrong: '雨[あめ]なのに、行[い]きましょう。', right: '雨[あめ]でも、行[い]きましょう。', why: '〜のに tidak boleh diikuti ajakan, perintah, atau kemauan; pakai 〜ても/でも.' },
    ],
    nuances: [
      {
        title: 'Larangan setelah 〜のに',
        body: 'Salah: *雨なのに、行きましょう. Benar: 雨でも、行きましょう (tetap pergi meski hujan).',
      },
    ],
    examples: [
      {
        id: 'noni-ex-1',
        jp: '何回[なんかい|N4]も 説明[せつめい|N4]したのに、まだ 間違[まちが|N4]えている。',
        romaji: 'Nankai mo setsumei shita noni, mada machigaete iru.',
        idTranslation: 'Padahal sudah dijelaskan berkali-kali, masih saja salah.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['contrast', 'although', 'even-if', 'connector'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'noni', status: 'slot-ready' },
    ],
  },
  {
    id: 'tame-ni-you-ni',
    pattern: '〜ために vs 〜ように',
    patternRuby: '〜ために vs 〜ように',
    romaji: 'tame ni / you ni',
    titleId: 'Tujuan Terkontrol vs Harapan/Hasil',
    level: 'N3',
    pareto: 'core',
    category: 'logic-clauses',
    summary: 'Keduanya berarti "supaya / agar / demi", tetapi ために dipakai untuk aksi yang bisa dikontrol penuh, sedangkan ように untuk target kondisi/kemampuan.',
    signature: [
      '[V-volitional/controlled 辞書形] / [Noun の] + ために',
      '[V-potential / ない-form / 自動詞] + ように',
    ],
    coreLogic: [
      'Subjek kalimat depan dan belakang pada ために biasanya SAMA dan aksinya disengaja (買うために貯金する).',
      'ように dipakai saat hasil tidak sepenuhnya berada di bawah kendali langsung (mis. "supaya bisa", "supaya tidak lupa", atau agar orang lain bertindak).',
    ],
    nuances: [
      {
        title: '〜ために juga berarti "karena (sebab)"',
        body: 'Jika menempel pada bentuk lampau/status negatif atau kata benda bencana (台風のために遅れた), artinya berubah menjadi "disebabkan oleh".',
      },
    ],
    examples: [
      {
        id: 'tame-ex-1',
        jp: '忘[わす|N4]れないように、メモしておこう。',
        romaji: 'Wasurenai you ni, memo shite okou.',
        idTranslation: 'Supaya tidak lupa, mari dicatat dulu.',
        register: 'plain',
        note: 'Pakai ように karena "tidak lupa" (negatif / non-volitional).',
        source: 'original-docs',
      },
      {
        id: 'tame-ex-2',
        jp: '日本[にほん|N5]で 働[はたら|N4]くために、毎日[まいにち|N5] 日本語[にほんご|N5]を 読[よ|N5]む。',
        romaji: 'Nihon de hataraku tame ni, mainichi nihongo o yomu.',
        idTranslation: 'Demi bekerja di Jepang, setiap hari saya membaca bahasa Jepang.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['purpose', 'goal', 'n3', 'core'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dijg', expectedKey: 'tame-ni-you-ni', status: 'slot-ready' },
      { slotId: 'skm-n3-grammar', expectedKey: 'purpose-unit', status: 'slot-ready' },
    ],
  },
  {
    id: 'koto-ni-suru-naru',
    pattern: '〜ことにする vs 〜ことになる',
    patternRuby: '〜ことにする vs 〜ことになる',
    romaji: 'koto ni suru / koto ni naru',
    titleId: 'Keputusan Pribadi vs Keputusan Eksternal',
    level: 'N4',
    pareto: 'high-yield',
    category: 'deontic-ability',
    summary: 'Membedakan "saya memutuskan" (する = aktif) vs "diputuskan / jadinya begitu" (なる = hasil aturan/keadaan).',
    signature: [
      '[V-辞書形 / V-ない] + ことにする (keputusan) / ことにしている (kebiasaan)',
      '[V-辞書形 / V-ない] + ことになる (ketetapan) / ことになっている (aturan)',
    ],
    coreLogic: [
      'する = agen manusia memilih langsung. なる = keputusan turun dari perusahaan, situasi, atau kesepakatan yang tidak ingin ditegaskan siapa penentunya.',
    ],
    nuances: [
      {
        title: '〜ことになっている untuk aturan kantor/sekolah',
        body: 'Sangat halus untuk menyampaikan aturan tanpa terdengar memerintah: この部屋は禁煙ということになっています.',
      },
    ],
    examples: [
      {
        id: 'koto-ex-1',
        jp: '来月[らいげつ|N5]から 新[あたら|N5]しいプロジェクトを 担当[たんとう|N3]することになった。',
        romaji: 'Raigetsu kara atarashii purojekuto o tantou suru koto ni natta.',
        idTranslation: 'Mulai bulan depan (diputuskan) saya akan menangani proyek baru.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['decision', 'rule', 'n4', 'n3'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'koto-ni-suru', status: 'slot-ready' },
      { slotId: 'skm-n3-grammar', expectedKey: 'koto-ni-naru', status: 'slot-ready' },
    ],
  },

  // ===== CONDITIONALS =====
  {
    id: 'tara-cond',
    pattern: '〜たら',
    patternRuby: '〜たら',
    romaji: 'tara',
    titleId: 'Kondisional Serbaguna & Urutan Waktu',
    level: 'N4',
    pareto: 'core',
    category: 'logic-clauses',
    summary: 'Bentuk kondisional paling aman untuk percakapan: menekankan bahwa Y terjadi SETELAH X selesai.',
    signature: ['[V-た / A-かった / N-だった] + ら'],
    coreLogic: [
      'Ambil bentuk lampau plain lalu tempel ら. Bisa dipakai untuk masa depan ("kalau nanti..."), saran, perintah, maupun momen penemuan di masa lalu.',
    ],
    nuances: [
      {
        title: 'Penemuan masa lalu dengan 〜たら',
        body: 'Contoh: ドアを開けたら、犬が寝ていた (pas kubuka pintunya, ternyata anjingnya sedang tidur).',
      },
    ],
    compareWith: [{ targetId: 'conditionals-matrix', kind: 'pitfall', reason: 'Bandingkan たら / ば / なら / と sekaligus' }],
    examples: [
      {
        id: 'tara-ex-1',
        jp: '家[いえ|N5]に 着[つ|N4]いたら、すぐ メッセージを 送[おく|N4]るね。',
        romaji: 'Ie ni tsuitara, sugu messeeji o okuru ne.',
        idTranslation: 'Begitu sampai rumah, gue langsung kirim pesan ya.',
        register: 'casual',
        source: 'original-docs',
      },
    ],
    tags: ['conditional', 'if', 'core'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'tara', status: 'slot-ready' },
    ],
  },
  {
    id: 'ba-cond',
    pattern: '〜ば',
    patternRuby: '〜ば',
    romaji: 'ba',
    titleId: 'Kondisional Logika & Syarat Minimum',
    level: 'N4',
    pareto: 'high-yield',
    category: 'logic-clauses',
    summary: 'Menekankan syarat yang dibutuhkan supaya hasil terjadi ("asalkan X, maka Y").',
    signature: ['[V-e行] + ば  /  [A-ければ]  /  [N-であれば]'],
    coreLogic: [
      'Sangat ringkas untuk mengekspresikan prinsip umum dan saran (〜ばいい).',
      'Hindari kalimat belakang berisi perintah/ajakan bila klausa depan berupa kata kerja aksi milik subjek yang sama.',
    ],
    nuances: [
      {
        title: 'Frasa tetap yang sering muncul: 〜ばいい / 〜ばよかった',
        body: 'どうしていいか分からない / もっと早く聞けばよかった (seandainya tadi tanya lebih awal).',
      },
    ],
    compareWith: [{ targetId: 'conditionals-matrix', kind: 'pitfall', reason: 'Lihat tabel perbandingan 4 kondisional' }],
    examples: [
      {
        id: 'ba-ex-1',
        jp: '毎日[まいにち|N5] 少[すこ|N5]しずつ 続[つづ|N4]ければ、自然[しぜん|N3]に 慣[な|N4]れる。',
        romaji: 'Mainichi sukoshi zutsu tsuzukereba, shizen ni nareru.',
        idTranslation: 'Kalau dilanjutkan sedikit demi sedikit tiap hari, lama-lama akan terbiasa secara alami.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['conditional', 'if', 'logic'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'ba', status: 'slot-ready' },
    ],
  },
  {
    id: 'nara-cond',
    pattern: '〜なら',
    patternRuby: '〜なら',
    romaji: 'nara',
    titleId: 'Kondisional Kontekstual ("Kalau memang...")',
    level: 'N4',
    pareto: 'high-yield',
    category: 'logic-clauses',
    summary: 'Menanggapi topik atau informasi yang baru diangkat dalam percakapan untuk memberi rekomendasi atau pendapat.',
    signature: ['[N / na-Adj / V-plain / A-plain] + なら'],
    coreLogic: [
      'Satu-satunya kondisional yang mengizinkan urutan waktu terbalik: "kalau mau pergi ke Jepang (besok), beli adaptor (hari ini)".',
    ],
    nuances: [
      {
        title: 'Konteks tidak harus diucapkan langsung',
        body: 'なら juga mengangkat asumsi bersama dari situasi di sekitar.',
      },
    ],
    compareWith: [{ targetId: 'conditionals-matrix', kind: 'pitfall', reason: 'Bandingkan urutan waktu dengan たら / と' }],
    examples: [
      {
        id: 'nara-ex-1',
        jp: '日本語[にほんご|N5]を 効率[こうりつ|N3]よく 学[まな|N3]びたいなら、まず 声[こえ|N4]に 出[だ|N5]して 読[よ|N5]むべきだ。',
        romaji: 'Nihongo o kouritsu yoku manabitai nara, mazu koe ni dashite yomu beki da.',
        idTranslation: 'Kalau ingin belajar bahasa Jepang secara efisien, mulailah dengan membaca bersuara.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['conditional', 'context', 'advice'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'nara', status: 'slot-ready' },
    ],
  },
  {
    id: 'to-cond',
    pattern: '〜と',
    patternRuby: '〜と',
    romaji: 'to',
    titleId: 'Kondisional Keniscayaan & Otomatis',
    level: 'N4',
    pareto: 'high-yield',
    category: 'logic-clauses',
    summary: 'Menyatakan akibat yang pasti mengikuti pemicu — hukum alam, sistem mekanis, arah jalan, atau kebiasaan konsisten.',
    signature: ['[V-辞書形 / V-ない] + と'],
    coreLogic: [
      'Tidak bisa diikuti kalimat kemauan/perintah/ajakan di sisi kanan.',
      'Untuk peristiwa masa lalu, 〜と memunculkan efek kamera: "begitu saya melakukan X, mendadak terjadi Y".',
    ],
    nuances: [
      {
        title: 'Tidak boleh pakai bentuk lampau di kiri と',
        body: 'Wajib plain non-past: 押すと開く (bukan *押したと開く).',
      },
    ],
    compareWith: [{ targetId: 'conditionals-matrix', kind: 'pitfall', reason: 'Lihat tabel perbandingan 4 kondisional' }],
    examples: [
      {
        id: 'to-ex-1',
        jp: '冬[ふゆ|N5]に なると、この 地域[ちいき|N3]は よく 雪[ゆき|N5]が 降[ふ|N5]る。',
        romaji: 'Fuyu ni naru to, kono chiiki wa yoku yuki ga furu.',
        idTranslation: 'Begitu masuk musim dingin, wilayah ini sering turun salju.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['conditional', 'automatic', 'natural-law'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'to', status: 'slot-ready' },
    ],
  },

  // ===== N3 EPISTEMIC & NUANCE =====
  {
    id: 'wake-da',
    pattern: '〜わけだ',
    patternRuby: '〜わけだ',
    romaji: 'wake da',
    titleId: 'Kesimpulan Logis ("Pantas Saja / Artinya")',
    level: 'N3',
    pareto: 'core',
    category: 'epistemic-quote',
    summary: 'Menunjukkan kesimpulan yang ditarik langsung dari fakta atau premis yang sudah diketahui.',
    signature: ['[V/A plain] + わけだ', '[N-の / na-Adj な] + わけだ'],
    coreLogic: [
      'わけ secara harfiah berarti "alasan/logika di balik sesuatu". 〜わけだ menghubungkan bukti → "oh, jadi wajar / artinya memang begitu".',
      'Turunan yang sering muncul di N3: わけではない (bukan berarti), わけがない (mustahil), わけにはいかない (tidak bisa karena aturan/tanggung jawab).',
    ],
    formationTable: [
      { type: 'Verb / い-Adj', rule: 'plain + わけだ (疲[つか]れるわけだ · 高[たか]いわけだ)' },
      { type: 'な-Adj', rule: '+ な + わけだ (上手[じょうず]なわけだ)' },
      { type: 'Noun', rule: '+ の / である + わけだ (プロなわけだ / プロのわけだ)' },
    ],
    miniDiff: [
      { pattern: '〜わけだ', diff: 'Kesimpulan dari fakta yang sudah tampak ("pantas saja")' },
      { pattern: '〜はずだ', targetId: 'hazu-da', targetKind: 'grammar', diff: 'Ekspektasi objektif berdasar bukti/jadwal ("seharusnya")' },
      { pattern: '〜べきだ', targetId: 'beki-da', targetKind: 'grammar', diff: 'Kewajiban moral / norma ("semestinya dilakukan")' },
    ],
    nuances: [
      {
        title: '〜わけではない (penolakan parsial)',
        body: 'Menghaluskan penolakan: "bukan berarti sama sekali tidak".',
        exampleJp: '高[たか|N5]いからといって、必[かなら|N3]ず 良[よ|N5]い わけではない。',
        exampleId: 'Mentang-mentang mahal, bukan berarti pasti bagus.',
      },
    ],
    compareWith: [
      { targetId: 'epistemic-n3', kind: 'pitfall', reason: 'Diff tajam わけだ vs はずだ vs べきだ' },
      { targetId: 'wake-ga-nai', kind: 'grammar', reason: 'Versi sangkalan kuat: mustahil' },
    ],
    examples: [
      {
        id: 'wake-ex-1',
        jp: '毎日[まいにち|N5] 10時間[じかん|N5] 働[はたら|N4]いているなら、疲[つか|N4]れるわけだ。',
        romaji: 'Mainichi juujikan hataraite iru nara, tsukareru wake da.',
        idTranslation: 'Kalau tiap hari kerja 10 jam, pantas saja capek.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['n3', 'conclusion', 'logic', 'core'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dijg', expectedKey: 'wake-da', status: 'slot-ready' },
      { slotId: 'skm-n3-grammar', expectedKey: 'wake-da', status: 'slot-ready' },
    ],
  },
  {
    id: 'wake-ga-nai',
    pattern: '〜わけがない',
    patternRuby: '〜わけがない',
    romaji: 'wake ga nai',
    titleId: 'Mustahil / Tidak Mungkin Secara Logika',
    level: 'N3',
    pareto: 'high-yield',
    category: 'epistemic-quote',
    summary: 'Menyangkal keras kemungkinan suatu hal karena tidak ada dasar logisnya.',
    signature: ['[V/A plain] + わけがない', '[N-の / na-Adj な] + わけがない'],
    coreLogic: [
      'Versi kasual/lisan yang sering terdengar di anime & obrolan: 〜わけない.',
      'Lebih emosional dan personal dibanding 〜はずがない (yang bertumpu pada perhitungan/bukti objektif).',
    ],
    nuances: [
      {
        title: 'Jangan tertukar dengan 〜わけにはいかない',
        body: 'わけがない = mustahil terjadi. わけにはいかない = secara aturan/tanggung jawab saya tidak bisa melakukannya.',
      },
    ],
    compareWith: [{ targetId: 'wake-da', kind: 'grammar', reason: 'Bentuk positif: kesimpulan logis' }],
    examples: [
      {
        id: 'wakena-ex-1',
        jp: '一度[いちど|N4] 見[み|N5]ただけで、全部[ぜんぶ|N4] 覚[おぼ|N4]えられる わけがない。',
        romaji: 'Ichido mita dake de, zenbu oboerareru wake ga nai.',
        idTranslation: 'Tidak mungkin bisa hafal semua hanya dari sekali lihat.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['n3', 'impossible', 'negation'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dijg', expectedKey: 'wake-ga-nai', status: 'slot-ready' },
      { slotId: 'skm-n3-grammar', expectedKey: 'wake-ga-nai', status: 'slot-ready' },
    ],
  },
  {
    id: 'hazu-da',
    pattern: '〜はずだ',
    patternRuby: '〜はずだ',
    romaji: 'hazu da',
    titleId: 'Ekspektasi Objektif ("Seharusnya")',
    level: 'N4',
    pareto: 'core',
    category: 'epistemic-quote',
    summary: 'Menyatakan dugaan kuat berdasarkan jadwal, kebiasaan, perhitungan, atau informasi yang sudah dipastikan.',
    signature: ['[V/A plain] + はずだ', '[N-の / na-Adj な] + はずだ'],
    coreLogic: [
      'Gunakan はずだ saat punya alasan eksternal konkret (bukan sekadar firasat).',
      'Bentuk lampau 〜はずだった menandai rencana/ekspektasi yang ternyata gagal terwujud.',
    ],
    illegalTraps: [
      { wrong: '私[わたし]は明日[あした]東京[とうきょう]へ行[い]くはずです。', right: '私[わたし]は明日[あした]東京[とうきょう]へ行[い]く予定[よてい]です。', why: 'はずだ tidak dipakai untuk niat pribadi diri sendiri di masa depan; pakai 予定だ / つもりだ.' },
    ],
    nuances: [
      {
        title: 'Tidak tepat untuk menebak tindakan sendiri di masa depan',
        body: 'Aneh mengatakan *明日行くはずだ untuk niat pribadi — cukup pakai つもりだ / 予定だ.',
      },
    ],
    compareWith: [{ targetId: 'epistemic-n3', kind: 'pitfall', reason: 'Diff わけだ vs はずだ vs べきだ' }],
    examples: [
      {
        id: 'hazu-ex-1',
        jp: 'メールは 朝[あさ|N5]に 送[おく|N4]ったので、もう 届[とど|N3]いているはずだ。',
        romaji: 'Meeru wa asa ni okutta node, mou todoite iru hazu da.',
        idTranslation: 'Emailnya sudah saya kirim pagi tadi, jadi seharusnya sudah sampai.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['expectation', 'should', 'n4', 'n3', 'core'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'hazu', status: 'slot-ready' },
      { slotId: 'skm-n3-grammar', expectedKey: 'hazu-da', status: 'slot-ready' },
    ],
  },
  {
    id: 'beki-da',
    pattern: '〜べきだ',
    patternRuby: '〜べきだ',
    romaji: 'beki da',
    titleId: 'Kewajiban Normatif / Moral ("Semestinya")',
    level: 'N3',
    pareto: 'high-yield',
    category: 'deontic-ability',
    registerScope: 'written',
    summary: 'Menyatakan tindakan yang secara etis, hukum, atau akal sehat semestinya dilakukan.',
    signature: ['[V-辞書形] + べきだ', 'Pengecualian: する → すべきだ (atau するべきだ)'],
    coreLogic: [
      'Untuk menyarankan tindakan santai sehari-hari, gunakan 〜たほうがいい. 〜べきだ lebih tepat untuk prinsip atau standar umum.',
      'Bentuk negatif: 〜べきではない ("semestinya tidak").',
    ],
    illegalTraps: [
      { wrong: '社長[しゃちょう]、この資料[しりょう]を読[よ]むべきです。', right: '社長[しゃちょう]、この資料[しりょう]をご覧[らん]いただけますか。', why: 'べきだ terdengar menggurui ke atasan; gunakan permintaan sopan atau 敬語.' },
    ],
    nuances: [
      {
        title: 'Nuansa lebih kuat dari 〜たほうがいい',
        body: 'べきだ terdengar seperti standar objektif atau aturan moral; 〜たほうがいい terdengar seperti saran praktis.',
      },
    ],
    compareWith: [{ targetId: 'epistemic-n3', kind: 'pitfall', reason: 'Bandingkan kewajiban moral vs ekspektasi logis' }],
    examples: [
      {
        id: 'beki-ex-1',
        jp: '重要[じゅうよう|N3]な データは、変更[へんこう|N3]する 前[まえ|N5]に バックアップを 取[と|N5]るべきだ。',
        romaji: 'Juuyou na deeta wa, henkou suru mae ni bakkuappu o toru beki da.',
        idTranslation: 'Data penting semestinya di-backup sebelum diubah.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['n3', 'obligation', 'should', 'normative'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dijg', expectedKey: 'beki-da', status: 'slot-ready' },
      { slotId: 'skm-n3-grammar', expectedKey: 'beki-da', status: 'slot-ready' },
    ],
  },
  {
    id: 'okage-sei',
    pattern: '〜おかげで / 〜せいで',
    patternRuby: '〜おかげで / 〜せいで',
    romaji: 'okage de / sei de',
    titleId: 'Penyebab Positif vs Negatif',
    level: 'N3',
    pareto: 'high-yield',
    category: 'logic-clauses',
    summary: '〜おかげで = "berkat" (hasil positif). 〜せいで = "gara-gara" (hasil negatif / menyalahkan).',
    signature: ['[V/A plain] / [N-の / na-Adj な] + おかげで・せいで'],
    coreLogic: [
      'Saat berakhir di akhir kalimat: 〜おかげだ ("itu berkat...") / 〜せいだ ("itu salahnya...").',
    ],
    nuances: [
      {
        title: 'Sarkasme dengan 〜おかげで',
        body: 'Kadang dipakai sarkastis untuk hasil buruk ("berkat kamu, semuanya berantakan").',
      },
    ],
    examples: [
      {
        id: 'okage-ex-1',
        jp: '早[はや|N5]く 起[お|N5]きた おかげで、朝[あさ|N5]の 時間[じかん|N5]に 余裕[よゆう|N3]が できた。',
        romaji: 'Hayaku okita okage de, asa no jikan ni yoyuu ga dekita.',
        idTranslation: 'Berkat bangun pagi, jadi punya waktu luang di pagi hari.',
        register: 'plain',
        source: 'original-docs',
      },
      {
        id: 'okage-ex-2',
        jp: '寝坊[ねぼう|N3]した せいで、1本目[ぽんめ|N5]の 電車[でんしゃ|N5]を 逃[のが|N3]した。',
        romaji: 'Nebou shita sei de, ipponme no densha o nogashita.',
        idTranslation: 'Gara-gara kesiangan, saya ketinggalan kereta pertama.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['n3', 'cause', 'thanks-to', 'fault'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dijg', expectedKey: 'okage-de-sei-de', status: 'slot-ready' },
      { slotId: 'skm-n3-grammar', expectedKey: 'cause-nuance', status: 'slot-ready' },
    ],
  },
  {
    id: 'uchi-ni',
    pattern: '〜うちに',
    patternRuby: '〜うちに',
    romaji: 'uchi ni',
    titleId: '"Selagi Masih..." (Jendela Waktu)',
    level: 'N3',
    pareto: 'high-yield',
    category: 'aspect-time',
    summary: 'Melakukan aksi sebelum kondisi saat ini berubah, atau terjadinya perubahan perlahan selama melakukan sesuatu.',
    signature: ['[V-辞書形 / ている / ない] + うちに', '[A-い / na-Adj な / N-の] + うちに'],
    coreLogic: [
      'Berbeda dengan 間(あいだ)に yang netral, うちに membawa urgensi: jendela kesempatan akan segera tertutup (selagi masih hangat, selagi masih muda, sebelum hujan).',
    ],
    nuances: [
      {
        title: 'Arti kedua: perubahan tak disadari',
        body: '本を読んでいるうちに、寝てしまった (di tengah membaca buku, tanpa sadar ketiduran).',
      },
    ],
    examples: [
      {
        id: 'uchi-ex-1',
        jp: '忘[わす|N4]れない うちに、ルールを 整理[せいり|N3]しておこう。',
        romaji: 'Wasurenai uchi ni, ruuru o seiri shite okou.',
        idTranslation: 'Selagi belum lupa, yuk rapikan aturannya dulu.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['n3', 'while', 'before-change', 'time'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dijg', expectedKey: 'uchi-ni', status: 'slot-ready' },
      { slotId: 'skm-n3-grammar', expectedKey: 'uchi-ni', status: 'slot-ready' },
    ],
  },
  {
    id: 'ni-tsurete',
    pattern: '〜につれて / 〜にしたがって',
    patternRuby: '〜につれて / にしたがって',
    romaji: 'ni tsurete / ni shitagatte',
    titleId: 'Perubahan Proporsional ("Seiring Dengan...")',
    level: 'N3',
    pareto: 'high-yield',
    category: 'aspect-time',
    summary: 'Menunjukkan perubahan B yang berjalan seiring dengan perubahan A.',
    signature: ['[V-変化 辞書形 / Noun] + につれて・にしたがって'],
    coreLogic: [
      'Klausa kiri dan kanan wajib sama-sama berisi perubahan (semakin tua, semakin naik, semakin terbiasa).',
      'にしたがって terdengar sedikit lebih formal dan tertulis dibanding につれて.',
    ],
    nuances: [
      {
        title: 'Tidak untuk perubahan satu kali mendadak',
        body: 'Cocok untuk tren bertahap: 時間がたつにつれて (seiring berjalannya waktu), 気温が上がるにつれて.',
      },
    ],
    examples: [
      {
        id: 'tsure-ex-1',
        jp: '日本語[にほんご|N5]を 読[よ|N5]む 量[りょう|N3]が 増[ふ|N4]えるにつれて、ふりがななしでも 楽[らく|N3]になる。',
        romaji: 'Nihongo o yomu ryou ga fueru ni tsurete, furigana nashi de mo raku ni naru.',
        idTranslation: 'Seiring bertambahnya porsi baca bahasa Jepang, membaca tanpa furigana pun jadi ringan.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['n3', 'change', 'proportional', 'written'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dijg', expectedKey: 'ni-tsurete', status: 'slot-ready' },
      { slotId: 'skm-n3-grammar', expectedKey: 'ni-tsurete', status: 'slot-ready' },
    ],
  },

  // ===== VOICE =====
  {
    id: 'passive-voice',
    pattern: 'Pasif (〜れる / 〜られる)',
    patternRuby: '〜れる / 〜られる',
    romaji: 'reru / rareru',
    titleId: 'Kalimat Pasif & "Suffering Passive"',
    level: 'N4',
    pareto: 'core',
    category: 'voice-keigo',
    summary: 'Menggeser fokus kalimat ke pihak yang menerima dampak aksi — termasuk aksi yang merugikan secara tidak langsung.',
    signature: [
      'Ichidan: buang る + られる (食べる → 食べられる)',
      'Godan: geser -u ke -a + れる (書く → 書かれる)',
      'Irregular: する → される · 来る → 来[こ|N4]られる',
    ],
    coreLogic: [
      'Pelaku asli aksi ditandai dengan に (atau から / によって untuk karya/ciptaan resmi).',
      'Jepang punya "adversative passive" (受身): 雨に降られた = saya terkena/kerepotan karena hujan turun.',
    ],
    nuances: [
      {
        title: '〜によって untuk penemu / penulis / arsitek',
        body: 'この本は有名な作家によって書かれた (buku ini ditulis oleh penulis terkenal).',
      },
    ],
    examples: [
      {
        id: 'pas-ex-1',
        jp: '上司[じょうし|N3]に レポートの 構成[こうせい|N3]を 褒[ほ|N3]められた。',
        romaji: 'Joushi ni repooto no kousei o homerareta.',
        idTranslation: 'Struktur laporan saya dipuji oleh atasan.',
        register: 'plain',
        source: 'original-docs',
      },
    ],
    tags: ['voice', 'passive', 'n4', 'n3', 'core'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'rareru-passive', status: 'slot-ready' },
    ],
  },
  {
    id: 'causative-voice',
    pattern: 'Kausatif (〜せる / 〜させる)',
    patternRuby: '〜せる / 〜させる',
    romaji: 'seru / saseru',
    titleId: 'Menyuruh vs Mengizinkan',
    level: 'N4',
    pareto: 'high-yield',
    category: 'voice-keigo',
    summary: 'Membuat atau membiarkan seseorang melakukan aksi — termasuk ekspresi izin super sopan 〜させてください.',
    signature: [
      'Ichidan: buang る + させる (食べる → 食べさせる)',
      'Godan: geser -u ke -a + せる (書く → 書かせる)',
      'Irregular: する → させる · 来る → 来[こ|N4]させる',
    ],
    coreLogic: [
      'Maknanya ganda: "memaksa/menyuruh" atau "mengizinkan/membiarkan" — konteks menentukan.',
      'Untuk izin sopan: V-causative て + ください (確認させてください = izinkan saya mengecek).',
    ],
    nuances: [
      {
        title: 'Kausatif-Pasif (〜させられる): "terpaksa"',
        body: 'Sering dipakai saat dipaksa atasan/sistem: 毎日残業させられる (dipaksa lembur tiap hari).',
      },
    ],
    examples: [
      {
        id: 'cau-ex-1',
        jp: '少[すこ|N5]し 考[かんが|N4]えさせてください。',
        romaji: 'Sukoshi kangaesasete kudasai.',
        idTranslation: 'Izinkan saya berpikir sebentar.',
        register: 'polite',
        source: 'original-docs',
      },
    ],
    tags: ['voice', 'causative', 'permission', 'n4', 'n3'],
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'saseru', status: 'slot-ready' },
      { slotId: 'skm-n3-grammar', expectedKey: 'causative-passive', status: 'slot-ready' },
    ],
  },
];

const LEVEL_ORDER: Record<GrammarEntry['level'], number> = { N5: 0, N4: 1, N3: 2 };
const CATEGORY_ORDER: Record<GrammarCategory, number> = {
  particles: 0,
  'aspect-time': 1,
  'deontic-ability': 2,
  'logic-clauses': 3,
  'epistemic-quote': 4,
  'voice-keigo': 5,
};

export const GRAMMAR_ENTRIES: GrammarEntry[] = [
  ...GRAMMAR_FOUNDATION_MNN,
  ...CORE_GRAMMAR_BASE,
  ...GRAMMAR_EXTRA_ENTRIES,
  ...GRAMMAR_MNN_ENTRIES,
  ...GRAMMAR_SKM_N3_ENTRIES,
  ...GRAMMAR_V3_ENTRIES,
]
  .map((entry) => {
    const extra = GRAMMAR_ENRICHMENT[entry.id];
    const moreExamples = GRAMMAR_EXTRA_EXAMPLES[entry.id];
    const extraChecks = GRAMMAR_QUICK_CHECKS[entry.id];
    return {
      ...entry,
      studyOrder: entry.studyOrder ?? GRAMMAR_STUDY_ORDER[entry.id],
      quickChecks: entry.quickChecks ?? extraChecks,
      examples: moreExamples ? [...entry.examples, ...moreExamples] : entry.examples,
      registerScope: entry.registerScope ?? extra?.registerScope,
      formationTable: entry.formationTable ?? extra?.formationTable,
      illegalTraps: entry.illegalTraps ?? extra?.illegalTraps,
      miniDiff: entry.miniDiff ?? extra?.miniDiff,
    };
  })
  .sort((a, b) => {
    const catDiff = CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category];
    if (catDiff !== 0) return catDiff;
    const lvlDiff = LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level];
    if (lvlDiff !== 0) return lvlDiff;
    return (a.studyOrder ?? 999) - (b.studyOrder ?? 999);
  });
