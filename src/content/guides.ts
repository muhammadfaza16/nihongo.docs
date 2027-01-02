import type { GuideEntry } from './schema';
import { WORKPLACE_GUIDES } from './workplaceGuides';

const CORE_GUIDES: GuideEntry[] = [
  {
    id: 'mental-model',
    title: 'Struktur Dasar Kalimat',
    subtitle: 'Urutan kata, penghilangan subjek, dan peran plain form dalam tata bahasa Jepang.',
    order: 1,
    levelScope: 'N5',
    summary:
      'Semua keterangan muncul sebelum kata yang dijelaskan, dan predikat selalu berada di akhir kalimat.',
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'intro-sentence-structure', status: 'slot-ready' },
    ],
    sections: [
      {
        id: 'head-final',
        heading: '1. Keterangan selalu di sebelah kiri',
        blocks: [
          {
            type: 'paragraph',
            text: 'Frasa penjelas diletakkan tepat sebelum kata benda yang dijelaskan:',
          },
          {
            type: 'code-pattern',
            codeLines: [
              {
                label: 'Modifier → Head',
                jp: '昨日[きのう|N5] 買[か|N5]った コーヒー',
                note: '(yang saya beli kemarin) + kopi',
              },
              {
                label: 'Bertingkat',
                jp: '東京[とうきょう|N5]で 働[はたら|N4]いている 友達[ともだち|N5]の 姉[あね|N5]',
                note: 'Kakak perempuan dari teman yang bekerja di Tokyo',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'tip',
            heading: 'Cara baca kalimat panjang',
            text: 'Temukan predikat paling kanan terlebih dahulu (umumnya berakhiran 〜た, 〜る, 〜だ, atau 〜ます), lalu baca mundur untuk melihat siapa melakukan apa.',
          },
        ],
      },
      {
        id: 'zero-pronoun',
        heading: '2. Subjek sering dihilangkan',
        blocks: [
          {
            type: 'paragraph',
            text: 'Kata ganti seperti 私, あなた, atau 彼 tidak wajib ditulis bila sudah jelas dari konteks. Menyebut あなた berulang kali sering terdengar kaku.',
          },
          {
            type: 'table',
            headers: ['Konteks', 'Bahasa Jepang', 'Arti'],
            rows: [
              ['Di meja makan', 'もう 食べましたか。', 'Sudah makan?'],
              ['Menjawab', 'はい、食べました。', 'Ya, sudah makan.'],
              ['Menunjuk barang', '高すぎますね。', 'Harganya terlalu mahal ya.'],
            ],
          },
        ],
      },
      {
        id: 'plain-first',
        heading: '3. Plain form sebagai dasar konjugasi',
        blocks: [
          {
            type: 'paragraph',
            text: 'Hampir seluruh pola N4–N3 (klausa relatif, kondisional, nominalisasi, 〜わけだ, 〜はずだ) menempel pada plain form (bentuk kamus, 〜た, atau 〜ない).',
          },
          {
            type: 'list',
            items: [
              'Plain form dipakai di dalam anak kalimat, tulisan esai/berita, dan percakapan akrab.',
              'Bentuk sopan (〜です/〜ます) cukup dipasang pada predikat paling akhir di luar klausa.',
            ],
          },
        ],
      },
      {
        id: 'three-predicates',
        heading: '4. Tiga jenis predikat',
        blocks: [
          {
            type: 'table',
            headers: ['Tipe', 'Plain', 'Negatif', 'Lampau'],
            rows: [
              ['Verb (動詞)', '食[た|N5]べる / 書[か|N5]く', '食べない / 書かない', '食べた / 書いた'],
              ['i-Adjective (い形容詞)', '高[たか|N5]い', '高くない', '高かった'],
              ['Noun / na-Adjective', '静[しず|N4]かだ / 学生[がくせい|N5]だ', '静かじゃない / 学生じゃない', '静かだった / 学生だった'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'conjugation-engine',
    title: 'Konjugasi Kata Kerja',
    subtitle: 'Aturan perubahan bentuk untuk Ichidan, Godan, dan dua kata kerja tidak beraturan.',
    order: 2,
    levelScope: 'N5–N3',
    summary:
      'Semua kata kerja Jepang masuk ke salah satu dari tiga kelas: Ichidan, Godan, atau Irregular (する / 来る).',
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'verb-conjugation', status: 'slot-ready' },
    ],
    sections: [
      {
        id: 'verb-classes',
        heading: '1. Tiga kelas kata kerja',
        blocks: [
          {
            type: 'table',
            headers: ['Kelas', 'Ciri', 'Contoh', 'Aturan'],
            rows: [
              ['Ichidan (一段)', 'Berakhir -iru / -eru', '食べる, 見る, 起きる', 'Buang る, lalu tempel akhiran langsung.'],
              ['Godan (五段)', 'Akhiran vokal -u lain (+ beberapa -iru/-eru)', '書く, 話す, 飲む, 走る, 帰る', 'Geser kana akhir pada baris a / i / u / e / o.'],
              ['Irregular', 'Hanya 2 kata inti', 'する, 来[く|N5]る', 'Hafal langsung. 行く hanya tidak beraturan di て/た (行って/行った).'],
            ],
          },
        ],
      },
      {
        id: 'godan-te-rules',
        heading: '2. Perubahan て dan た pada Godan',
        blocks: [
          {
            type: 'table',
            headers: ['Akhiran Kamus', 'Bentuk て / た', 'Contoh'],
            rows: [
              ['う / つ / る', 'って / った', '買う → 買って · 待つ → 待って · 取る → 取って'],
              ['む / ぶ / ぬ', 'んで / んだ', '飲む → 飲んで · 遊ぶ → 遊んで · 死ぬ → 死んで'],
              ['く / ぐ', 'いて / いで', '書く → 書いて · 急ぐ → 急いで (kecuali 行く → 行って)'],
              ['す', 'して / した', '話す → 話して · 消す → 消して'],
            ],
          },
        ],
      },
      {
        id: 'lab',
        heading: '3. Tabel Konjugasi',
        blocks: [
          {
            type: 'paragraph',
            text: 'Pilih kata kerja atau adjektiva untuk melihat seluruh bentuk N5–N3 dalam satu tabel.',
          },
          {
            type: 'conjugation-lab',
          },
        ],
      },
    ],
  },
  {
    id: 'core-tables',
    title: 'Tabel Inti (こそあど · Counter)',
    subtitle: 'Kata tunjuk Ko-so-a-do, posisi spasial, tanggal irreguler, dan counter frekuensi tinggi N5–N4.',
    order: 3,
    levelScope: 'N5–N4',
    summary:
      'Referensi cepat satu layar untuk hal-hal kecil yang paling sering muncul di teks harian: kata tunjuk, posisi, jam/tanggal, dan satuan hitung.',
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dbjg', expectedKey: 'kosoado-counters', status: 'slot-ready' },
    ],
    sections: [
      {
        id: 'kosoado',
        heading: '1. Matriks こ・そ・あ・ど',
        blocks: [
          {
            type: 'paragraph',
            text: 'こ = dekat pembicara · そ = dekat lawan bicara (atau baru disebut di teks) · あ = jauh dari keduanya · ど = kata tanya.',
          },
          {
            type: 'table',
            headers: ['Fungsi', 'こ (dekat saya)', 'そ (dekat kamu)', 'あ (jauh)', 'ど (tanya)'],
            rows: [
              ['Benda (mandiri)', 'これ', 'それ', 'あれ', 'どれ'],
              ['Penjelas (+ Noun)', 'この N', 'その N', 'あの N', 'どの N'],
              ['Tempat', 'ここ', 'そこ', 'あそこ', 'どこ'],
              ['Arah / Sopan', 'こちら', 'そちら', 'あちら', 'どちら'],
              ['Cara / Kondisi', 'こう', 'そう', 'ああ', 'どう'],
              ['Jenis (+ Noun)', 'こんな N', 'そんな N', 'あんな N', 'どんな N'],
            ],
          },
        ],
      },
      {
        id: 'spatial',
        heading: '2. Posisi Spasial Dasar',
        blocks: [
          {
            type: 'table',
            headers: ['Posisi', 'Kanji & Bacaan', 'Contoh'],
            rows: [
              ['Atas / Bawah', '上[うえ|N5] · 下[した|N5]', '机[つくえ|N5]の上[うえ|N5]'],
              ['Depan / Belakang', '前[まえ|N5] · 後[うし|N5]ろ', '駅[えき|N5]の前[まえ|N5]'],
              ['Kanan / Kiri', '右[みぎ|N5] · 左[ひだり|N5]', '銀行[ぎんこう|N5]の左[ひだり|N5]'],
              ['Dalam / Luar', '中[なか|N5] · 外[そと|N5]', '箱[はこ|N5]の中[なか|N5]'],
              ['Samping / Antara', '隣[となり|N5] · 横[よこ|N5] · 間[あいだ|N5]', 'AとBの間[あいだ|N5]'],
            ],
          },
        ],
      },
      {
        id: 'counters',
        heading: '3. Counter Wajib & Perubahan Bunyi',
        blocks: [
          {
            type: 'table',
            headers: ['Counter', 'Untuk', '1 / 3 / 6 / 8 / Tanya (titik rawan)'],
            rows: [
              ['〜つ (umum)', 'Benda umum (1–10)', 'ひとつ · ふたつ · みっつ · よっつ · いつつ · むっつ · ななつ · やっつ · ここのつ · とお (いくつ)'],
              ['〜人[にん|N5]', 'Orang', 'ひとり · ふたり · さんにん · よにん (なんにん)'],
              ['〜本[ほん|N5]', 'Benda panjang (pena, botol, kereta)', 'いっぽん · にほん · さんぼん · ろっぽん · はっぽん (なんぼん)'],
              ['〜枚[まい|N5]', 'Benda tipis datar (kertas, baju, piring)', 'いちまい · さんまい · ろくまい (なんまい)'],
              ['〜台[だい|N5]', 'Mesin / kendaraan / perangkat', 'いちだい · さんだい (なんだい)'],
              ['〜個[こ|N4]', 'Benda kecil bulat / kotak', 'いっこ · さんこ · ろっこ · はっこ (なんこ)'],
              ['〜冊[さつ|N4]', 'Buku / majalah', 'いっさつ · さんさつ · はっさつ (なんさつ)'],
              ['〜回[かい|N4]', 'Frekuensi / kali', 'いっかい · さんかい · ろっかい (なんかい)'],
              ['〜分[ふん|N5]', 'Menit', 'いっぷん · にふん · さんぷん · よんぷん · ごふん · ろっぷん · じゅっぷん (なんぷん)'],
            ],
          },
        ],
      },
      {
        id: 'dates',
        heading: '4. Tanggal Irreguler (1日 – 10日, 14, 20, 24)',
        blocks: [
          {
            type: 'table',
            headers: ['Tanggal', 'Bacaan', 'Tanggal', 'Bacaan'],
            rows: [
              ['1日', 'ついたち', '6日', 'むいか'],
              ['2日', 'ふつか', '7日', 'なのか'],
              ['3日', 'みっか', '8日', 'ようか'],
              ['4日', 'よっか', '9日', 'ここのか'],
              ['5日', 'いつか', '10日', 'とおか'],
              ['14日 · 24日', 'じゅうよっか · にじゅうよっか', '20日', 'はつか'],
            ],
          },
        ],
      },
      {
        id: 'numbers-man',
        heading: '5. Angka 1–1.000.000 & Jebakan 万 (まん)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Bahasa Jepang mengelompokkan angka besar per 4 digit (万 = 10.000), BUKAN per 3 digit seperti ribuan/jutaan di Indonesia. Ini jebakan nomor satu saat membaca harga dan statistik.',
          },
          {
            type: 'table',
            headers: ['Angka', 'Kanji & Bacaan', 'Titik Rawan / Rendaku'],
            rows: [
              ['100 / 300 / 600 / 800', '百[ひゃく|N5] · 三百[さんびゃく|N5] · 六百[ろっぴゃく|N5] · 八百[はっぴゃく|N5]', 'Perubahan bunyi wajib di 300, 600, 800'],
              ['1.000 / 3.000 / 8.000', '千[せん|N5] · 三千[さんぜん|N5] · 八千[はっせん|N5]', 'Perubahan bunyi wajib di 3.000 & 8.000'],
              ['10.000', '一万[いちまん|N5]', 'BUKAN *十千 — selalu 1 + 万'],
              ['100.000', '十万[じゅうまん|N5]', '10 × 10.000 (sering ketukar dengan sejuta)'],
              ['1.000.000', '百万[ひゃくまん|N5]', '100 × 10.000 (1 juta = ひゃくまん)'],
            ],
          },
        ],
      },
      {
        id: 'calendar-wh',
        heading: '6. Jam, Bulan, Hari & Kata Tanya Inti',
        blocks: [
          {
            type: 'table',
            headers: ['Kelompok', 'Bentuk & Bacaan Wajib', 'Catatan'],
            rows: [
              ['Jam rawan', '4時[よじ|N5] · 7時[しちじ|N5] · 9時[くじ|N5]', 'Bukan *よんじ / *きゅうじ'],
              ['Bulan rawan', '4月[しがつ|N5] · 7月[しちがつ|N5] · 9月[くがつ|N5]', 'Bulan lain reguler: 1月 いちがつ dst.'],
              ['Hari (Sen–Min)', '月[げつ|N5] · 火[か|N5] · 水[すい|N5] · 木[もく|N5] · 金[きん|N5] · 土[ど|N5] · 日[にち|N5] + 曜日[ようび|N5]', 'Tanya: 何曜日[なんようび|N5]'],
              ['何 (なに vs なん)', 'なん sebelum d/t/n & counter (何[なん|N5]ですか・何人[なんにん|N5])', 'なに sebelum partikel が/を/に (何[なに|N5]を食[た|N5]べる)'],
              ['Kenapa', 'どうして (netral/sopan) · なぜ (formal/tulis) · なんで (kasual)', 'Semuanya menanyakan sebab'],
            ],
          },
        ],
      },
      {
        id: 'uchi-soto',
        heading: '7. Peta Sosial 内 (Uchi) vs 外 (Soto) & Keluarga',
        blocks: [
          {
            type: 'paragraph',
            text: 'Bahasa Jepang memisahkan kelompok dalam (内 = saya, keluarga sendiri, perusahaan sendiri saat bicara ke luar) dan kelompok luar (外 = lawan bicara, keluarga orang lain, klien). Batas ini menentukan pilihan くれる vs あげる dan 謙譲語 vs 尊敬語.',
          },
          {
            type: 'table',
            headers: ['Hubungan', '内 (Kelompok Sendiri)', '外 (Orang Lain / Menyapa Langsung)'],
            rows: [
              ['Ayah / Ibu', '父[ちち|N5] · 母[はは|N5]', 'お父[とう|N5]さん · お母[かあ|N5]さん'],
              ['Kakak (L / P)', '兄[あに|N5] · 姉[あね|N5]', 'お兄[にい|N5]さん · お姉[ねえ|N5]さん'],
              ['Adik (L / P)', '弟[おとうと|N5] · 妹[いもうと|N5]', '弟[おとうと|N5]さん · 妹[いもうと|N5]さん'],
              ['Keluarga / Suami / Istri', '家族[かぞく|N5] · 夫[おっと|N4] · 妻[つま|N4]', 'ご家族[かぞく|N5] · ご主人[しゅじん|N4] · 奥[おく|N4]さん'],
              ['Perusahaan (bisnis)', '弊社[へいしゃ|N3] / 社[しゃ|N4]の者[もの|N4]', '御社[おんしゃ|N3] (lisan) · 貴社[きしゃ|N3] (tulis)'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'pareto-roadmap',
    title: 'Peta 4 Tahap & Strategi Ujian',
    subtitle: 'Pembagian cakupan 4 Tahap (Nol → N5 → JFT/N4 → Siap Kerja → N3) serta struktur & strategi lulus CBT JFT-Basic dan JLPT.',
    order: 4,
    levelScope: 'N5–N3',
    summary:
      'Prioritaskan 106 pola tata bahasa inti, 765 kanji terstruktur (N5–N3), dan latihan membaca/mendengar langsung dengan furigana bertahap.',
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'klc', expectedKey: 'pareto-order', status: 'slot-ready' },
      { slotId: 'jmdict-open', status: 'active' },
    ],
    sections: [
      {
        id: 'phases',
        heading: '1. Empat tahap cakupan kurikulum',
        blocks: [
          {
            type: 'table',
            headers: ['Tahap', 'Fokus Materi', 'Mode Furigana', 'Target Kemampuan'],
            rows: [
              ['Tahap 1 · Nol → N5', 'Kana, 24 pola dasar MNN 1 (です/ます, partikel, 〜て/〜た), ~125 kanji N5', 'All → Hover', 'Baca kalimat dasar & rambu tanpa Romaji.'],
              ['Tahap 2 · JFT/N4', '35 pola MNN 2 & Irodori A2 (klausa relatif, kondisional, pasif/kausatif), ~280 kanji N5–N4', '>N5', 'Lulus CBT JFT-Basic A2 / JLPT N4.'],
              ['Tahap 3 · Kerja & SSW', 'Hou-Ren-Sou, rambu K3, 5S, slip gaji, dokumen balai kota, Playbook Mensetsu, Bahasa Lisan', '>N5 → >N4', 'Lolos wawancara user Jepang & siap kerja mandiri.'],
              ['Tahap 4 · JLPT N3', '47 pola N3 (100% SKM N3 + non-SKM), 765 kanji total, Dokkai Chuubun/Choubun/Jouhou Kensaku', '>N4 → Hover', 'Membaca memo kantor, berita, & lulus JLPT N3.'],
            ],
          },
        ],
      },
      {
        id: 'exam-strategy',
        heading: '2. Format & Strategi Ujian CBT JFT-Basic A2 vs JLPT N4–N3',
        blocks: [
          {
            type: 'table',
            headers: ['Aspek', 'JFT-Basic A2 (Prometric CBT)', 'JLPT N4 / N3 (Kertas)'],
            rows: [
              ['Struktur Seksi', '4 seksi: Moji-Goi · Kaiwa-Hyougen · Choukai (Audio) · Dokkai (~50 soal, 60 menit)', '3 seksi: Moji-Goi · Bunpou-Dokkai · Choukai (total 115–140 menit)'],
              ['Batas Lulus', 'Minimal 200 / 250 poin (tidak ada nilai mati per seksi, tetapi Choukai & Kaiwa berbobot tinggi)', 'N4: 90/180 · N3: 95/180 (WAJIB lolos skor minimum 19/60 di SETIAP seksi!)'],
              ['Kunci Lulus Cepat', 'Fokus situasi hidup nyata (klinik, jadwal, papan pengumuman, percakapan sopan harian)', 'Kuasai manajemen waktu Dokkai: kerjakan Jouhou Kensaku (poster/tabel) & Tanbun dulu sebelum Choubun'],
            ],
          },
          {
            type: 'callout',
            tone: 'tip',
            heading: 'Taktik 60 Menit CBT JFT-Basic',
            text: 'Di CBT Prometric, seksi Moji-Goi dan Kaiwa dapat diselesaikan dalam 15–18 menit jika kanji & ungkapan harian sudah otomatis. Sisakan waktu lega untuk seksi Dokkai (membaca brosur/jadwal/pesan chat) dan fokus penuh saat audio Choukai diputar (audio hanya diputar 2x di JFT dan 1x di JLPT!).',
          },
        ],
      },
      {
        id: 'principles',
        heading: '3. Prinsip belajar mandiri efektif',
        blocks: [
          {
            type: 'list',
            items: [
              'Matikan Romaji sedini mungkin supaya mata langsung memproses Kana dan Kanji.',
              'Naikkan mode furigana ke >N5 lalu >N4 saat kanji dasar mulai familiar.',
              'Gunakan tombol Uji Arti (R) saat mengulang kosakata, kanji, dan contoh kalimat.',
              'Buka halaman Perbandingan (13 matriks) setiap kali dua pola terasa tertukar di soal.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'reading-strategy',
    title: 'Membaca Kalimat Panjang N3',
    subtitle: 'Cara memotong klausa relatif, harmoni subjek–predikat, konektor logika, dan gaya berita.',
    order: 5,
    levelScope: 'N4–N3',
    summary:
      'Hambatan utama di teks N3 biasanya berasal dari klausa penjelas panjang yang menempatkan kata kerja utama di paling akhir.',
    sourceBindings: [
      { slotId: 'original-docs', status: 'active' },
      { slotId: 'dijg', expectedKey: 'reading-spec', status: 'slot-ready' },
      { slotId: 'skm-n3-reading', expectedKey: 'parsing-spec', status: 'slot-ready' },
    ],
    sections: [
      {
        id: 'bracket-method',
        heading: '1. Tandai klausa modifier',
        blocks: [
          {
            type: 'paragraph',
            text: 'Jika predikat bentuk plain langsung diikuti kata benda, perlakukan blok di depannya sebagai satu kesatuan penjelas:',
          },
          {
            type: 'code-pattern',
            codeLines: [
              {
                label: 'Asli',
                jp: '昨日[きのう|N5]社長[しゃちょう|N4]から送[おく|N4]られてきた資料[しりょう|N3]をまだ確認[かくにん|N3]していない。',
              },
              {
                label: 'Dipotong',
                jp: '[昨日[きのう|N5] 社長[しゃちょう|N4]から 送[おく|N4]られてきた] 資料[しりょう|N3]を ／ まだ 確認[かくにん|N3]していない。',
                note: 'Dokumen [yang dikirim direktur kemarin] → belum saya cek.',
              },
            ],
          },
        ],
      },
      {
        id: 'connectors',
        heading: '2. Konektor logika utama',
        blocks: [
          {
            type: 'table',
            headers: ['Fungsi', 'Konektor', 'Efek Makna'],
            rows: [
              ['Kontras', 'しかし / だが / 一方[いっぽう|N3]で / のに', 'Berlawanan dengan kalimat sebelumnya'],
              ['Sebab → Akibat', 'そのため / したがって / 〜ので / 〜わけだ', 'Kesimpulan dari fakta depan'],
              ['Ringkasan', 'つまり / 要[よう|N3]するに / 実[じつ|N3]は', 'Inti pembahasan'],
              ['Penambahan', 'さらに / その上[うえ|N3] / それに', 'Argumen pendukung searah'],
            ],
          },
        ],
      },
      {
        id: 'demonstratives',
        heading: '3. Rujukan こ・そ・あ',
        blocks: [
          {
            type: 'list',
            items: [
              'それ dan その + Noun umumnya merujuk pada hal yang baru disebut di kalimat sebelumnya.',
              'これ dan この + Noun bisa merujuk ke kalimat sebelumnya atau kalimat yang segera menyusul.',
            ],
          },
        ],
      },
      {
        id: 'register-consistency',
        heading: '4. Konsistensi Register Teks',
        blocks: [
          {
            type: 'paragraph',
            text: 'Dalam bacaan dan soal rumpang N3, satu teks menjaga konsistensi gaya akhir kalimat — jangan mencampur gaya esai/artikel (だ・である) dengan gaya sopan (です・ます) di paragraf yang sama kecuali di dalam kutipan langsung.',
          },
          {
            type: 'table',
            headers: ['Gaya', 'Akhiran Khas', 'Dipakai di'],
            rows: [
              ['だ / である (Esai)', '〜だ · 〜である · 〜する · 〜ない', 'Esai opini, artikel berita, laporan, buku teks'],
              ['です / ます (Sopan)', '〜です · 〜ます · 〜でしょう', 'Email kerja, surat, pengumuman publik, blog'],
              ['敬語 (Hormat)', '〜いたします · 〜いただけますか · 〜ございます', 'Email bisnis eksternal, pemberitahuan resmi perusahaan'],
            ],
          },
        ],
      },
      {
        id: 'head-tail-harmony',
        heading: '5. Kesesuaian Awal & Akhir Kalimat (文の頭と終わり · SKM N3 第3部 1課)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Dalam soal susun kalimat dan rumpang N3, subjek di awal kalimat mengunci bentuk predikat di ujung kalimat. Memasangkan awal dan akhir yang tidak serasi adalah kesalahan paling umum:',
          },
          {
            type: 'table',
            headers: ['Awal Kalimat (Subjek)', 'Ujung Wajib (Predikat)', 'Contoh Alami'],
            rows: [
              ['理由[りゆう|N3]は / 原因[げんいん|N3]は …', '… からだ / … ためだ', '遅[おく|N4]れた 理由[りゆう|N3]は、電車[でんしゃ|N5]が 止[と|N5]まったからだ。'],
              ['夢[ゆめ|N3]は / 目標[もくひょう|N3]は / 趣味[しゅみ|N4]は …', '… ことだ (wajib nominalisasi!)', '私[わたし|N5]の 目標[もくひょう|N3]は、今年[ことし|N5] N3に 合格[ごうかく|N3]することだ。'],
              ['〜というのは …', '… ということだ / … という意味[いみ|N4]だ', '報連相[ほうれんそう|N3]というのは、報告[ほうこく|N3]・連絡[れんらく|N4]・相談[そうだん|N3]のことだ。'],
              ['もし / たとえ / いくら …', '… たら・ば / … ても', 'たとえ 失敗[しっぱい|N4]しても、あきらめない。'],
            ],
          },
        ],
      },
      {
        id: 'newspaper-style',
        heading: '6. Ciri Tata Bahasa Berita & Pengumuman Ringkas (新聞の文法)',
        blocks: [
          {
            type: 'list',
            items: [
              'Pemotongan する di tajuk berita: 「新工場建設」 berarti 新しい工場を建設する (membaca blok 4–6 kanji berurutan sebagai frasa kata benda).',
              'Bentuk sambung formal V-ます stem sebagai pengganti 〜て: 「雨が降り、風も強い」 setara 「雨が降って、風も強い」.',
              'Kutipan sumber resmi di berita: 「〜と発表した」(mengumumkan bahwa...), 「〜ことが分かった」(diketahui bahwa...), 「〜見込みだ」(diperkirakan...).',
            ],
          },
        ],
      },
    ],
  },
];

export const GUIDES: GuideEntry[] = [...CORE_GUIDES, ...WORKPLACE_GUIDES];
