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
    target: 'Kuasai Kana, angka 万, 24 pola dasar MNN 1, dan bacaan N5 murni tanpa ketergantungan Romaji.',
  },
  {
    id: 'stage-2-n4',
    shortLabel: 'Tahap 2 · Lulus JFT/N4',
    badge: 'N4',
    title: 'Tahap 2 · Lulus Tes Bahasa Kerja (JFT-Basic A2 & JLPT N4)',
    target: 'Tuntaskan 100% tata bahasa MNN 2 & Irodori A2 (35 pola), matriks pembeda, & dokumen CBT.',
  },
  {
    id: 'stage-3-work',
    shortLabel: 'Tahap 3 · Kerja & Mensetsu',
    badge: 'SSW',
    title: 'Tahap 3 · Siap Kerja, K3 & Wawancara User (Pengganti LPK)',
    target: 'Hou-Ren-Sou, rambu K3, 5S, slip gaji, dokumen SSW, Bahasa Lisan, & lolos Mensetsu user Jepang.',
  },
  {
    id: 'stage-4-n3',
    shortLabel: 'Tahap 4 · Akselerasi N3',
    badge: 'N3',
    title: 'Tahap 4 · Akselerasi Wacana & Bisnis (JLPT N3)',
    target: 'Tuntaskan 100% silabus SKM N3 + pola inti JLPT N3 (47 pola), 765 Kanji, Chuubun/Choubun & Jouhou Kensaku.',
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
 * 24 bite-sized units (5–8 steps each) across 4 Stage Gates covering 100% of
 * all 106 grammar entries, 8 guides, 13 pitfalls, 25 readings, Kana, Spoken, Kanji, and Vocab
 * with ZERO orphaned content and strict prerequisite order.
 */
export const MICRO_TUNNELS: MicroTunnel[] = [
  // ==================== STAGE 1: ZERO TO N5 (Units 01–06) ====================
  {
    id: 'u01-foundation',
    stage: 'stage-1-n5',
    title: '01 · Aksara, Mesin Kalimat & Kala Verba',
    level: 'N5',
    goal: 'Kana + serapan asing, peta 4 tahap, urutan kata Jepang, です/じゃない, dan 4 kala 〜ます.',
    steps: [
      { label: 'Hiragana & Katakana (+ Serapan)', route: { section: 'kana' } },
      { label: 'Peta 4 Tahap & Strategi Ujian', route: { section: 'guides', id: 'pareto-roadmap' } },
      { label: 'Struktur Dasar Kalimat', route: { section: 'guides', id: 'mental-model' } },
      { label: 'です・じゃありません・ですか', route: { section: 'grammar', id: 'copula-desu-da' } },
      { label: '〜ます・ません・ました (Kala Verba)', route: { section: 'grammar', id: 'verb-masu-tense' } },
      { label: 'Tabel Inti (こそあど · Angka 万)', route: { section: 'guides', id: 'core-tables' } },
      { label: 'Konjugasi Verba & Adjektiva', route: { section: 'guides', id: 'conjugation-engine' } },
    ],
  },
  {
    id: 'u02-core-particles',
    stage: 'stage-1-n5',
    title: '02 · Partikel Topik, Subjek & Objek',
    level: 'N5',
    goal: 'Kuasai は, の, が, matriks は vs が, dan を sebagai fondasi struktur kalimat.',
    steps: [
      { label: 'は (Topik & Kontras)', route: { section: 'grammar', id: 'wa-particle' } },
      { label: 'の (Kepemilikan & Modifikasi)', route: { section: 'grammar', id: 'no-particle' } },
      { label: 'が (Subjek & Fokus)', route: { section: 'grammar', id: 'ga-particle' } },
      { label: 'Diff: は vs が', route: { section: 'pitfalls', id: 'wa-vs-ga' } },
      { label: 'を (Objek & Lintasan)', route: { section: 'grammar', id: 'o-particle' } },
    ],
  },
  {
    id: 'u03-space-time-particles',
    stage: 'stage-1-n5',
    title: '03 · Partikel Ruang, Waktu & Bacaan N5 Murni',
    level: 'N5',
    goal: 'Pisahkan に vs で, lengkapi も・と・や・から〜まで, lalu baca teks rutinitas pagi N5.',
    steps: [
      { label: 'に (Waktu, Tujuan & Lokasi Diam)', route: { section: 'grammar', id: 'ni-particle' } },
      { label: 'で (Arena Aksi & Alat)', route: { section: 'grammar', id: 'de-particle' } },
      { label: 'Diff: に vs で', route: { section: 'pitfalls', id: 'ni-vs-de' } },
      { label: 'も・と・や・から〜まで', route: { section: 'grammar', id: 'basic-particles-pack' } },
      { label: 'Bacaan N5: Rutinitas Pagi', route: { section: 'reading', id: 'n5-morning-routine' } },
      { label: 'Dialog N5: Konbini & Stasiun', route: { section: 'reading', id: 'kaiwa-n5-shopping-station' } },
    ],
  },
  {
    id: 'u04-existence-adj-giving',
    stage: 'stage-1-n5',
    title: '04 · Keberadaan, Sifat, Counter & Memberi Benda',
    level: 'N5',
    goal: 'Bedakan ある vs いる, rangkai adjektiva, durasi かかる, tujuan 〜に行く, dan あげる・もらう・くれる.',
    steps: [
      { label: 'ある vs いる (Keberadaan)', route: { section: 'grammar', id: 'existence-aru-iru' } },
      { label: 'Adjektiva & Pola XはYが〜', route: { section: 'grammar', id: 'adjectives-chaining' } },
      { label: 'Counter & Durasi 〜かかる', route: { section: 'grammar', id: 'counters-kakaru' } },
      { label: 'へ & Tujuan 〜に行く', route: { section: 'grammar', id: 'purpose-ni-iku' } },
      { label: 'あげる・もらう・くれる (Benda)', route: { section: 'grammar', id: 'noun-giving-receiving' } },
      { label: '〜より / のほうが / 一番', route: { section: 'grammar', id: 'comparison-superlative' } },
    ],
  },
  {
    id: 'u05-te-form-interaction',
    stage: 'stage-1-n5',
    title: '05 · Keinginan, Permintaan, 〜ている & Izin',
    level: 'N5',
    goal: 'Ungkapkan keinginan 〜たい, permintaan 〜てください, aspek 〜ている, dan izin/larangan.',
    steps: [
      { label: '〜たい / 欲しい (Keinginan)', route: { section: 'grammar', id: 'tai-tagaru' } },
      { label: '〜てください・ないで・ませんか', route: { section: 'grammar', id: 'request-invite' } },
      { label: '〜ている (Sedang vs Keadaan)', route: { section: 'grammar', id: 'te-iru' } },
      { label: '〜てもいい / てはいけない', route: { section: 'grammar', id: 'permission-prohibition' } },
      { label: 'Dialog N5: Perkenalan Asrama', route: { section: 'reading', id: 'kaiwa-n5-dorm-intro' } },
      { label: 'Dokumen N5: Aturan Sampah Kota', route: { section: 'reading', id: 'doc-garbage-rules' } },
    ],
  },
  {
    id: 'u06-plain-form-n5-finish',
    stage: 'stage-1-n5',
    title: '06 · Urutan Aksi, 普通形, Pengalaman & Perubahan',
    level: 'N5',
    goal: 'Tutup fondasi N5: 〜てから・たり, gaya biasa & 〜けど, pengalaman 〜たことがある, 〜くなる, dan 〜とき.',
    steps: [
      { label: '〜てから・たり〜たり・ないで', route: { section: 'grammar', id: 'sequence-tari' } },
      { label: '普通形 & 〜が / 〜けど', route: { section: 'grammar', id: 'plain-form-kedo' } },
      { label: '〜たことがある (Pengalaman)', route: { section: 'grammar', id: 'ta-koto-ga-aru' } },
      { label: '〜くなる / にする (Perubahan)', route: { section: 'grammar', id: 'naru-suru-change' } },
      { label: '〜とき (Klausa Waktu)', route: { section: 'grammar', id: 'toki-clause' } },
      { label: 'Bacaan N5: Rencana Akhir Pekan', route: { section: 'reading', id: 'n5-weekend-plan' } },
    ],
  },

  // ==================== STAGE 2: JFT-BASIC A2 & JLPT N4 (Units 07–14) ====================
  {
    id: 'u07-relative-deontic',
    stage: 'stage-2-n4',
    title: '07 · Klausa Relatif, Kewajiban & Kemampuan',
    level: 'N4',
    goal: 'Kuasai lompatan sintaksis 名詞修飾, pisahkan dilarang vs tidak perlu, potensial, dan しか〜ない.',
    steps: [
      { label: '名詞修飾 (Klausa Relatif MNN 22)', route: { section: 'grammar', id: 'relative-clauses-n4' } },
      { label: '〜なければならない / なくてもいい', route: { section: 'grammar', id: 'obligation-noneed' } },
      { label: 'Diff: Dilarang vs Tidak Perlu', route: { section: 'pitfalls', id: 'deontic-traps' } },
      { label: 'Potensial & 見える/聞こえる', route: { section: 'grammar', id: 'potential-koto' } },
      { label: '〜しか〜ない vs 〜だけ', route: { section: 'grammar', id: 'shika-dake' } },
      { label: 'Bacaan: Tata Tertib Perpustakaan', route: { section: 'reading', id: 'n5-library-notice' } },
    ],
  },
  {
    id: 'u08-reasons-context',
    stage: 'stage-2-n4',
    title: '08 · Waktu Paralel, Alasan & Konteks 〜んです',
    level: 'N4',
    goal: 'Kuasai 〜ながら/前に/後で, tumpukan alasan 〜し, 〜て sebab emosi, から vs ので, dan 〜んです.',
    steps: [
      { label: '〜ながら・前に・後で', route: { section: 'grammar', id: 'nagara-time' } },
      { label: '〜し (Alasan Bertumpuk)', route: { section: 'grammar', id: 'shi-reasons' } },
      { label: '〜て / 〜なくて (Sebab Emosi)', route: { section: 'grammar', id: 'te-cause-sequence' } },
      { label: '〜から vs 〜ので', route: { section: 'grammar', id: 'kara-vs-node' } },
      { label: '〜のだ / 〜んだ ("Soalnya...")', route: { section: 'grammar', id: 'noda-nda' } },
      { label: 'Bacaan N4: Kerja Jarak Jauh', route: { section: 'reading', id: 'n4-remote-work' } },
    ],
  },
  {
    id: 'u09-quotes-aspect',
    stage: 'stage-2-n4',
    title: '09 · Kutipan, Rambu & Aspek 〜てある・ておく',
    level: 'N4',
    goal: 'Pahami 〜と思う/かどうか, arti rambu 〜と書いてある, persiapan 〜ておく, dan pasangan 自動詞/他動詞.',
    steps: [
      { label: '〜と思う・かどうか (Kutipan)', route: { section: 'grammar', id: 'quote-to-omou' } },
      { label: '〜と書いてある・という意味', route: { section: 'grammar', id: 'signs-meaning-quote' } },
      { label: '〜てある / 〜ておく (Persiapan)', route: { section: 'grammar', id: 'te-aru-oku' } },
      { label: 'Diff: 自動詞 vs 他動詞', route: { section: 'pitfalls', id: 'transitive-intransitive' } },
      { label: '〜てしまう (Tuntas / Terlanjur)', route: { section: 'grammar', id: 'te-shimau' } },
      { label: '〜てくる / 〜ていく (Arah Proses)', route: { section: 'grammar', id: 'te-kuru-iku' } },
    ],
  },
  {
    id: 'u10-helpers-plans-advice',
    stage: 'stage-2-n4',
    title: '10 · Helper Verba, 〜ずに/まま, Rencana & Saran',
    level: 'N4',
    goal: 'Kuasai すぎる/やすい, jembatan SOP 〜ずに/まま, rencana つもり, dugaan かもしれない, dan saran/larangan.',
    steps: [
      { label: '〜てみる・すぎる・やすい', route: { section: 'grammar', id: 'verb-suffix-pack' } },
      { label: '〜ずに / 〜まま (Tanpa / Dibiarkan)', route: { section: 'grammar', id: 'zuni-mama' } },
      { label: '〜つもりだ / 予定だ (Rencana)', route: { section: 'grammar', id: 'plan-intention' } },
      { label: '〜かもしれない / でしょう', route: { section: 'grammar', id: 'kamoshirenai-deshou' } },
      { label: '〜たほうがいい / 命令・禁止', route: { section: 'grammar', id: 'advice-imperative' } },
      { label: '〜たらどう / 〜といい (Usulan)', route: { section: 'grammar', id: 'tara-dou-to-ii' } },
    ],
  },
  {
    id: 'u11-conditionals-pack',
    stage: 'stage-2-n4',
    title: '11 · Paket Lengkap 4 Kondisional & SOP 〜場合は',
    level: 'N4',
    goal: 'Tuntaskan perbedaan tajam たら, と, ば, なら satu per satu, matriks pembeda, dan aturan SOP 〜場合は.',
    steps: [
      { label: '〜たら (Syarat Serbaguna)', route: { section: 'grammar', id: 'tara-cond' } },
      { label: '〜と (Otomatis & Hukum Alam)', route: { section: 'grammar', id: 'to-cond' } },
      { label: '〜ば (Syarat Hipotetis)', route: { section: 'grammar', id: 'ba-cond' } },
      { label: '〜なら (Kontekstual Topik)', route: { section: 'grammar', id: 'nara-cond' } },
      { label: 'Diff: たら / ば / なら / と', route: { section: 'pitfalls', id: 'conditionals-matrix' } },
      { label: '〜場合は (Kondisi SOP)', route: { section: 'grammar', id: 'baai-wa' } },
      { label: 'Dokumen N4: Jadwal Klinik (CBT)', route: { section: 'reading', id: 'doc-n4-clinic-schedule' } },
    ],
  },
  {
    id: 'u12-contrast-purpose-sensory',
    stage: 'stage-2-n4',
    title: '12 · Kontras 〜のに, Fungsi Alat, Keputusan & Indra',
    level: 'N4',
    goal: 'Bedakan 〜のに ("padahal") vs 〜のに (fungsi alat), keputusan ことにする, ekspektasi はず, dan indra.',
    steps: [
      { label: '〜のに ("Padahal") vs 〜ても', route: { section: 'grammar', id: 'noni-temo' } },
      { label: '〜のに (Fungsi Alat & Biaya)', route: { section: 'grammar', id: 'noni-purpose' } },
      { label: 'Diff: ために / ように / のに', route: { section: 'pitfalls', id: 'tame-you-noni' } },
      { label: '〜ことにする / 〜ことになる', route: { section: 'grammar', id: 'koto-ni-suru-naru' } },
      { label: '〜はずだ (Ekspektasi Rasional)', route: { section: 'grammar', id: 'hazu-da' } },
      { label: '音・におい・気がする (Indra)', route: { section: 'grammar', id: 'sensory-ga-suru' } },
      { label: 'Dokumen N4: Kemasan Obat Apotek', route: { section: 'reading', id: 'doc-medicine-clinic' } },
    ],
  },
  {
    id: 'u13-giving-favors-voice',
    stage: 'stage-2-n4',
    title: '13 · Vektor Bantuan, Pasif & Kausatif Izin',
    level: 'N4',
    goal: 'Tuntaskan arah kebaikan あげる/くれる/もらう, 〜てほしい, いただく/くださる, pasif, dan kausatif izin.',
    steps: [
      { label: '〜てあげる・くれる・もらう', route: { section: 'grammar', id: 'giving-receiving' } },
      { label: 'Diff: あげる / くれる / もらう', route: { section: 'pitfalls', id: 'giving-receiving-diff' } },
      { label: '〜てほしい (Ingin Orang Lain)', route: { section: 'grammar', id: 'te-hoshii' } },
      { label: 'いただく・くださる・やる', route: { section: 'grammar', id: 'giving-honorifics' } },
      { label: 'Pasif (〜れる / 〜られる)', route: { section: 'grammar', id: 'passive-voice' } },
      { label: 'Kausatif & 〜させていただけますか', route: { section: 'grammar', id: 'causative-voice' } },
      { label: 'Bacaan N4: Email Izin Kerja', route: { section: 'reading', id: 'n4-late-email' } },
    ],
  },
  {
    id: 'u14-n4-checkpoint',
    stage: 'stage-2-n4',
    title: '14 · Evaluasi Bacaan N4 & Kosakata Fondasi',
    level: 'N4',
    goal: 'Uji pemahaman bacaan transisi N4, log SSW, dan konsolidasi kosakata fondasi ujian.',
    steps: [
      { label: 'Bacaan N4: Pindah ke Kota Baru', route: { section: 'reading', id: 'n4-moving-experience' } },
      { label: 'Dokumen SSW: Kaigo & Sanitasi F&B', route: { section: 'reading', id: 'doc-ssw-kaigo-fb' } },
      { label: 'Kosakata: Fondasi Ujian (N5–N4)', route: { section: 'vocab', clusterId: 'n5-core-daily' } },
    ],
  },

  // ==================== STAGE 3: WORKPLACE, K3 & MENSETSU (Units 15–17) ====================
  {
    id: 'u15-workplace-hourensou',
    stage: 'stage-3-work',
    title: '15 · Komunikasi Tempat Kerja, クッション言葉 & 報連相',
    level: 'N4–N3',
    goal: 'Salam kerja bebas jebakan, melapor masalah mesin, bantalan sopan kantor, telepon sakit, dan bahasa lisan.',
    steps: [
      { label: 'Panduan: Komunikasi, 報連相 & Chat', route: { section: 'guides', id: 'shokuba-hourensou' } },
      { label: 'Dialog Kerja: Lapor Mesin Rusak', route: { section: 'reading', id: 'kaiwa-hourensou-machine' } },
      { label: 'Dialog Kerja: Telepon Izin Demam', route: { section: 'reading', id: 'kaiwa-sick-call' } },
      { label: 'Bahasa Lisan, Aizuchi & Dialek Kerja', route: { section: 'spoken' } },
    ],
  },
  {
    id: 'u16-k3-living-docs',
    stage: 'stage-3-work',
    title: '16 · Rambu K3, Slip Gaji & Balai Kota',
    level: 'N4',
    goal: 'Baca rambu bahaya 1 detik, slip gaji (手取り), prosedur 14 hari Zairyuu Card, dan kosakata hidup di Jepang.',
    steps: [
      { label: 'Panduan: Rambu K3, 5S & Dokumen', route: { section: 'guides', id: 'safety-k3-5s' } },
      { label: 'Dokumen: Papan K3 & SOP Pabrik', route: { section: 'reading', id: 'doc-k3-factory-notice' } },
      { label: 'Dokumen: Slip Gaji & Shift', route: { section: 'reading', id: 'doc-payslip-shift' } },
      { label: 'Dokumen: Surat Kuyakusho', route: { section: 'reading', id: 'doc-city-hall-card' } },
      { label: 'Kosakata: Kerja & Hidup di Jepang', route: { section: 'vocab', clusterId: 'wp-hourensou-payroll' } },
    ],
  },
  {
    id: 'u17-mensetsu-mastery',
    stage: 'stage-3-work',
    title: '17 · Playbook Mensetsu & Keigo Bisnis',
    level: 'N4–N3',
    goal: 'Kuasai Jikoshoukai 60 detik, 10 Q&A wajib user Jepang, tabel keputusan Keigo, dan simulasi Mensetsu.',
    steps: [
      { label: 'Playbook Mensetsu User Jepang', route: { section: 'guides', id: 'mensetsu-playbook' } },
      { label: '敬語 (尊敬語・謙譲語 Inti)', route: { section: 'grammar', id: 'keigo-core' } },
      { label: 'Diff: 尊敬語 vs 謙譲語 vs 丁寧語', route: { section: 'pitfalls', id: 'keigo-matrix' } },
      { label: 'Simulasi Dialog Mensetsu SSW', route: { section: 'reading', id: 'kaiwa-mensetsu-sim' } },
    ],
  },

  // ==================== STAGE 4: N3 ACCELERATION (Units 18–24) ====================
  {
    id: 'u18-n3-voice-habit',
    stage: 'stage-4-n3',
    title: '18 · 使役受身, Kebiasaan ように & Nominalisasi',
    level: 'N3',
    goal: 'Tuntaskan Kausatif-Pasif (terpaksa), ようにする/なる vs ことにする, 〜(よ)うとする, dan こと vs の.',
    steps: [
      { label: '使役受身 (〜させられる / Terpaksa)', route: { section: 'grammar', id: 'causative-passive' } },
      { label: '〜ようにする / 〜ようになる', route: { section: 'grammar', id: 'you-ni-suru-naru' } },
      { label: 'Diff: ことにする vs ようにする', route: { section: 'pitfalls', id: 'koto-vs-you-suru' } },
      { label: '〜(よ)うとする (Hendak / Mencoba)', route: { section: 'grammar', id: 'you-to-suru' } },
      { label: '〜ために vs 〜ように (Tujuan)', route: { section: 'grammar', id: 'tame-ni-you-ni' } },
      { label: 'Diff: こと vs の vs ということ', route: { section: 'pitfalls', id: 'koto-vs-no' } },
    ],
  },
  {
    id: 'u19-n3-time-progression',
    stage: 'stage-4-n3',
    title: '19 · Nuansa Waktu, Momen Seketika & Skala',
    level: 'N3',
    goal: 'Bedakan ところ/ばかり, うちに, 間/間に/最中に/とたんに, たびに, ついでに, とおり, dan につれて.',
    steps: [
      { label: '〜たところ / 〜たばかり', route: { section: 'grammar', id: 'tokoro-bakari' } },
      { label: 'Diff: だけ / しか / ばかり', route: { section: 'pitfalls', id: 'dake-shika-bakari' } },
      { label: '〜うちに (Selagi Belum Berubah)', route: { section: 'grammar', id: 'uchi-ni' } },
      { label: '〜間(に)・最中に・とたんに', route: { section: 'grammar', id: 'aida-ni-saichuu-totan' } },
      { label: '〜たびに (Setiap Kali)', route: { section: 'grammar', id: 'tabi-ni' } },
      { label: '〜ついでに (Sekalian)', route: { section: 'grammar', id: 'tsuide-ni' } },
      { label: '〜とおりだ & 〜につれて', route: { section: 'grammar', id: 'toori-da' } },
      { label: '〜につれて / にしたがって', route: { section: 'grammar', id: 'ni-tsurete' } },
    ],
  },
  {
    id: 'u20-n3-particles-scope',
    stage: 'stage-4-n3',
    title: '20 · Partikel Majemuk, Derajat & Target N3',
    level: 'N3',
    goal: 'Kuasai ほど/くらい, も/まで/さえ, について/にとって/として/によって, に関して/をはじめ/にわたって, dan 向け/向き.',
    steps: [
      { label: '〜ほど / 〜くらい / 〜ば〜ほど', route: { section: 'grammar', id: 'degree-hodo-kurai' } },
      { label: 'Partikel N3 (も・まで・さえ・でも)', route: { section: 'grammar', id: 'n3-particles-mo-made' } },
      { label: '〜について・にとって・として・によって', route: { section: 'grammar', id: 'role-markers-n3' } },
      { label: '〜に関して・をはじめ・にわたって', route: { section: 'grammar', id: 'n3-scope-particles' } },
      { label: '〜向け vs 〜向き', route: { section: 'grammar', id: 'muke-muki' } },
      { label: '〜という N / 〜といった N', route: { section: 'grammar', id: 'noun-modifiers-n3' } },
    ],
  },
  {
    id: 'u21-n3-contrast-causality',
    stage: 'stage-4-n3',
    title: '21 · Kontras Tajam, Deduksi & Syarat Ketat N3',
    level: 'N3',
    goal: 'Kuasai 反面/一方で, わりに/にしては/くせに, かわりに, というより, おかげ/せい, ことから/きっかけ, のだから, からといって, ては, さえ〜ば, てからでないと.',
    steps: [
      { label: '〜に対して・一方で・反面', route: { section: 'grammar', id: 'contrast-connectors-n3' } },
      { label: '〜わりに・にしては・くせに', route: { section: 'grammar', id: 'warini-nishitewa-kuseni' } },
      { label: '〜かわりに (Pengganti / Imbalan)', route: { section: 'grammar', id: 'kawari-ni' } },
      { label: '〜というより (Lebih Tepatnya)', route: { section: 'grammar', id: 'to-iu-yori' } },
      { label: '〜おかげで / 〜せいで', route: { section: 'grammar', id: 'okage-sei' } },
      { label: '〜ことから / 〜をきっかけに', route: { section: 'grammar', id: 'kotokara-kikkake' } },
      { label: '〜のだから & 〜からといって', route: { section: 'grammar', id: 'nodakara' } },
      { label: '〜からといって (Mentang-mentang)', route: { section: 'grammar', id: 'karatoitte' } },
    ],
  },
  {
    id: 'u22-n3-conditions-hearsay',
    stage: 'stage-4-n3',
    title: '22 · Syarat Ekstrem, Sumber Kabar & Risiko',
    level: 'N3',
    goal: 'Kuasai 〜ては, さえ〜ば, てからでないと, matriks そうだ/ようだ/らしい, ということだ, 〜って, dan に違いない/恐れがある.',
    steps: [
      { label: '〜ては / 〜では (Akibat Buruk)', route: { section: 'grammar', id: 'tewa-dewa' } },
      { label: '〜さえ〜ば (Syarat Minimum)', route: { section: 'grammar', id: 'sae-ba' } },
      { label: '〜てからでないと (Prasyarat Mutlak)', route: { section: 'grammar', id: 'te-kara-denaito' } },
      { label: '〜そうだ・ようだ・らしい・みたいだ', route: { section: 'grammar', id: 'souda-youda-rashii' } },
      { label: 'Diff: そうだ / ようだ / らしい', route: { section: 'pitfalls', id: 'hearsay-appearance' } },
      { label: '〜ということだ・とのことだ', route: { section: 'grammar', id: 'to-iu-koto-da' } },
      { label: '〜って (Kutipan & Topik Lisan)', route: { section: 'grammar', id: 'tte-casual' } },
      { label: '〜に違いない / 〜恐れがある', route: { section: 'grammar', id: 'nichigainai-osore' } },
    ],
  },
  {
    id: 'u23-n3-modality-norm',
    stage: 'stage-4-n3',
    title: '23 · Keluarga わけ, Norma べき・ものだ & Ekspresi N3',
    level: 'N3',
    goal: 'Tuntaskan seluruh keluarga わけ, とは限らない, ないことはない, に限る, べきだ, ものだ, ことはない/しかない, dan sufiks N3.',
    steps: [
      { label: '〜わけだ / 〜わけではない', route: { section: 'grammar', id: 'wake-da' } },
      { label: '〜わけがない / 〜はずがない', route: { section: 'grammar', id: 'wake-ga-nai' } },
      { label: '〜わけにはいかない', route: { section: 'grammar', id: 'wake-ni-wa-ikanai' } },
      { label: 'Diff: わけだ vs はずだ vs べきだ', route: { section: 'pitfalls', id: 'epistemic-n3' } },
      { label: '〜とは限らない & 〜ないことはない', route: { section: 'grammar', id: 'to-wa-kagiranai' } },
      { label: '〜ないことはない / 〜ことは〜が', route: { section: 'grammar', id: 'hedged-affirmation' } },
      { label: '〜に限る & 〜べきだ', route: { section: 'grammar', id: 'ni-kagiru' } },
      { label: '〜べきだ (Kewajiban Moral)', route: { section: 'grammar', id: 'beki-da' } },
    ],
  },
  {
    id: 'u24-n3-mastery-dokkai',
    stage: 'stage-4-n3',
    title: '24 · Ekspresi Akhir, 765 Kanji & Dokkai Lengkap N3',
    level: 'N3',
    goal: 'Selesaikan ものだ, ことはない/しかない, こと, たまらない, 呼応, sufiks, lalu bedah semua teks Dokkai N3.',
    steps: [
      { label: '〜ものだ / 〜ものではない', route: { section: 'grammar', id: 'monoda' } },
      { label: '〜ことはない / 〜しかない', route: { section: 'grammar', id: 'kotowanai-shikanai' } },
      { label: '〜こと (Aturan Tertulis) & 〜てたまらない', route: { section: 'grammar', id: 'koto-rule' } },
      { label: '〜てたまらない / 〜ずにはいられない', route: { section: 'grammar', id: 'emotion-tamaranai-irarenai' } },
      { label: '呼応の副詞 (Adverbia Pasangan)', route: { section: 'grammar', id: 'paired-adverbs-n3' } },
      { label: 'Sufiks N3 & 複合動詞', route: { section: 'grammar', id: 'n3-suffixes-compounds' } },
      { label: '〜ふり・きる・かけ・こそ', route: { section: 'grammar', id: 'furi-kiru-kake-koso' } },
      { label: 'Strategi Membaca Kalimat Panjang N3', route: { section: 'guides', id: 'reading-strategy' } },
    ],
  },
  {
    id: 'u25-n3-dokkai-exam-sim',
    stage: 'stage-4-n3',
    title: '25 · Simulasi Dokkai N3 (Memo, Chuubun, Choubun & Jouhou)',
    level: 'N3',
    goal: 'Latihan penuh seluruh format bacaan ujian JLPT N3 (Memo, Opini, Dialog Shift, Chuubun, Choubun, Jouhou Kensaku) + 765 Kanji.',
    steps: [
      { label: 'Dialog Bisnis N3: Operan Shift', route: { section: 'reading', id: 'kaiwa-n3-shift-handover' } },
      { label: 'Memo N3: Kebijakan Kantor', route: { section: 'reading', id: 'n3-office-policy' } },
      { label: 'Opini N3: Efisiensi Belajar', route: { section: 'reading', id: 'n3-learning-efficiency' } },
      { label: 'Opini N3: Minimalisme Notifikasi', route: { section: 'reading', id: 'n3-digital-minimalism' } },
      { label: 'Chuubun N3: Catatan Kertas (~420 huruf)', route: { section: 'reading', id: 'n3-chuubun-workstyle' } },
      { label: 'Choubun N3: AI & Bahasa (~680 huruf)', route: { section: 'reading', id: 'n3-choubun-ai-skills' } },
      { label: 'Jouhou Kensaku N3: Brosur Kursus', route: { section: 'reading', id: 'doc-n3-jouhou-seminar' } },
      { label: 'Eksplorasi 765 Kanji (N5–N3)', route: { section: 'kanji' } },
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
