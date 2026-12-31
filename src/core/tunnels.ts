import type { ActiveRoute, JLPTLevel } from '../content/schema';

export type LearningStageId =
  | 'stage-1-n5'
  | 'stage-2-n4'
  | 'stage-3-work'
  | 'stage-4-n3';

export interface LearningStageMeta {
  id: LearningStageId;
  shortLabel: string;
  badge: string;
  title: string;
  target: string;
}

export const LEARNING_STAGES: LearningStageMeta[] = [
  {
    id: 'stage-1-n5',
    shortLabel: 'Tahap 1 · Nol → N5',
    badge: 'N5',
    title: 'Tahap 1 · Fondasi & Mesin Kalimat (Nol → N5)',
    target: 'Baca kalimat dasar, angka 万, & partikel inti tanpa ketergantungan Romaji (setara MNN 1).',
  },
  {
    id: 'stage-2-n4',
    shortLabel: 'Tahap 2 · Lulus JFT/N4',
    badge: 'N4',
    title: 'Tahap 2 · Lulus Tes Bahasa Kerja (JFT-Basic A2 & JLPT N4)',
    target: 'Kuasai 100% cakupan tata bahasa MNN 1–2 & Irodori A2 untuk lolos ujian CBT Prometric / JLPT.',
  },
  {
    id: 'stage-3-work',
    shortLabel: 'Tahap 3 · Kerja & Mensetsu',
    badge: 'SSW',
    title: 'Tahap 3 · Siap Kerja, K3 & Wawancara User (Pengganti LPK)',
    target: 'Hou-Ren-Sou, rambu K3 lapangan, dokumen hidup di Jepang, & lolos Mensetsu user Jepang.',
  },
  {
    id: 'stage-4-n3',
    shortLabel: 'Tahap 4 · Akselerasi N3',
    badge: 'N3',
    title: 'Tahap 4 · Akselerasi Wacana & Bisnis (JLPT N3)',
    target: 'Modalitas, konektor esai, Keigo bisnis, & 100% silabus Shin Kanzen Master N3.',
  },
];

export interface TunnelStep {
  label: string;
  route: ActiveRoute;
}

export interface MicroTunnel {
  id: string;
  stage: LearningStageId;
  title: string;
  level: JLPTLevel | 'N5–N4' | 'N4–N3';
  goal: string;
  steps: TunnelStep[];
}

/**
 * 16 bite-sized units (4–6 steps each) structured across 4 Stage Gates.
 * Every major grammar group, comparison matrix, workplace playbook, and real-world reading
 * sits in a clear prerequisite order without overwhelming the viewport.
 */
export const MICRO_TUNNELS: MicroTunnel[] = [
  // ==================== STAGE 1: ZERO TO N5 ====================
  {
    id: 'u01-foundation',
    stage: 'stage-1-n5',
    title: '01 · Aksara, Mesin Kalimat & Angka 万',
    level: 'N5',
    goal: 'Kana, urutan kata Jepang, kalimat です/じゃない, dan jebakan angka/counter.',
    steps: [
      { label: 'Hiragana & Katakana', route: { section: 'kana' } },
      { label: 'Struktur Dasar Kalimat', route: { section: 'guides', id: 'mental-model' } },
      { label: 'です・じゃありません・ですか', route: { section: 'grammar', id: 'copula-desu-da' } },
      { label: 'Tabel Inti (こそあど · Angka 万)', route: { section: 'guides', id: 'core-tables' } },
      { label: 'Konjugasi Verba & Adjektiva', route: { section: 'guides', id: 'conjugation-engine' } },
    ],
  },
  {
    id: 'u02-core-particles',
    stage: 'stage-1-n5',
    title: '02 · Koordinat Partikel Inti',
    level: 'N5',
    goal: 'Kuasai は/が/を/に/で/の beserta matriks pembeda は vs が dan に vs で.',
    steps: [
      { label: 'は (Topik) & の (Modifikasi)', route: { section: 'grammar', id: 'wa-particle' } },
      { label: 'が (Subjek & Fokus)', route: { section: 'grammar', id: 'ga-particle' } },
      { label: 'Diff: は vs が', route: { section: 'pitfalls', id: 'wa-vs-ga' } },
      { label: 'を (Objek & Lintasan)', route: { section: 'grammar', id: 'o-particle' } },
      { label: 'に vs で (Titik vs Arena)', route: { section: 'pitfalls', id: 'ni-vs-de' } },
      { label: 'Bacaan N5: Rutinitas Pagi', route: { section: 'reading', id: 'n5-morning-routine' } },
    ],
  },
  {
    id: 'u03-existence-adj',
    stage: 'stage-1-n5',
    title: '03 · Keberadaan, Sifat & Tujuan Gerak',
    level: 'N5',
    goal: 'Pisahkan ある vs いる, rangkai adjektiva (くて/で), durasi かかる, dan 〜に行く.',
    steps: [
      { label: 'ある vs いる (Keberadaan)', route: { section: 'grammar', id: 'existence-aru-iru' } },
      { label: 'Adjektiva & Pola XはYが〜', route: { section: 'grammar', id: 'adjectives-chaining' } },
      { label: 'Counter & Durasi 〜かかる', route: { section: 'grammar', id: 'counters-kakaru' } },
      { label: 'へ & Tujuan 〜に行く', route: { section: 'grammar', id: 'purpose-ni-iku' } },
      { label: '〜より / のほうが / 一番', route: { section: 'grammar', id: 'comparison-superlative' } },
      { label: '〜たい / 欲しい (Keinginan)', route: { section: 'grammar', id: 'tai-tagaru' } },
    ],
  },
  {
    id: 'u04-te-ta-basics',
    stage: 'stage-1-n5',
    title: '04 · Interaksi 〜て/〜た & Dokumen N5',
    level: 'N5',
    goal: 'Permintaan sopan, aspek 〜ている, izin/larangan, urutan waktu, dan poster sampah.',
    steps: [
      { label: '〜てください・ないでください', route: { section: 'grammar', id: 'request-invite' } },
      { label: '〜ている (Sedang vs Keadaan)', route: { section: 'grammar', id: 'te-iru' } },
      { label: '〜てもいい / てはいけない', route: { section: 'grammar', id: 'permission-prohibition' } },
      { label: '〜てから・たり〜たり・とき', route: { section: 'grammar', id: 'sequence-tari' } },
      { label: '〜たことがある & 〜くなる', route: { section: 'grammar', id: 'ta-koto-ga-aru' } },
      { label: 'Dokumen N5: Aturan Sampah Kota', route: { section: 'reading', id: 'doc-garbage-rules' } },
    ],
  },

  // ==================== STAGE 2: JFT-BASIC A2 & JLPT N4 ====================
  {
    id: 'u05-deontic-plans',
    stage: 'stage-2-n4',
    title: '05 · Kewajiban, Potensi & Rencana',
    level: 'N4',
    goal: 'Tuntaskan jebakan wajib vs tidak perlu, bentuk potensial, しか〜ない, dan rencana.',
    steps: [
      { label: '〜なければならない / なくてもいい', route: { section: 'grammar', id: 'obligation-noneed' } },
      { label: 'Diff: Dilarang vs Tidak Perlu', route: { section: 'pitfalls', id: 'deontic-traps' } },
      { label: 'Potensial & 見える/聞こえる', route: { section: 'grammar', id: 'potential-koto' } },
      { label: '〜しか〜ない vs 〜だけ', route: { section: 'grammar', id: 'shika-dake' } },
      { label: '〜つもりだ / 予定だ / ことにする', route: { section: 'grammar', id: 'plan-intention' } },
      { label: 'Bacaan: Tata Tertib Fasilitas', route: { section: 'reading', id: 'n5-library-notice' } },
    ],
  },
  {
    id: 'u06-aspect-preparation',
    stage: 'stage-2-n4',
    title: '06 · Persiapan, Hasil & 自動詞/他動詞',
    level: 'N4',
    goal: 'Kuasai 〜てある/ておく, 〜てしまう, helper verba (すぎる/やすい), dan pasangan transitif.',
    steps: [
      { label: '〜ながら・前に・後で', route: { section: 'grammar', id: 'nagara-time' } },
      { label: '〜てある / 〜ておく (Persiapan)', route: { section: 'grammar', id: 'te-aru-oku' } },
      { label: 'Diff: 自動詞 vs 他動詞', route: { section: 'pitfalls', id: 'transitive-intransitive' } },
      { label: '〜てしまう & 〜てくる/ていく', route: { section: 'grammar', id: 'te-shimau' } },
      { label: '〜てみる・すぎる・やすい', route: { section: 'grammar', id: 'verb-suffix-pack' } },
      { label: 'Bacaan N4: Pindah ke Kota Baru', route: { section: 'reading', id: 'n4-moving-experience' } },
    ],
  },
  {
    id: 'u07-reasons-conditionals',
    stage: 'stage-2-n4',
    title: '07 · Alasan, Konteks 〜んです & 4 Kondisional',
    level: 'N4',
    goal: 'Bedakan 〜て sebab vs から/ので, penjelasan 〜んです, dan matriks たら/ば/なら/と.',
    steps: [
      { label: '〜て / 〜なくて (Sebab Emosi)', route: { section: 'grammar', id: 'te-cause-sequence' } },
      { label: '〜から vs 〜ので & 〜し', route: { section: 'grammar', id: 'kara-vs-node' } },
      { label: '〜のだ / 〜んだ ("Soalnya...")', route: { section: 'grammar', id: 'noda-nda' } },
      { label: '〜のに ("Padahal") vs 〜ても', route: { section: 'grammar', id: 'noni-temo' } },
      { label: 'Diff: たら / ば / なら / と', route: { section: 'pitfalls', id: 'conditionals-matrix' } },
      { label: '〜場合は (Kondisi SOP)', route: { section: 'grammar', id: 'baai-wa' } },
    ],
  },
  {
    id: 'u08-signs-tools-sensory',
    stage: 'stage-2-n4',
    title: '08 · Rambu, Fungsi Alat & Deteksi Indra',
    level: 'N4',
    goal: 'Pola lapangan paling sering diujikan: 〜と書いてある, 〜のに使う, 音がする, dan dugaan.',
    steps: [
      { label: '〜と思う・かどうか (Kutipan)', route: { section: 'grammar', id: 'quote-to-omou' } },
      { label: '〜と書いてある・という意味です', route: { section: 'grammar', id: 'signs-meaning-quote' } },
      { label: '〜のに (Fungsi Alat & Biaya)', route: { section: 'grammar', id: 'noni-purpose' } },
      { label: '音・におい・気がする (Indra)', route: { section: 'grammar', id: 'sensory-ga-suru' } },
      { label: '〜かもしれない・たほうがいい', route: { section: 'grammar', id: 'kamoshirenai-deshou' } },
      { label: 'Dokumen N4: Kemasan Obat Apotek', route: { section: 'reading', id: 'doc-medicine-clinic' } },
    ],
  },
  {
    id: 'u09-voice-favors',
    stage: 'stage-2-n4',
    title: '09 · Arah Bantuan, Pasif & Kausatif Izin',
    level: 'N4',
    goal: 'Tuntaskan vektor あげる/くれる/もらう, いただく/くださる, pasif, dan 〜させていただけますか.',
    steps: [
      { label: '〜てあげる・くれる・もらう', route: { section: 'grammar', id: 'giving-receiving' } },
      { label: '〜てほしい & いただく・くださる', route: { section: 'grammar', id: 'giving-honorifics' } },
      { label: 'Pasif (〜れる / 〜られる)', route: { section: 'grammar', id: 'passive-voice' } },
      { label: 'Kausatif & 〜させていただけますか', route: { section: 'grammar', id: 'causative-voice' } },
      { label: 'Bacaan N4: Email Izin Kerja', route: { section: 'reading', id: 'n4-late-email' } },
    ],
  },

  // ==================== STAGE 3: WORKPLACE, K3 & MENSETSU ====================
  {
    id: 'u10-workplace-hourensou',
    stage: 'stage-3-work',
    title: '10 · Komunikasi Tempat Kerja & 報連相',
    level: 'N4–N3',
    goal: 'Salam kerja bebas jebakan, melapor masalah mesin, konfirmasi ulang, dan telepon izin sakit.',
    steps: [
      { label: 'Panduan: Komunikasi & 報連相', route: { section: 'guides', id: 'shokuba-hourensou' } },
      { label: 'Dialog Kerja: Lapor Mesin Rusak', route: { section: 'reading', id: 'kaiwa-hourensou-machine' } },
      { label: 'Dialog Kerja: Telepon Izin Demam', route: { section: 'reading', id: 'kaiwa-sick-call' } },
      { label: 'Bahasa Lisan & Kontraksi Kerja', route: { section: 'spoken' } },
    ],
  },
  {
    id: 'u11-k3-living-docs',
    stage: 'stage-3-work',
    title: '11 · Rambu K3, Slip Gaji & Balai Kota',
    level: 'N4',
    goal: 'Baca rambu bahaya 1 detik, slip gaji (手取り), dan prosedur 14 hari Zairyuu Card.',
    steps: [
      { label: 'Panduan: Rambu K3, 5S & Dokumen', route: { section: 'guides', id: 'safety-k3-5s' } },
      { label: 'Dokumen: Papan K3 & SOP Pabrik', route: { section: 'reading', id: 'doc-k3-factory-notice' } },
      { label: 'Dokumen: Slip Gaji & Shift', route: { section: 'reading', id: 'doc-payslip-shift' } },
      { label: 'Dokumen: Surat Kuyakusho', route: { section: 'reading', id: 'doc-city-hall-card' } },
      { label: 'Kosakata: Kerja & Hidup di Jepang', route: { section: 'vocab' } },
    ],
  },
  {
    id: 'u12-mensetsu-mastery',
    stage: 'stage-3-work',
    title: '12 · Playbook Mensetsu User Jepang',
    level: 'N4–N3',
    goal: 'Kuasai Jikoshoukai kerja, 10 Q&A wajib pewawancara Jepang, dan Keigo wawancara.',
    steps: [
      { label: 'Playbook Mensetsu User Jepang', route: { section: 'guides', id: 'mensetsu-playbook' } },
      { label: '敬語 (尊敬語・謙譲語 Inti)', route: { section: 'grammar', id: 'keigo-core' } },
      { label: 'Simulasi Dialog Mensetsu SSW', route: { section: 'reading', id: 'kaiwa-mensetsu-sim' } },
    ],
  },

  // ==================== STAGE 4: N3 ACCELERATION ====================
  {
    id: 'u13-n3-particles-contrast',
    stage: 'stage-4-n3',
    title: '13 · Partikel Majemuk & Kontras Wacana N3',
    level: 'N3',
    goal: 'Buka kalimat esai & memo N3: について/にとって/によって, 反面/一方で, dan 〜という N.',
    steps: [
      { label: '〜について・にとって・として・によって', route: { section: 'grammar', id: 'role-markers-n3' } },
      { label: '〜という N / 〜といった N', route: { section: 'grammar', id: 'noun-modifiers-n3' } },
      { label: '〜に対して・一方で・反面', route: { section: 'grammar', id: 'contrast-connectors-n3' } },
      { label: '〜かわりに & 〜というより', route: { section: 'grammar', id: 'kawari-ni' } },
      { label: '〜おかげで / せいで & 〜のだから', route: { section: 'grammar', id: 'okage-sei' } },
    ],
  },
  {
    id: 'u14-n3-epistemic',
    stage: 'stage-4-n3',
    title: '14 · Sumber Kabar & Modalitas わけ・はず・べき',
    level: 'N3',
    goal: 'Bedakan tajam そうだ/ようだ/らしい serta keluarga lengkap わけだ, はずだ, dan べきだ.',
    steps: [
      { label: '〜そうだ・ようだ・らしい・みたいだ', route: { section: 'grammar', id: 'souda-youda-rashii' } },
      { label: 'Diff: そうだ / ようだ / らしい', route: { section: 'pitfalls', id: 'hearsay-appearance' } },
      { label: '〜ということだ・〜って (Lisan)', route: { section: 'grammar', id: 'to-iu-koto-da' } },
      { label: '〜わけだ・わけがない・わけにはいかない', route: { section: 'grammar', id: 'wake-da' } },
      { label: 'Diff: わけだ vs はずだ vs べきだ', route: { section: 'pitfalls', id: 'epistemic-n3' } },
      { label: '〜とは限らない & 〜ないことはない', route: { section: 'grammar', id: 'to-wa-kagiranai' } },
    ],
  },
  {
    id: 'u15-n3-time-scale',
    stage: 'stage-4-n3',
    title: '15 · Perubahan, Syarat Ketat & Adverbia 呼応',
    level: 'N3',
    goal: 'Kuasai ようにする/なる, うちに/たびに/につれて, ば〜ほど, さえ〜ば, dan adverbia pasangan.',
    steps: [
      { label: '〜ようにする/なる & 〜(よ)うとする', route: { section: 'grammar', id: 'you-ni-suru-naru' } },
      { label: '〜ために vs 〜ように (Tujuan)', route: { section: 'grammar', id: 'tame-ni-you-ni' } },
      { label: '〜たところ/ばかり・うちに・たびに', route: { section: 'grammar', id: 'tokoro-bakari' } },
      { label: '〜につれて & 〜ば〜ほど', route: { section: 'grammar', id: 'ni-tsurete' } },
      { label: '〜さえ〜ば & 〜てからでないと', route: { section: 'grammar', id: 'sae-ba' } },
      { label: '呼応の副詞 (Adverbia Pasangan)', route: { section: 'grammar', id: 'paired-adverbs-n3' } },
    ],
  },
  {
    id: 'u16-n3-dokkai-finish',
    stage: 'stage-4-n3',
    title: '16 · Sufiks Produktif, Aturan 〜こと & Dokkai N3',
    level: 'N3',
    goal: 'Sufiks N3 (がち/っぱなし/だらけ), aturan tertulis 〜こと, dan bedah 3 teks Dokkai N3.',
    steps: [
      { label: 'Sufiks N3 & 複合動詞 (Verba Majemuk)', route: { section: 'grammar', id: 'n3-suffixes-compounds' } },
      { label: '〜こと (Aturan) & 〜に限る', route: { section: 'grammar', id: 'koto-rule' } },
      { label: 'Strategi Membaca Kalimat Panjang N3', route: { section: 'guides', id: 'reading-strategy' } },
      { label: 'Bacaan N3: Memo Kebijakan Kantor', route: { section: 'reading', id: 'n3-office-policy' } },
      { label: 'Bacaan N3: Esai Opini Dokkai', route: { section: 'reading', id: 'n3-learning-efficiency' } },
    ],
  },
];

export function sameRoute(a: ActiveRoute, b: ActiveRoute): boolean {
  if (a.section !== b.section) return false;
  if (a.section === 'guides' && b.section === 'guides') return a.id === b.id;
  if (a.section === 'grammar' && b.section === 'grammar') return a.id === b.id;
  if (a.section === 'pitfalls' && b.section === 'pitfalls') return a.id === b.id;
  if (a.section === 'reading' && b.section === 'reading') return a.id === b.id;
  if (a.section === 'kanji' && b.section === 'kanji') return a.char === b.char;
  if (a.section === 'vocab' && b.section === 'vocab') return a.clusterId === b.clusterId;
  return true;
}
