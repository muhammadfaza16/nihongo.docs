import type { ActiveRoute, JLPTLevel } from '../content/schema';

export interface TunnelStep {
  label: string;
  route: ActiveRoute;
}

export interface MicroTunnel {
  id: string;
  title: string;
  level: JLPTLevel | 'N5–N4' | 'N4–N3';
  goal: string;
  steps: TunnelStep[];
}

/**
 * Curated short reading tracks (4–6 steps each) ending in a contrast diff or applied reading.
 * Eliminates sidebar choice paralysis while keeping zero gamification or guilt timers.
 */
export const MICRO_TUNNELS: MicroTunnel[] = [
  {
    id: 'foundation',
    title: '01 · Fondasi & Mesin Kalimat',
    level: 'N5',
    goal: 'Kana, urutan kata, konjugasi dasar, dan tabel wajib N5–N4.',
    steps: [
      { label: 'Hiragana & Katakana', route: { section: 'kana' } },
      { label: 'Struktur Dasar Kalimat', route: { section: 'guides', id: 'mental-model' } },
      { label: 'Konjugasi Verba & Adjektiva', route: { section: 'guides', id: 'conjugation-engine' } },
      { label: 'Tabel Inti (こそあど · Counter)', route: { section: 'guides', id: 'core-tables' } },
    ],
  },
  {
    id: 'core-particles',
    title: '02 · Partikel Inti + Bacaan N5',
    level: 'N5',
    goal: 'Kuasai は/が/を/に/で lalu langsung baca teks N5 pertama.',
    steps: [
      { label: 'は (Topik)', route: { section: 'grammar', id: 'wa-particle' } },
      { label: 'が (Subjek)', route: { section: 'grammar', id: 'ga-particle' } },
      { label: 'Diff: は / が', route: { section: 'pitfalls', id: 'wa-vs-ga' } },
      { label: 'を · に · で', route: { section: 'grammar', id: 'ni-particle' } },
      { label: 'Diff: に / で', route: { section: 'pitfalls', id: 'ni-vs-de' } },
      { label: 'Bacaan N5: Rutinitas Pagi', route: { section: 'reading', id: 'n5-morning-routine' } },
    ],
  },
  {
    id: 'aspect-time',
    title: '03 · Aspek, Waktu & Arah Aksi',
    level: 'N5–N4',
    goal: 'Pahami 〜ている, urutan waktu, dan jebakan transitif/intransitif.',
    steps: [
      { label: '〜ている', route: { section: 'grammar', id: 'te-iru' } },
      { label: '〜てから・たり〜たり', route: { section: 'grammar', id: 'sequence-tari' } },
      { label: '〜とき', route: { section: 'grammar', id: 'toki-clause' } },
      { label: '〜てある / 〜ておく', route: { section: 'grammar', id: 'te-aru-oku' } },
      { label: 'Diff: 自動詞 / 他動詞', route: { section: 'pitfalls', id: 'transitive-intransitive' } },
      { label: 'Bacaan N5: Rencana Akhir Pekan', route: { section: 'reading', id: 'n5-weekend-plan' } },
    ],
  },
  {
    id: 'deontic-plans',
    title: '04 · Izin, Kewajiban & Niat',
    level: 'N5–N4',
    goal: 'Pisahkan boleh, dilarang, tidak perlu, wajib, dan baca papan aturan.',
    steps: [
      { label: '〜たい / 欲しい', route: { section: 'grammar', id: 'tai-tagaru' } },
      { label: 'Potensial / ことができる', route: { section: 'grammar', id: 'potential-koto' } },
      { label: '〜てもいい / てはいけない', route: { section: 'grammar', id: 'permission-prohibition' } },
      { label: '〜なければならない / なくてもいい', route: { section: 'grammar', id: 'obligation-noneed' } },
      { label: 'Diff: Larangan vs Tidak Perlu', route: { section: 'pitfalls', id: 'deontic-traps' } },
      { label: 'Bacaan N5: Tata Tertib Perpustakaan', route: { section: 'reading', id: 'n5-library-notice' } },
    ],
  },
  {
    id: 'logic-conditionals',
    title: '05 · Alasan, 4 Kondisional + Bacaan N4',
    level: 'N4',
    goal: 'Kuasai sebab-kontras dan 4 cabang "jika" lalu praktik baca N4.',
    steps: [
      { label: '〜から vs 〜ので', route: { section: 'grammar', id: 'kara-vs-node' } },
      { label: '〜のだ / 〜んだ', route: { section: 'grammar', id: 'noda-nda' } },
      { label: '〜のに vs 〜ても', route: { section: 'grammar', id: 'noni-temo' } },
      { label: 'Diff: たら / ば / なら / と', route: { section: 'pitfalls', id: 'conditionals-matrix' } },
      { label: 'Bacaan N4: Kerja Jarak Jauh', route: { section: 'reading', id: 'n4-remote-work' } },
    ],
  },
  {
    id: 'n3-epistemic',
    title: '06 · Dugaan, Kabar & Modalitas N3',
    level: 'N3',
    goal: 'Kuasai sumber informasi (そうだ/ようだ/らしい) & keluarga わけ/はず/べき.',
    steps: [
      { label: '〜そうだ / ようだ / らしい', route: { section: 'grammar', id: 'souda-youda-rashii' } },
      { label: 'Diff: そうだ / ようだ / らしい', route: { section: 'pitfalls', id: 'hearsay-appearance' } },
      { label: '〜わけだ / わけではない', route: { section: 'grammar', id: 'wake-da' } },
      { label: '〜はずだ', route: { section: 'grammar', id: 'hazu-da' } },
      { label: '〜べきだ', route: { section: 'grammar', id: 'beki-da' } },
      { label: 'Diff: わけ / はず / べき', route: { section: 'pitfalls', id: 'epistemic-n3' } },
      { label: 'Bacaan N3: Notifikasi & Fokus', route: { section: 'reading', id: 'n3-digital-minimalism' } },
    ],
  },
  {
    id: 'n3-discourse',
    title: '07 · Wacana N3, Keigo & Esai Dokkai',
    level: 'N3',
    goal: 'Konektor esai N3, bahasa hormat inti, dan latihan esai N3.',
    steps: [
      { label: '〜について・にとって・として', route: { section: 'grammar', id: 'role-markers-n3' } },
      { label: '〜に対して・一方で・反面', route: { section: 'grammar', id: 'contrast-connectors-n3' } },
      { label: '〜とは限らない', route: { section: 'grammar', id: 'to-wa-kagiranai' } },
      { label: '敬語 (尊敬・謙譲)', route: { section: 'grammar', id: 'keigo-core' } },
      { label: 'Membaca Kalimat Panjang N3', route: { section: 'guides', id: 'reading-strategy' } },
      { label: 'Bacaan N3: Esai Dokkai', route: { section: 'reading', id: 'n3-learning-efficiency' } },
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
