import type { GrammarEntry } from './schema';

type GrammarEnrichmentFields = Pick<
  GrammarEntry,
  'registerScope' | 'formationTable' | 'illegalTraps' | 'miniDiff'
>;

/**
 * 3-layer anatomy enrichment (Formation Table · Illegal Traps · Mini-Diff)
 * across all N5–N3 grammar entries, distilling high-yield boundaries from
 * DBJG, DIJG, and Shin Kanzen Master N3.
 */
export const GRAMMAR_ENRICHMENT: Record<string, GrammarEnrichmentFields> = {
  // ===== PARTICLES =====
  'wa-particle': {
    formationTable: [
      { type: 'Topik baru', rule: 'N + は (menggantikan が dan を)' },
      { type: 'Kombinasi', rule: 'に/で/から/まで + は (には · では · からは)' },
      { type: 'Kontras', rule: 'A は 〜 が、B は 〜' },
    ],
  },
  'ga-particle': {
    formationTable: [
      { type: 'Subjek fokus', rule: 'N + が + V / Adj (info baru di kiri が)' },
      { type: 'Suka / Bisa', rule: 'N + が + 好[す]きだ · 分[わ]かる · できる · ある/いる' },
      { type: 'Anak kalimat', rule: '[N + が + V] + Noun (klausa relatif)' },
    ],
    illegalTraps: [
      { wrong: '誰[だれ]は来[き]ましたか。', right: '誰[だれ]が来[き]ましたか。', why: 'Kata tanya subjek (誰, 何, どれ) tidak bisa memakai は — wajib pakai が.' },
      { wrong: '私[わたし]は日本語[にほんご]を分[わ]かります。', right: '私[わたし]は日本語[にほんご]が分[わ]かります。', why: '分かる, できる, 好き, 欲しい menandai objeknya dengan が, bukan を.' },
    ],
    miniDiff: [
      { pattern: 'が', diff: 'Menyorot info baru / jawaban pertanyaan / objek 好き・分かる' },
      { pattern: 'は', targetId: 'wa-particle', targetKind: 'grammar', diff: 'Menetapkan topik pembicaraan atau mengontraskan dua hal' },
      { pattern: 'Diff Lengkap は vs が', targetId: 'wa-vs-ga', targetKind: 'pitfall', diff: 'Tabel 5 aturan tegas pemilihannya' },
    ],
  },
  'o-particle': {
    formationTable: [
      { type: 'Objek langsung', rule: 'N + を + 他動詞 (本[ほん]を読[よ]む)' },
      { type: 'Jalur / Lintas', rule: '場所 + を + 歩[ある]く · 渡[わた]る · 飛[と]ぶ' },
      { type: 'Titik keluar', rule: '場所 + を + 出[で]る · 降[お]りる · 卒業[そつぎょう]する' },
    ],
    illegalTraps: [
      { wrong: 'バスから降[お]ります / 部屋[へや]から出[で]ます (kurang idiomatis)', right: 'バスを降[お]ります / 部屋[へや]を出[で]ます。', why: '降りる dan 出る memakai を untuk menandai ruang/kendaraan yang ditinggalkan.' },
      { wrong: '公園[こうえん]で散歩[さんぽ]します (bisa, tapi beda fokus)', right: '公園[こうえん]を散歩[さんぽ]します。', why: 'を + kata kerja gerak (歩く, 走る, 渡る) menandai jalur lintasan yang dilalui.' },
    ],
    miniDiff: [
      { pattern: 'N + を', diff: 'Objek langsung, jalur gerak, atau titik yang ditinggalkan' },
      { pattern: 'N + が', targetId: 'ga-particle', targetKind: 'grammar', diff: 'Objek verba keadaan/potensi (分かる, 見える, 聞こえる, できる)' },
      { pattern: 'N + に', targetId: 'ni-particle', targetKind: 'grammar', diff: 'Titik tujuan akhir atau sasaran masuk (乗る, 入る)' },
    ],
  },
  'ni-particle': {
    formationTable: [
      { type: 'Waktu spesifik', rule: '7時[じ] に · 月曜日[げつようび] に (tanpa に untuk 今日/毎日)' },
      { type: 'Lokasi keberadaan', rule: '部屋[へや] に ある / いる · 東京[とうきょう] に 住[す]む' },
      { type: 'Tujuan & Penerima', rule: '駅[えき] に 着[つ]く · 友達[ともだち] に あげる' },
    ],
    illegalTraps: [
      { wrong: '明日[あした]に会[あ]いましょう。', right: '明日[あした]会[あ]いましょう。', why: 'Waktu relatif (今日, 明日, 昨日, 毎日, 来週) TIDAK memakai partikel に.' },
      { wrong: '図書館[としょかん]に勉強[べんきょう]します。', right: '図書館[としょかん]で勉強[べんきょう]します。', why: 'Lokasi berlangsungnya aksi aktif (勉強する, 食べる) memakai で, bukan に.' },
    ],
    miniDiff: [
      { pattern: 'に', diff: 'Titik statis (keberadaan, waktu pasti, tujuan akhir, penerima)' },
      { pattern: 'で', targetId: 'de-particle', targetKind: 'grammar', diff: 'Lokasi aksi aktif, alat/sarana, bahan, batas harga/waktu' },
      { pattern: 'Diff Lengkap に vs で', targetId: 'ni-vs-de', targetKind: 'pitfall', diff: 'Perbandingan lengkap dengan kasus jebakan' },
    ],
  },
  'de-particle': {
    formationTable: [
      { type: 'Lokasi aksi', rule: 'カフェ で 仕事[しごと]をする' },
      { type: 'Alat / Bahasa', rule: '電車[でんしゃ] で 行[い]く · 日本語[にほんご] で 話[はな]す' },
      { type: 'Batas / Sebab', rule: '30分[ぷん] で 終[お]わる · 風邪[かぜ] で 休[やす]む' },
    ],
    illegalTraps: [
      { wrong: '東京[とうきょう]で住[す]んでいます。', right: '東京[とうきょう]に住[す]んでいます。', why: '住む (tinggal menetap) dan いる/ある memakai に karena bersifat eksistensi statis.' },
      { wrong: '英語[えいご]に話[はな]しましょう。', right: '英語[えいご]で話[はな]しましょう。', why: 'Bahasa atau media komunikasi adalah alat/sarana → wajib memakai で.' },
    ],
    miniDiff: [
      { pattern: 'で', diff: 'Panggung tempat aksi berlangsung, alat/bahasa, penyebab singkat' },
      { pattern: 'に', targetId: 'ni-particle', targetKind: 'grammar', diff: 'Lokasi keberadaan statis dan titik mendarat aksi' },
      { pattern: 'から', targetId: 'basic-particles-pack', targetKind: 'grammar', diff: 'Bahan yang wujudnya berubah total (米から酒を作る)' },
    ],
  },
  'no-particle': {
    formationTable: [
      { type: 'Penghubung N', rule: 'N1 + の + N2 (kepemilikan, kategori, isi)' },
      { type: 'Pronomina "yang"', rule: '赤[あか]い の (yang merah) · 私[わたし] の (milik saya)' },
      { type: 'Nominalisasi', rule: 'V-辞書形 + の + が好[す]きだ / を忘[わす]れた' },
    ],
    illegalTraps: [
      { wrong: '私[わたし]のの傘[かさ]です。', right: '私[わたし]の傘[かさ]です / 私[わたし]のです。', why: 'Jangan pernah menggandakan の menjadi *のの.' },
      { wrong: '日本語[にほんご]を話[はな]すことは難[むずか]しい vs 彼[かれ]が来[く]るのを待[ま]っている', right: 'Aksi konkret/indra (見[み]る, 聞[き]く, 待[ま]つ, 手伝[てつだ]う) pakai の; definisi/aturan (ことだ, ことができる) pakai こと.', why: 'の dan こと tidak selalu bisa saling ganti — ingat pasangan verba indra (の) vs definisi (こと).' },
    ],
    miniDiff: [
      { pattern: 'V + の (nominalisasi)', diff: 'Aksi konkret yang langsung dirasakan (見る, 聞く, 待つ, 忘れる)' },
      { pattern: 'V + こと (nominalisasi)', targetId: 'potential-koto', targetKind: 'grammar', diff: 'Konsep abstrak, kemampuan (ことができる), dan pengalaman (ことがある)' },
      { pattern: '〜という N', targetId: 'noun-modifiers-n3', targetKind: 'grammar', diff: 'Menyambung isi berita/kalimat utuh ke noun (bukan *の)' },
    ],
  },
  'basic-particles-pack': {
    formationTable: [
      { type: 'も (juga)', rule: 'N + も (menggantikan は/が/を; にも · でも)' },
      { type: 'と / や (dan)', rule: 'A と B (lengkap) · A や B など (contoh sebagian)' },
      { type: 'から / まで', rule: '9時[じ] から 5時[じ] まで (titik awal → batas akhir)' },
    ],
    illegalTraps: [
      { wrong: '田中[たなか]さんもが来[き]ました。', right: '田中[たなか]さんも来[き]ました。', why: 'も menggantikan は, が, dan を secara langsung (bukan *もが atau *がも).' },
      { wrong: '東京[とうきょう]から大阪[おおさか]へまで行[い]きます。', right: '東京[とうきょう]から大阪[おおさか]まで行[い]きます。', why: 'から dan まで langsung berpasangan tanpa perlu menyisipkan へ di depan まで.' },
    ],
    miniDiff: [
      { pattern: 'A と B', diff: 'Daftar lengkap (hanya A dan B)' },
      { pattern: 'A や B (など)', diff: 'Daftar contoh sebagian (A, B, dan lain-lain)' },
      { pattern: '〜しか〜ない / 〜だけ', targetId: 'shika-dake', targetKind: 'grammar', diff: 'Pembatasan kuantitas/ruang lingkup ("hanya")' },
    ],
  },
  'shika-dake': {
    formationTable: [
      { type: 'だけ (netral)', rule: 'N / Jumlah + だけ + Positif atau Negatif' },
      { type: 'しか (kurang)', rule: 'N / Jumlah + しか + WAJIB Negatif (〜ない / 〜ません)' },
      { type: 'Dengan partikel', rule: 'は/が/を hilang sebelum しか · にしか · でしか' },
    ],
    miniDiff: [
      { pattern: '〜だけ', diff: 'Netral: "hanya segitu" (bisa positif maupun negatif)' },
      { pattern: '〜しか〜ない', diff: 'Subjektif kurang/mepet: "cuma segini doang"' },
      { pattern: '〜ばかり', targetId: 'tokoro-bakari', targetKind: 'grammar', diff: '"Melulu / isinya cuma itu terus" (sering bernada keluhan)' },
    ],
  },
  'role-markers-n3': {
    registerScope: 'written',
    formationTable: [
      { type: 'について', rule: 'N + について (topik: "tentang / mengenai")' },
      { type: 'にとって', rule: 'Orang/Pihak + にとって (sudut pandang: "bagi...")' },
      { type: 'として', rule: 'Peran/Status + として (kapasitas: "sebagai...")' },
      { type: 'によって', rule: 'N + によって (sebab / cara / tergantung / agen pasif)' },
    ],
    illegalTraps: [
      { wrong: '私[わたし]について、この仕事[しごと]は大変[たいへん]です。', right: '私[わたし]にとって、この仕事[しごと]は大変[たいへん]です。', why: 'Sudut pandang/penilaian pribadi memakai にとって ("bagi saya"), bukan について ("tentang saya").' },
      { wrong: '日本[にほん]の文化[ぶんか]について調[しら]べたの結果[けっか]。', right: '日本[にほん]の文化[ぶんか]についてのレポート。', why: 'Saat memodifikasi noun: についての N, にとっての N, としての N, による N (bukan *によっての).' },
    ],
    miniDiff: [
      { pattern: '〜について', diff: 'Topik bahasan/riset ("tentang X")' },
      { pattern: '〜にとって', diff: 'Sudut pandang subjek penilai ("bagi X, hal ini penting")' },
      { pattern: '〜として', diff: 'Status/peran resmi ("sebagai X")' },
      { pattern: '〜によって', diff: 'Penyebab, metode, variasi ("tergantung X"), atau pelaku pasif' },
    ],
  },

  // ===== ASPECT & TIME =====
  'te-iru': {
    formationTable: [
      { type: 'Aksi berlangsung', rule: 'V-aksi (食[た]べる・読[よ]む) + ている = sedang...' },
      { type: 'Hasil keadaan', rule: 'V-ubah (結婚[けっこん]する・知[し]る・開[あ]く) + ている = dalam keadaan...' },
      { type: 'Kebiasaan', rule: '毎日[まいにち] + V-ている = rutin melakukan...' },
    ],
    illegalTraps: [
      { wrong: '田中[たなか]さんを知[し]ります。', right: '田中[たなか]さんを知[し]っています。', why: '知る adalah verba instan ("mulai tahu") → "tahu/kenal sekarang" wajib 知っている (negatifnya: 知らない, bukan *知っていない).' },
      { wrong: 'もう食[た]べましたか？ — いいえ、まだ食[た]べませんでした。', right: 'いいえ、まだ食[た]べていません。', why: 'Jawaban "belum" untuk もう〜た wajib memakai まだ〜ていない (keadaan belum terjadi hingga sekarang).' },
    ],
    miniDiff: [
      { pattern: 'V-ている', diff: 'Sedang berlangsung, kebiasaan, atau hasil keadaan alami' },
      { pattern: 'V-てある', targetId: 'te-aru-oku', targetKind: 'grammar', diff: 'Hasil keadaan yang SENGAJA disiapkan seseorang sebelumnya' },
      { pattern: 'V-てくる / ていく', targetId: 'te-kuru-iku', targetKind: 'grammar', diff: 'Perubahan bertahap dari dulu ke kini (てくる) atau kini ke depan (ていく)' },
    ],
  },
  'ta-koto-ga-aru': {
    formationTable: [
      { type: 'Pengalaman', rule: 'V-た + ことがある (pernah) / ことがない (belum pernah)' },
      { type: 'Kadang-kadang', rule: 'V-辞書形 / V-ない + ことがある ("ada kalanya...")' },
    ],
    illegalTraps: [
      { wrong: '昨日[きのう]ラーメンを食[た]べたことがあります。', right: '昨日[きのう]ラーメンを食[た]べました。', why: '〜たことがある menanyakan pengalaman hidup umum, BUKAN kejadian spesifik kemarin.' },
    ],
    miniDiff: [
      { pattern: 'V-た + ことがある', diff: 'Pengalaman hidup ("pernah melakukan...")' },
      { pattern: 'V-る / V-ない + ことがある', diff: 'Frekuensi sesekali ("ada kalanya / kadang-kadang...")' },
      { pattern: 'V-た (lampau biasa)', diff: 'Kejadian faktual pada waktu tertentu di masa lalu' },
    ],
  },
  'nagara-time': {
    formationTable: [
      { type: '〜ながら', rule: 'V1-stem + ながら + V2 (aksi utama di V2)' },
      { type: '〜前に', rule: 'V-辞書形 / N の + 前[まえ]に (selalu V-る, walau lampau!)' },
      { type: '〜あとで', rule: 'V-た / N の + あとで (selalu V-た!)' },
    ],
    illegalTraps: [
      { wrong: '日本[にほん]へ行[い]った前[まえ]に日本語[にほんご]を勉強[べんきょう]しました。', right: '日本[にほん]へ行[い]く前[まえ]に日本語[にほんご]を勉強[べんきょう]しました。', why: 'Di depan 前に SELALU memakai bentuk kamus (V-辞書形), meskipun kalimat utamanya lampau.' },
      { wrong: '音楽[おんがく]を聞[き]きながら、彼[かれ]は寝[ね]て、私[わたし]は本[ほん]を読[よ]んだ。', right: '音楽[おんがく]を聞[き]きながら本[ほん]を読[よ]んだ。', why: 'Subjek V1 dan V2 pada 〜ながら WAJIB orang yang sama.' },
    ],
    miniDiff: [
      { pattern: 'V-stem + ながら', diff: 'Dua aksi bersamaan oleh 1 orang (V2 = aksi utama)' },
      { pattern: 'V-辞書形 + 前に', diff: 'Sebelum melakukan V1' },
      { pattern: 'V-てから / V-たあとで', targetId: 'sequence-tari', targetKind: 'grammar', diff: 'Setelah selesai melakukan V1' },
    ],
  },
  'sequence-tari': {
    formationTable: [
      { type: 'Urutan tegas', rule: 'V1-て + から + V2 (selesai V1 dulu baru V2)' },
      { type: 'Daftar contoh', rule: 'V1-た + り、V2-た + りする (kala di する)' },
      { type: 'Tanpa aksi', rule: 'V1-ない + で + V2 (melakukan V2 tanpa V1)' },
    ],
    miniDiff: [
      { pattern: 'V1-てから V2', diff: 'Urutan kronologis tegas ("setelah selesai V1, baru V2")' },
      { pattern: 'V-ないで', diff: 'Tanpa melakukan V1 (cara/kondisi)' },
      { pattern: 'V-なくて', targetId: 'kara-vs-node', targetKind: 'grammar', diff: 'Menyatakan sebab ("karena tidak V1...")' },
    ],
  },
  'toki-clause': {
    illegalTraps: [
      { wrong: '日本[にほん]へ行[い]ったとき、お土産[みやげ]を買[か]った (jika maksudnya beli di negara asal sebelum berangkat)', right: '日本[にほん]へ行[い]くとき、お土産[みやげ]を買[か]った。', why: 'V-る とき = sebelum/dalam perjalanan menuju V; V-た とき = sesudah V selesai.' },
    ],
    miniDiff: [
      { pattern: 'V-る とき vs V-た とき', diff: 'Titik waktu relatif (sebelum vs sesudah aksi anak kalimat)' },
      { pattern: '〜うちに', targetId: 'uchi-ni', targetKind: 'grammar', diff: 'Jendela waktu sebelum kondisi berubah ("selagi masih...")' },
      { pattern: '〜たびに', targetId: 'tabi-ni', targetKind: 'grammar', diff: 'Setiap kali X terjadi, Y selalu ikut terjadi' },
    ],
  },
  'te-aru-oku': {
    formationTable: [
      { type: '〜てある', rule: 'N が + 他動詞-てある (hasil yang sengaja disiapkan)' },
      { type: '〜ておく', rule: 'N を + V-ておく (melakukan persiapan lebih dulu; lisan: 〜とく)' },
    ],
    illegalTraps: [
      { wrong: '窓[まど]を開[あ]いてあります。', right: '窓[まど]が開[あ]けてあります。', why: '〜てある dipasangkan dengan verba TRANSITIF (他動詞: 開ける, 並べる, 書く), bukan intransitif (開く).' },
    ],
    miniDiff: [
      { pattern: '〜てある', diff: 'Melihat hasil keadaan yang sudah sengaja disiapkan orang lain' },
      { pattern: '〜ておく', diff: 'Tindakan proaktif menyiapkan sesuatu untuk kebutuhan nanti' },
      { pattern: '〜ている', targetId: 'te-iru', targetKind: 'grammar', diff: 'Keadaan objektif tanpa menekankan niat penyedia' },
    ],
  },
  'te-shimau': {
    formationTable: [
      { type: 'Standar', rule: 'V-て + しまう (lampau: てしまった)' },
      { type: 'Lisan kasual', rule: '〜てしまう → 〜ちゃう · 〜でしまう → 〜じゃう' },
    ],
    illegalTraps: [
      { wrong: '電車[でんしゃ]に財布[さいふ]を忘[わす]れていました。(jika maksudnya baru sadar ketinggalan & menyesal)', right: '電車[でんしゃ]に財布[さいふ]を忘[わす]れてしまった。', why: '〜てしまう menangkap nuansa ketidaksengajaan / penyesalan secara alami.' },
    ],
    miniDiff: [
      { pattern: '〜てしまう (tuntas)', diff: 'Menyelesaikan 100% sampai habis (本を全部読んでしまった)' },
      { pattern: '〜てしまう (sesal)', diff: 'Kejadian tak disengaja / disesali (鍵をなくしてしまった)' },
      { pattern: '〜ておく', targetId: 'te-aru-oku', targetKind: 'grammar', diff: 'Sengaja dilakukan duluan sebagai persiapan' },
    ],
  },
  'te-kuru-iku': {
    formationTable: [
      { type: 'Arah fisik', rule: 'V-てくる (mendekat ke pembicara) · V-ていく (menjauh)' },
      { type: 'Perubahan waktu', rule: 'V-てきた (dulu → kini) · V-ていく (kini → masa depan)' },
      { type: 'Mulai muncul', rule: '雨[あめ]が降[ふ]ってきた (mulai turun hujan)' },
    ],
    illegalTraps: [
      { wrong: 'これから日本語[にほんご]の勉強[べんきょう]を続[つづ]けてきました。', right: 'これから日本語[にほんご]の勉強[べんきょう]を続[つづ]けていきます。', why: 'Arah ke masa depan (これから) memakai 〜ていく; rentang dari masa lalu ke kini (これまで) memakai 〜てきた.' },
    ],
    miniDiff: [
      { pattern: '〜てくる / 〜てきた', diff: 'Mendekat ke sini, mulai terjadi, atau tren dari dulu sampai sekarang' },
      { pattern: '〜ていく', diff: 'Menjauh dari sini, atau tren berlanjut ke masa depan' },
      { pattern: '〜になる', targetId: 'naru-suru-change', targetKind: 'grammar', diff: 'Perubahan status tunggal tanpa menekankan lintasan waktu' },
    ],
  },
  'naru-suru-change': {
    illegalTraps: [
      { wrong: '静[しず]かくになりました / 安[やす]いにしました。', right: '静[しず]かになりました / 安[やす]くしました。', why: 'い-Adj berubah menjadi 〜く (安く), sedangkan な-Adj dan Noun memakai 〜に (静かに, 医者に).' },
    ],
    miniDiff: [
      { pattern: '〜く / に なる', diff: 'Perubahan kondisi alami/otomatis ("menjadi...")' },
      { pattern: '〜く / に する', diff: 'Perubahan yang disengaja atau memilih menu/opsi' },
      { pattern: '〜ようになる / ようにする', targetId: 'you-ni-suru-naru', targetKind: 'grammar', diff: 'Padanan khusus untuk kata kerja (perubahan kemampuan & usaha kebiasaan)' },
    ],
  },
  'uchi-ni': {
    formationTable: [
      { type: 'Verb', rule: 'V-辞書形 / V-ている / V-ない + うちに' },
      { type: 'い-Adj / な-Adj / N', rule: '温[あたた]かい うちに · 元気[げんき]な うちに · 学生[がくせい]の うちに' },
    ],
    illegalTraps: [
      { wrong: '日本[にほん]にいるうちに、毎日[まいにち]電車[でんしゃ]に乗[の]った。(fakta biasa tanpa urgensi)', right: '日本[にほん]にいる間[あいだ]に、いろいろな場所[ばしょ]へ行[い]った。', why: 'Jika tidak ada urgensi "sebelum jendela waktu habis" atau perubahan tak sadar, pakai 〜間に.' },
    ],
    miniDiff: [
      { pattern: '〜うちに', diff: 'Ada urgensi ("selagi masih...") atau perubahan tak disadari di tengah aksi' },
      { pattern: '〜間(に)', diff: 'Rentang waktu netral selama kondisi berlangsung' },
      { pattern: '〜とき', targetId: 'toki-clause', targetKind: 'grammar', diff: 'Titik waktu umum ("ketika...")' },
    ],
  },
  'ni-tsurete': {
    registerScope: 'written',
    formationTable: [
      { type: 'Verb', rule: 'V-辞書形 + につれて / にしたがって' },
      { type: 'Noun (perubahan)', rule: '年齢[ねんれい] / 経済[けいざい]の発展[はってん] + につれて / にしたがって' },
    ],
    illegalTraps: [
      { wrong: '雨[あめ]が降[ふ]るにつれて、傘[かさ]をさした。', right: '雨[あめ]が強[つよ]くなるにつれて、風[かぜ]も強[つよ]くなった。', why: 'Klausa belakang 〜につれて WAJIB berupa perubahan bertahap yang ikut berubah (bukan keputusan/aksi kehendak tiba-tiba).' },
    ],
    miniDiff: [
      { pattern: '〜につれて', diff: 'Perubahan searah bertahap (A berubah → B ikut berubah)' },
      { pattern: '〜にしたがって', diff: 'Sedikit lebih formal; bisa juga berarti "mengikuti aturan/petunjuk"' },
      { pattern: '〜ば〜ほど', targetId: 'degree-hodo-kurai', targetKind: 'grammar', diff: 'Menekankan perbandingan proporsional ("semakin X, semakin Y")' },
    ],
  },
  'tokoro-bakari': {
    formationTable: [
      { type: '〜ところだ', rule: 'V-る ところ (baru mau) · V-ている ところ (sedang) · V-た ところ (baru detik lalu)' },
      { type: '〜たばかりだ', rule: 'V-た + ばかりだ (terasa baru saja secara subjektif)' },
      { type: 'N / V-て + ばかり', rule: 'ゲーム ばかりしている (main game melulu)' },
    ],
    illegalTraps: [
      { wrong: '先月[せんげつ]日本[にほん]へ来[き]たところだ。', right: '先月[せんげつ]日本[にほん]へ来[き]たばかりだ。', why: '〜たところだ hanya untuk hitungan detik/menit lalu; untuk minggu/bulan lalu yang masih terasa baru, pakai 〜たばかりだ.' },
    ],
    miniDiff: [
      { pattern: '〜たところだ', diff: 'Objektif baru selesai beberapa detik/menit yang lalu' },
      { pattern: '〜たばかりだ', diff: 'Subjektif masih terasa baru (bisa minggu/bulan lalu)' },
      { pattern: '〜ばかり (melulu)', diff: 'Pengulangan terus-menerus satu hal saja' },
    ],
  },
  'tabi-ni': {
    formationTable: [
      { type: 'Verb', rule: 'V-辞書形 + たびに (bukan *V-た たびに)' },
      { type: 'Noun', rule: 'N + の + たびに (旅行[りょこう]のたびに)' },
    ],
    illegalTraps: [
      { wrong: 'この曲[きょく]を聞[き]いたたびに昔[むかし]を思[おも]い出[だ]す。', right: 'この曲[きょく]を聞[き]くたびに昔[むかし]を思[おも]い出[だ]す。', why: 'Di depan たびに WAJIB memakai V-辞書形 (聞く), bukan bentuk lampau *聞いた.' },
    ],
    miniDiff: [
      { pattern: '〜たびに', diff: 'Setiap kali peristiwa X berulang, Y selalu ikut muncul' },
      { pattern: '〜と (kebiasaan)', targetId: 'to-cond', targetKind: 'grammar', diff: 'Pola konsekuensi otomatis lebih umum (termasuk rutinitas harian biasa)' },
      { pattern: '〜とき', targetId: 'toki-clause', targetKind: 'grammar', diff: 'Menunjuk satu kejadian waktu tertentu, bukan pola berulang' },
    ],
  },
  'te-kara-denaito': {
    formationTable: [
      { type: 'Standar', rule: 'V-て + からでないと / からでなければ + [Negatif / Sulit]' },
    ],
    illegalTraps: [
      { wrong: '宿題[しゅくだい]が終[お]わってからでないと、すぐ遊[あそ]べます。', right: '宿題[しゅくだい]が終[お]わってからでないと、遊[あそ]べない。', why: 'Klausa belakang 〜てからでないと WAJIB bernada negatif (tidak bisa, tidak tahu, tidak boleh).' },
    ],
    miniDiff: [
      { pattern: '〜てからでないと', diff: 'Syarat mutlak urutan ("sebelum X tuntas, Y mustahil/tidak bisa")' },
      { pattern: '〜てから', targetId: 'sequence-tari', targetKind: 'grammar', diff: 'Urutan kronologis positif biasa ("setelah X, lalu Y")' },
      { pattern: '〜さえ〜ば', targetId: 'sae-ba', targetKind: 'grammar', diff: 'Syarat minimum tunggal ("asal ada X saja, sudah cukup")' },
    ],
  },
  'tsuide-ni': {
    formationTable: [
      { type: 'Verb', rule: 'V-辞書形 / V-た + ついでに (saat sekalian...)' },
      { type: 'Noun', rule: 'N + の + ついでに (買[か]い物[もの]のついでに)' },
    ],
    illegalTraps: [
      { wrong: '郵便局[ゆうびんきょく]へ行[い]くついでに、仕事[しごと]へ行[い]きます。(jika kerja adalah tujuan utama)', right: '仕事[しごと]へ行[い]くついでに、郵便局[ゆうびんきょく]へ寄[よ]ります。', why: 'Aksi UTAMA wajib ditaruh di depan ついでに; aksi SAMPINGAN ("sekalian") di klausa belakang.' },
    ],
    miniDiff: [
      { pattern: '〜ついでに', diff: 'Aksi utama di depan → aksi bonus kecil ("sekalian") di belakang' },
      { pattern: '〜ながら', targetId: 'nagara-time', targetKind: 'grammar', diff: 'Dua aksi benar-benar berlangsung serentak detik yang sama' },
      { pattern: '〜かわりに', targetId: 'kawari-ni', targetKind: 'grammar', diff: 'Pengganti / tukar-menukar ("sebagai gantinya"), bukan sekalian' },
    ],
  },
  'toori-da': {
    formationTable: [
      { type: 'Verb', rule: 'V-辞書形 / V-た + とおり(に) / とおりだ' },
      { type: 'Noun + の', rule: '予定[よてい] の とおり(に)' },
      { type: 'Noun langsung', rule: '予定[よてい] どおり(に) (rendaku と→ど!)' },
    ],
    illegalTraps: [
      { wrong: '予定[よてい]のどおりに進[すす]んだ。', right: '予定[よてい]のとおりに進[すす]んだ / 予定[よてい]どおりに進[すす]んだ。', why: 'Jika memakai の → とおり; jika langsung menempel ke Noun tanpa の → どおり.' },
    ],
    miniDiff: [
      { pattern: '〜とおりに / 〜どおり', diff: 'Persis mengikuti acuan/dugaan/instruksi ("sesuai...")' },
      { pattern: '〜ように', targetId: 'tame-ni-you-ni', targetKind: 'grammar', diff: 'Meniru cara/kemiripan secara lebih umum atau tujuan' },
    ],
  },

  // ===== DEONTIC & ABILITY =====
  'tai-tagaru': {
    formationTable: [
      { type: 'Ingin melakukan', rule: 'V-stem + たい (konjugasi seperti い-Adj: たくない・たかった)' },
      { type: 'Ingin benda', rule: 'N + が + 欲[ほ]しい (orang pertama)' },
      { type: 'Orang ketiga', rule: 'V-stem + たがっている · N + を + 欲[ほ]しがっている' },
    ],
    illegalTraps: [
      { wrong: '彼[かれ]は日本[にほん]へ行[い]きたいです。(kalimat pernyataan polos)', right: '彼[かれ]は日本[にほん]へ行[い]きたがっている / 行[い]きたいと言[い]っている。', why: '〜たい dan 欲しい hanya untuk perasaan diri sendiri (atau pertanyaan ke lawan bicara). Untuk orang ketiga pakai 〜たがっている atau 〜と言っている.' },
    ],
    miniDiff: [
      { pattern: 'V-stem + たい / N が欲しい', diff: 'Keinginan pribadi pembicara ("saya ingin...")' },
      { pattern: '〜たがっている', diff: 'Tanda keinginan orang ketiga yang terlihat dari sikapnya' },
      { pattern: '〜ようと思う / つもりだ', targetId: 'plan-intention', targetKind: 'grammar', diff: 'Sudah meningkat dari sekadar ingin menjadi niat/rencana' },
    ],
  },
  'potential-koto': {
    formationTable: [
      { type: 'Godan', rule: 'u → eru (書[か]く → 書[か]ける · 話[はな]す → 話[はな]せる)' },
      { type: 'Ichidan', rule: 'る → られる (食[た]べる → 食[た]べられる · lisan: 食べれる)' },
      { type: 'Irreguler / Formal', rule: 'する → できる · 来[く]る → 来[こ]られる · V-辞書形 + ことができる' },
    ],
    illegalTraps: [
      { wrong: '日本語[にほんご]を話[はな]せます。(kurang baku)', right: '日本語[にほんご]が話[はな]せます。', why: 'Bentuk potensial lebih idiomatis menandai objek dengan が daripada を.' },
      { wrong: 'ここできれいな山[やま]を見[み]られます。(pemandangan alami langsung terlihat)', right: 'ここできれいな山[やま]が見[み]えます。', why: 'Bedakan 見える/聞こえる (terlihat/terdengar alami oleh indra) vs 見られる/聞ける (kesempatan/fasilitas untuk menonton/mendengar).' },
    ],
    miniDiff: [
      { pattern: 'Bentuk Potensial (〜える/られる)', diff: 'Bisa/mampu secara ringkas (lisan & tulisan)' },
      { pattern: 'V-辞書形 + ことができる', diff: 'Sedikit lebih formal/resmi (pengumuman, manual, esai)' },
      { pattern: '〜ていい (izin)', targetId: 'permission-prohibition', targetKind: 'grammar', diff: '"Boleh" (izin aturan), bukan "bisa" (kemampuan)' },
    ],
  },
  'permission-prohibition': {
    formationTable: [
      { type: 'Izin ("boleh")', rule: 'V-て + もいい (sopan: てもいいですか / てもかまいません)' },
      { type: 'Larangan ("dilarang")', rule: 'V-て + はいけない (lisan: 〜ちゃだめ / 〜てはだめ)' },
    ],
    illegalTraps: [
      { wrong: 'ここに座[すわ]ってはいけないですか？ (jika maksudnya minta izin)', right: 'ここに座[すわ]ってもいいですか？', why: 'Untuk meminta izin selalu pakai 〜てもいいですか; 〜てはいけない dipakai untuk melarang.' },
    ],
    miniDiff: [
      { pattern: '〜てもいい', diff: 'Memberi atau meminta izin ("boleh...")' },
      { pattern: '〜てはいけない', diff: 'Larangan tegas ("tidak boleh...")' },
      { pattern: '〜なくてもいい', targetId: 'obligation-noneed', targetKind: 'grammar', diff: 'Bukan larangan, melainkan "tidak perlu / tidak wajib"' },
    ],
  },
  'obligation-noneed': {
    formationTable: [
      { type: 'Wajib (baku)', rule: 'V-ない(buang い) + ければならない / ければいけない' },
      { type: 'Wajib (lisan)', rule: '〜なきゃ (い → ゃ) · 〜ないと (行[い]かないと)' },
      { type: 'Tidak perlu', rule: 'V-ない(buang い) + くてもいい ("tidak usah...")' },
    ],
    illegalTraps: [
      { wrong: '明日[あした]は休[やす]みだから、早[はや]く起[お]きてはいけません。', right: '明日[あした]は休[やす]みだから、早[はや]く起[お]きなくてもいいです。', why: '"Tidak perlu bangun pagi" = 起きなくてもいい, BUKAN 起きなくてはいけない (wajib) atau 起きてはいけない (dilarang)!' },
    ],
    miniDiff: [
      { pattern: '〜なければならない', diff: 'Kewajiban dari aturan/keadaan ("harus...")' },
      { pattern: '〜なくてもいい', diff: 'Bebas kewajiban ("tidak perlu...")' },
      { pattern: 'Diff: Larangan vs Tidak Perlu', targetId: 'deontic-traps', targetKind: 'pitfall', diff: 'Tabel anti-tertukar 4 pola deontik inti' },
    ],
  },
  'request-invite': {
    formationTable: [
      { type: 'Permintaan sopan', rule: 'V-て + ください (halus lagi: ていただけますか)' },
      { type: 'Ajakan sopan', rule: 'V-ませんか ("maukah kita...?" — memberi ruang menolak)' },
      { type: 'Ayo / Mari', rule: 'V-ましょう ("ayo!" / menawarkan: 持ちましょうか)' },
    ],
  },
  'koto-ni-suru-naru': {
    formationTable: [
      { type: 'Keputusan sendiri', rule: 'V-辞書形 / V-ない + ことにする (rutin: ことにしている)' },
      { type: 'Keputusan luar', rule: 'V-辞書形 / V-ない + ことになる (aturan berlaku: ことになっている)' },
    ],
    illegalTraps: [
      { wrong: '来月[らいげつ]転勤[てんきん]することにしました。(jika keputusan kantor, bukan keinginan sendiri)', right: '来月[らいげつ]転勤[てんきん]することになりました。', why: 'Keputusan perusahaan/aturan eksternal memakai 〜ことになる (dan terdengar lebih rendah hati daripada 〜ことにする).' },
    ],
    miniDiff: [
      { pattern: '〜ことにする / している', diff: 'Keputusan sadar & aturan pribadi yang kita tetapkan sendiri' },
      { pattern: '〜ことになる / なっている', diff: 'Keputusan eksternal, hasil rapat, atau aturan resmi yang berlaku' },
      { pattern: '〜ようにする / なる', targetId: 'you-ni-suru-naru', targetKind: 'grammar', diff: 'Usaha bertahap (ようにする) & perubahan kemampuan (ようになる)' },
    ],
  },
  'you-ni-suru-naru': {
    formationTable: [
      { type: 'Usaha kebiasaan', rule: 'V-辞書形 / V-ない + ようにする / ようにしている' },
      { type: 'Perubahan kemampuan', rule: 'V-potensial / V-ない + ようになる ("jadi bisa / jadi tidak...")' },
    ],
    illegalTraps: [
      { wrong: '毎日[まいにち]漢字[かんじ]を覚[おぼ]えるようになった。(jika maksudnya berusaha membiasakan diri)', right: '毎日[まいにち]漢字[かんじ]を覚[おぼ]えるようにしている。', why: 'Usaha/kebiasaan yang diupayakan secara sadar memakai 〜ようにしている, bukan 〜ようになった.' },
    ],
    miniDiff: [
      { pattern: '〜ようにする / している', diff: 'Berusaha membiasakan/menjaga perilaku ("usahakan agar...")' },
      { pattern: '〜ようになる', diff: 'Perubahan keadaan/kemampuan dari tadinya belum → sekarang jadi bisa' },
      { pattern: '〜ことにする / なる', targetId: 'koto-ni-suru-naru', targetKind: 'grammar', diff: 'Fokus pada keputusan tegas (bukan usaha bertahap)' },
    ],
  },
  'plan-intention': {
    formationTable: [
      { type: 'Niat pribadi', rule: 'V-volitional (行[い]こう・食[た]べよう) + と思[おも]う / 思[おも]っている' },
      { type: 'Tekad / Rencana', rule: 'V-辞書形 / V-ない + つもりだ' },
      { type: 'Jadwal resmi', rule: 'V-辞書形 / N の + 予定[よてい]だ' },
    ],
    illegalTraps: [
      { wrong: '明日[あした]の会議[かいぎ]は3時[じ]に始[はじ]まるつもりです。', right: '明日[あした]の会議[かいぎ]は3時[じ]に始[はじ]まる予定[よてい]です。', why: 'つもりだ hanya untuk niat/rencana subjek manusia — jadwal acara/mesin/rapat wajib memakai 予定だ.' },
    ],
  },
  'advice-imperative': {
    formationTable: [
      { type: 'Saran positif', rule: 'V-た + ほうがいい (bukan *V-る ほうがいい)' },
      { type: 'Saran negatif', rule: 'V-ない + ほうがいい' },
      { type: '命令 / 禁止', rule: 'Godan -u→-e (止[と]まれ) · Ichidan -ろ (食[た]べろ) · V-辞書形 + な' },
    ],
    illegalTraps: [
      { wrong: '早[はや]く病院[びょういん]へ行[い]くほうがいいですよ。(kurang idiomatis)', right: '早[はや]く病院[びょういん]へ行[い]ったほうがいいですよ。', why: 'Saran positif spesifik sangat kuat mengarah ke V-た + ほうがいい.' },
    ],
  },
  'beki-da': {
    formationTable: [
      { type: 'Verb biasa', rule: 'V-辞書形 + べきだ / べきではない' },
      { type: 'Verba する', rule: 'するべきだ atau すべきだ (keduanya benar; すべき lebih ringkas)' },
    ],
    miniDiff: [
      { pattern: '〜べきだ', diff: 'Kewajiban moral / akal sehat / standar profesional ("semestinya")' },
      { pattern: '〜なければならない', targetId: 'obligation-noneed', targetKind: 'grammar', diff: 'Kewajiban eksternal / aturan praktis ("harus")' },
      { pattern: '〜たほうがいい', targetId: 'advice-imperative', targetKind: 'grammar', diff: 'Saran pragmatis demi keuntungan pendengar ("sebaiknya")' },
      { pattern: 'Diff: わけ / はず / べき', targetId: 'epistemic-n3', targetKind: 'pitfall', diff: 'Matriks 3 modalitas wajib N3' },
    ],
  },
  'wake-ni-wa-ikanai': {
    formationTable: [
      { type: 'Tidak bisa (norma)', rule: 'V-辞書形 + わけにはいかない ("tidak mungkin bisa / tidak etis...")' },
      { type: 'Terpaksa harus', rule: 'V-ない + わけにはいかない ("mau tidak mau harus...")' },
    ],
    illegalTraps: [
      { wrong: '熱[ねつ]があるから、走[はし]るわけにはいかない。(ketidakmampuan fisik biasa)', right: '明日[あした]は大事[だいじ]な発表[はっぴょう]だから、休[やす]むわけにはいかない。', why: '〜わけにはいかない bukan ketidakmampuan fisik, melainkan hambatan psikologis/sosial/tanggung jawab.' },
    ],
    miniDiff: [
      { pattern: '〜わけにはいかない', diff: 'Tidak bisa dilakukan karena norma/tanggung jawab sosial' },
      { pattern: '〜わけがない', targetId: 'wake-ga-nai', targetKind: 'grammar', diff: 'Mustahil secara logika ("mana mungkin...")' },
      { pattern: '〜ないわけにはいかない', diff: 'Negatif ganda: "mau tidak mau harus dilakukan"' },
    ],
  },

  // ===== LOGIC, CONTRAST & CONDITIONALS =====
  'comparison-superlative': {
    formationTable: [
      { type: 'A lebih dari B', rule: 'A は B より + Adj (A lebih ... daripada B)' },
      { type: 'Memilih 1 dari 2', rule: 'A と B と どちらが Adj か → A のほうが Adj' },
      { type: 'Paling (3+)', rule: '[Grup] の中[なか]で A が いちばん Adj' },
    ],
    miniDiff: [
      { pattern: 'A は B より Adj', diff: 'Membandingkan langsung A terhadap patokan B' },
      { pattern: 'B ほど〜ない', targetId: 'degree-hodo-kurai', targetKind: 'grammar', diff: 'A tidak se-Adj B (perbandingan negatif halus)' },
    ],
  },
  'kara-vs-node': {
    miniDiff: [
      { pattern: '〜から', diff: 'Alasan subjektif pembicara — cocok dengan ajakan, perintah, opini' },
      { pattern: '〜ので', diff: 'Alasan objektif & sopan — standar untuk izin/permintaan maaf' },
      { pattern: '〜のだから', targetId: 'nodakara', targetKind: 'grammar', diff: 'Alasan yang sudah jelas bagi kedua pihak ("kan sudah...")' },
      { pattern: '〜おかげで / せいで', targetId: 'okage-sei', targetKind: 'grammar', diff: 'Menekankan rasa syukur ("berkat") atau menyalahkan ("gara-gara")' },
    ],
  },
  'noni-temo': {
    formationTable: [
      { type: '〜のに (fakta tak sesuai)', rule: 'V/い-Adj plain · N/な-Adj な + のに' },
      { type: '〜ても (konsesi)', rule: 'V-て · い-Adj くて · N/な-Adj で + も' },
    ],
    miniDiff: [
      { pattern: '〜のに', diff: 'Fakta nyata yang mengecewakan/mengejutkan ("padahal sudah...")' },
      { pattern: '〜ても / たとえ〜ても', diff: 'Pengandaian atau fakta yang tidak mengubah hasil ("meskipun...")' },
      { pattern: '〜反面 / 一方で', targetId: 'contrast-connectors-n3', targetKind: 'grammar', diff: 'Kontras objektif dua sisi dalam tulisan/esai N3' },
    ],
  },
  'shi-reasons': {
    formationTable: [
      { type: 'Verb / い-Adj', rule: 'V/い-Adj plain + し (安[やす]いし、近[ちか]いし)' },
      { type: 'な-Adj / Noun', rule: 'な-Adj / N + だ + し (静[しず]かだし、休日[きゅうじつ]だし)' },
    ],
    illegalTraps: [
      { wrong: 'この部屋[へや]は広[ひろ]いし、狭[せま]いし。(dua arah berlawanan)', right: 'この部屋[へや]は広[ひろ]いし、明[あか]るいし、とても住[す]みやすい。', why: '〜し、〜し menumpuk alasan yang SEARAH menuju satu kesimpulan (semua positif atau semua negatif).' },
    ],
    miniDiff: [
      { pattern: '〜し、〜し', diff: 'Menumpuk beberapa alasan/sifat yang searah' },
      { pattern: '〜たり〜たりする', targetId: 'sequence-tari', targetKind: 'grammar', diff: 'Menyebut contoh beberapa aktivitas (bukan alasan)' },
      { pattern: '〜から / 〜ので', targetId: 'kara-vs-node', targetKind: 'grammar', diff: 'Satu alasan tunggal langsung menuju akibat' },
    ],
  },
  'tame-ni-you-ni': {
    formationTable: [
      { type: '〜ために (tujuan)', rule: 'V-辞書形 (kontrol penuh) / N の + ために' },
      { type: '〜ように (tujuan)', rule: 'V-potensial / V-ない / V-non-volitional + ように' },
      { type: '〜ために (sebab)', rule: 'V-た / N の + ため(に) ("karena..." — formal)' },
    ],
    illegalTraps: [
      { wrong: '日本語[にほんご]が話[はな]せるために毎日[まいにち]練習[れんしゅう]している。', right: '日本語[にほんご]が話[はな]せるように毎日[まいにち]練習[れんしゅう]している。', why: 'Kata kerja potensial (話せる), negatif (忘れない), atau di luar kendali langsung WAJIB pakai ように, bukan ために.' },
    ],
    miniDiff: [
      { pattern: '〜ために (tujuan)', diff: 'Aksi volitional penuh + subjek depan & belakang HARUS sama' },
      { pattern: '〜ように (tujuan)', diff: 'Target keadaan/kemampuan (話せる, 分かる, 忘れない) atau beda subjek' },
      { pattern: '〜ため(に) (sebab)', targetId: 'okage-sei', targetKind: 'grammar', diff: 'Alasan formal tertulis ("dikarenakan...")' },
    ],
  },
  'baai-wa': {
    formationTable: [
      { type: 'Verb / い-Adj', rule: 'V-辞書形 / V-た / V-ない · い-Adj + 場合[ばあい](は)' },
      { type: 'な-Adj / Noun', rule: 'な-Adj な · N の + 場合[ばあい](は)' },
    ],
    illegalTraps: [
      { wrong: '雨[あめ]場合[ばあい]は中止[ちゅうし]します。', right: '雨[あめ]の場合[ばあい]は中止[ちゅうし]します。', why: 'Noun di depan 場合 wajib disambung partikel の (雨の場合, 火事の場合).' },
    ],
    miniDiff: [
      { pattern: '〜場合は', diff: 'Skenario formal tertulis (SOP, pengumuman, email kerja)' },
      { pattern: '〜たら', targetId: 'tara-cond', targetKind: 'grammar', diff: 'Kondisional serbaguna untuk percakapan & urutan nyata' },
      { pattern: 'Diff: たら/ば/なら/と', targetId: 'conditionals-matrix', targetKind: 'pitfall', diff: 'Peta lengkap seluruh kondisional' },
    ],
  },
  'tara-cond': {
    formationTable: [
      { type: 'Verb / い-Adj', rule: 'V-た + ら · い-Adj かった + ら' },
      { type: 'な-Adj / Noun', rule: 'な-Adj / N + だったら' },
    ],
    illegalTraps: [
      { wrong: '春[はる]になったら、いつも暖[あたた]かくなります。(hukum alam umum — lebih alami pakai と)', right: '春[はる]になると、暖[あたた]かくなります。 / 駅[えき]に着[つ]いたら電話[でんわ]して。', why: 'たら paling kuat untuk kasus spesifik satu kali, permintaan, dan "setelah X terjadi, ternyata Y".' },
    ],
    miniDiff: [
      { pattern: '〜たら', diff: 'Paling serbaguna: spesifik 1 kali, permintaan, "setelah X selesai"' },
      { pattern: '〜ば', targetId: 'ba-cond', targetKind: 'grammar', diff: 'Syarat logis umum ("kalau syarat X terpenuhi, Y terjadi")' },
      { pattern: 'Diff: たら/ば/なら/と', targetId: 'conditionals-matrix', targetKind: 'pitfall', diff: 'Matriks pemilihan cepat 4 kondisional' },
    ],
  },
  'ba-cond': {
    formationTable: [
      { type: 'Godan / Ichidan', rule: 'u → eba (行[い]けば) · る → れば (見[み]れば)' },
      { type: 'い-Adj / Negatif', rule: 'い → ければ (高[たか]ければ · 行[い]かなければ)' },
      { type: 'な-Adj / Noun', rule: 'なら(ば) / であれば' },
    ],
    illegalTraps: [
      { wrong: '時間[じかん]があれば、映画[えいが]を見[み]ましょう。(jika V1 adalah aksi dinamis volitional + ajakan: *日本[にほん]へ行[い]けばお土産[みやげ]を買[か]って)', right: '日本[にほん]へ行[い]ったら、お土産[みやげ]を買[か]ってね。', why: 'Jika klausa depan adalah verba aksi (bukan keadaan seperti ある/いる/安い) dan subjek sama, jangan ikuti dengan perintah/ajakan — pakai 〜たら.' },
    ],
    miniDiff: [
      { pattern: '〜ば', diff: 'Syarat logis/hipotetis umum, peribahasa, dan saran (〜ばいい)' },
      { pattern: '〜たら', targetId: 'tara-cond', targetKind: 'grammar', diff: 'Aman dipakai dengan ajakan, perintah, dan urutan kejadian nyata' },
      { pattern: '〜さえ〜ば', targetId: 'sae-ba', targetKind: 'grammar', diff: 'Syarat minimum tunggal ("asal X saja...")' },
    ],
  },
  'nara-cond': {
    formationTable: [
      { type: 'Semua kelas kata', rule: 'V/い-Adj plain · N/な-Adj (tanpa だ) + なら' },
      { type: 'Konteks topik', rule: 'V-る のなら (menanggapi rencana/ucapan lawan bicara)' },
    ],
    illegalTraps: [
      { wrong: '東京[とうきょう]へ行[い]ったなら、新幹線[しんかんせん]が便利[べんり]ですよ。(jika belum berangkat)', right: '東京[とうきょう]へ行[い]くなら、新幹線[しんかんせん]が便利[べんり]ですよ。', why: 'なら menanggapi RENCANA yang belum dilakukan (V-る なら) — urutan eksekusi di klausa belakang sering terjadi SEBELUM klausa depan!' },
    ],
    miniDiff: [
      { pattern: '〜なら', diff: '"Kalau bicara soal X / kalau memang mau X..." (kontekstual)' },
      { pattern: '〜たら', targetId: 'tara-cond', targetKind: 'grammar', diff: 'Klausa depan harus selesai dulu baru klausa belakang terjadi' },
      { pattern: 'Diff: たら/ば/なら/と', targetId: 'conditionals-matrix', targetKind: 'pitfall', diff: 'Perbandingan urutan waktu 4 kondisional' },
    ],
  },
  'to-cond': {
    formationTable: [
      { type: 'Semua kelas kata', rule: 'V-辞書形 / V-ない · い-Adj · N/な-Adj だ + と' },
    ],
    illegalTraps: [
      { wrong: '駅[えき]に着[つ]くと、電話[でんわ]してください。', right: '駅[えき]に着[つ]いたら、電話[でんわ]してください。', why: 'Klausa belakang 〜と DILARANG berisi perintah (〜てください), ajakan (〜ましょう), keinginan (〜たい), atau niat pembicara!' },
    ],
    miniDiff: [
      { pattern: '〜と', diff: 'Hukum alam, cara kerja mesin, petunjuk arah, hasil otomatis tak terelakkan' },
      { pattern: '〜たら', targetId: 'tara-cond', targetKind: 'grammar', diff: 'Dipakai jika klausa belakang berisi perintah, ajakan, atau niat' },
      { pattern: 'Diff: たら/ば/なら/と', targetId: 'conditionals-matrix', targetKind: 'pitfall', diff: 'Cek cepat batasan klausa belakang' },
    ],
  },
  'okage-sei': {
    formationTable: [
      { type: 'Verb / い-Adj', rule: 'V/い-Adj plain + おかげで / せいで' },
      { type: 'な-Adj / Noun', rule: 'な-Adj な · N の + おかげで / せいで' },
    ],
    illegalTraps: [
      { wrong: '雨[あめ]が降[ふ]ったおかげで、試合[しあい]が中止[ちゅうし]になった。(kecuali sarkasme)', right: '雨[あめ]が降[ふ]ったせいで、試合[しあい]が中止[ちゅうし]になった。', why: 'Hasil positif = おかげで ("berkat"); hasil negatif = せいで ("gara-gara").' },
    ],
    miniDiff: [
      { pattern: '〜おかげで', diff: 'Penyebab hasil positif ("berkat...")' },
      { pattern: '〜せいで', diff: 'Penyebab hasil negatif ("gara-gara...")' },
      { pattern: '〜ため(に)', targetId: 'tame-ni-you-ni', targetKind: 'grammar', diff: 'Penyebab formal netral tanpa muatan emosi' },
    ],
  },
  'contrast-connectors-n3': {
    registerScope: 'written',
    formationTable: [
      { type: '〜に対して', rule: 'N / V-plain の + に対[たい]して (kontras A vs B, atau sikap terhadap N)' },
      { type: '〜一方で', rule: 'V/い-Adj plain · N/な-Adj である + 一方[いっぽう](で)' },
      { type: '〜反面', rule: 'V/い-Adj plain · な-Adj な · N の + 反面[はんめん]' },
    ],
    illegalTraps: [
      { wrong: '兄[あに]は静[しず]かな反面[はんめん]、弟[おとうと]は元気[げんき]だ。(2 subjek berbeda)', right: '兄[あに]は静[しず]かなのに対[たい]して、弟[おとうと]は元気[げんき]だ。', why: '〜反面 mengontraskan dua sisi dari SATU objek yang sama (mis. praktis vs mahal); untuk membandingkan 2 subjek berbeda (A vs B), pakai 〜に対して.' },
    ],
    miniDiff: [
      { pattern: '〜に対して', diff: 'Membandingkan 2 entitas berbeda (A begini, sebaliknya B begitu)' },
      { pattern: '〜反面', diff: 'Dua sisi plus-minus dari 1 hal yang sama' },
      { pattern: '〜一方で', diff: 'Dua fakta/tren berjalan paralel atau berlawanan (gaya berita/esai)' },
    ],
  },
  'kawari-ni': {
    formationTable: [
      { type: 'Noun (pengganti)', rule: 'N + の + かわりに ("menggantikan N")' },
      { type: 'Verb (alih-alih)', rule: 'V-辞書形 + かわりに ("daripada / sebagai tukaran...")' },
      { type: 'Kompensasi (+/−)', rule: 'V/い-Adj plain · な-Adj な + かわりに ("memang X, tapi sebagai imbangannya Y")' },
    ],
    illegalTraps: [
      { wrong: 'コーヒーかわりに紅茶[こうちゃ]を飲[の]んだ。', right: 'コーヒーのかわりに紅茶[こうちゃ]を飲[の]んだ。', why: 'Noun di depan かわりに wajib memakai partikel の.' },
    ],
    miniDiff: [
      { pattern: '〜かわりに', diff: 'Substitusi, peran pengganti, atau kompensasi timbal balik' },
      { pattern: '〜反面', targetId: 'contrast-connectors-n3', targetKind: 'grammar', diff: 'Kontras dua sisi objek yang lebih formal/analitis' },
      { pattern: '〜ついでに', targetId: 'tsuide-ni', targetKind: 'grammar', diff: 'Melakukan keduanya ("sekalian"), bukan mengganti salah satu' },
    ],
  },
  'to-iu-yori': {
    formationTable: [
      { type: 'Perbandingan label', rule: 'A + というより(は) + B ("daripada disebut A, lebih tepatnya B")' },
    ],
    illegalTraps: [
      { wrong: 'コーヒーというより紅茶[こうちゃ]が好[す]きだ。(membandingkan 2 benda terpisah)', right: 'コーヒーより紅茶[こうちゃ]のほうが好[す]きだ。', why: '〜というより mengoreksi PENILAIAN/LABEL atas 1 hal yang sama (mis. "bukan dingin lagi, tapi membeku"), bukan membandingkan 2 pilihan berbeda.' },
    ],
    miniDiff: [
      { pattern: 'A というより B', diff: 'Mengoreksi sebutan atas 1 hal ("lebih tepatnya B ketimbang A")' },
      { pattern: 'A より B のほうが', targetId: 'comparison-superlative', targetKind: 'grammar', diff: 'Membandingkan 2 hal berbeda ("B lebih ... daripada A")' },
    ],
  },
  'degree-hodo-kurai': {
    formationTable: [
      { type: 'Tingkat ekstrem', rule: 'V-辞書形 / N + くらい・ほど ("sampai-sampai...")' },
      { type: 'Negatif dibanding', rule: 'A は B + ほど + Negatif ("A tidak se-... B")' },
      { type: 'Semakin… semakin', rule: 'V-ば + V-辞書形 + ほど (読[よ]めば読[よ]むほど)' },
    ],
    illegalTraps: [
      { wrong: '今日[きょう]は昨日[きのう]ほど暑[あつ]いです。', right: '今日[きょう]は昨日[きのう]ほど暑[あつ]くないです。', why: 'Perbandingan A は B ほど〜 WAJIB ditutup predikat negatif ("tidak sepanas kemarin").' },
    ],
    miniDiff: [
      { pattern: '〜くらい / 〜ほど', diff: 'Menunjukkan derajat ekstrem (ほど lebih formal/tinggi dari くらい)' },
      { pattern: '〜くらいなら', diff: '"Daripada sampai melakukan X, lebih baik Y"' },
      { pattern: '〜ば〜ほど', targetId: 'ni-tsurete', targetKind: 'grammar', diff: 'Proporsional ("semakin X, semakin Y")' },
    ],
  },
  'sae-ba': {
    formationTable: [
      { type: 'Syarat minimum', rule: 'N + さえ + V-ば / Adj-ければ ("asal ada N saja...")' },
      { type: 'Dengan verb', rule: 'V-stem + さえすれば / V-て + さえいれば' },
    ],
    illegalTraps: [
      { wrong: '時間[じかん]さえあったら、すぐ行[い]けます (tidak salah, tapi baku ujian pakai ば)', right: '時間[じかん]さえあれば、誰[だれ]でも参加[さんか]できる。', why: 'Pasangan paling idiomatis untuk さえ adalah bentuk ば atau なら.' },
    ],
    miniDiff: [
      { pattern: '〜さえ〜ば', diff: 'Satu syarat minimum sudah cukup untuk menjamin hasil' },
      { pattern: '〜てからでないと', targetId: 'te-kara-denaito', targetKind: 'grammar', diff: 'Kebalikannya: tanpa X dulu, Y mustahil terjadi' },
    ],
  },

  // ===== EPISTEMIC & QUOTATION =====
  'quote-to-omou': {
    formationTable: [
      { type: 'Opini / Kutipan', rule: '[Kalimat plain] + と思[おも]う / と言[い]う' },
      { type: 'Tanya ya/tidak', rule: '[Klausa plain (tanpa だ)] + かどうか + 分[わ]かる / 知[し]っている' },
      { type: 'Tanya 5W1H', rule: '[Kata tanya + plain (tanpa だ)] + か + 教[おし]えてください' },
    ],
    illegalTraps: [
      { wrong: '明日[あした]雨[あめ]だかどうか分[わ]からない。', right: '明日[あした]雨[あめ]かどうか分[わ]からない。', why: 'Di depan かどうか atau か (klausa tanya), JANGAN pakai だ setelah Noun / な-Adj!' },
    ],
    miniDiff: [
      { pattern: '〜と思う / 〜と言う', diff: 'Opini pribadi & kutipan standar (wajib bentuk plain di depan と)' },
      { pattern: '〜って', targetId: 'tte-casual', targetKind: 'grammar', diff: 'Versi percakapan santai pengganti 〜と / 〜と言っていた' },
      { pattern: '〜という N', targetId: 'noun-modifiers-n3', targetKind: 'grammar', diff: 'Menempelkan kutipan/isi langsung ke kata benda' },
    ],
  },
  'kamoshirenai-deshou': {
    formationTable: [
      { type: 'Mungkin (30–50%)', rule: 'V/い-Adj plain · N/な-Adj (tanpa だ) + かもしれない' },
      { type: 'Mungkin besar (70%)', rule: 'V/い-Adj plain · N/な-Adj (tanpa だ) + だろう / でしょう' },
    ],
    illegalTraps: [
      { wrong: '明日[あした]は雨[あめ]だかもしれません。', right: '明日[あした]は雨[あめ]かもしれません。', why: 'Jangan sisipkan だ setelah Noun / な-Adj di depan かもしれない atau でしょう.' },
    ],
    miniDiff: [
      { pattern: '〜かもしれない', diff: 'Kemungkinan terbuka ~30–50% ("bisa jadi...")' },
      { pattern: '〜だろう / 〜でしょう', diff: 'Dugaan kuat ~70% atau meminta persetujuan (〜でしょう？)' },
      { pattern: '〜はずだ', targetId: 'hazu-da', targetKind: 'grammar', diff: 'Keyakinan logis ~90% berbasis bukti/jadwal' },
    ],
  },
  'souda-youda-rashii': {
    formationTable: [
      { type: 'そうだ (tampak)', rule: 'V-stem · Adj (buang い/な) + そうだ (いい → よさそうだ · ない → なさそうだ)' },
      { type: 'そうだ (katanya)', rule: 'Kalimat plain utuh (N/な-Adj + だ) + そうだ' },
      { type: 'ようだ / みたいだ', rule: 'V/い-Adj plain · N の / な-Adj な + ようだ (みたいだ tanpa の/な)' },
      { type: 'らしい', rule: 'V/い-Adj plain · N/な-Adj (tanpa だ) + らしい' },
    ],
    illegalTraps: [
      { wrong: 'この料理[りょうり]はおいしいそうだ。(jika maksudnya "kelihatannya enak")', right: 'この料理[りょうり]はおいしそうだ。(kelihatannya) vs おいしいそうだ。(katanya)', why: 'Hati-hati huruf い! おいしそうだ (buang い) = tampak enak; おいしいそうだ (pakai い) = katanya enak!' },
    ],
    miniDiff: [
      { pattern: '〜そうだ (tampak)', diff: 'Kesan visual langsung sekilas sebelum dicoba' },
      { pattern: '〜そうだ (kabar)', diff: 'Kabar dari sumber lain ("katanya...")' },
      { pattern: '〜ようだ / みたいだ', diff: 'Dugaan pribadi pembicara dari bukti indra' },
      { pattern: 'Diff: そうだ/ようだ/らしい', targetId: 'hearsay-appearance', targetKind: 'pitfall', diff: 'Tabel lengkap sumber informasi & konjugasi' },
    ],
  },
  'to-iu-koto-da': {
    formationTable: [
      { type: 'Kabar resmi', rule: '[Kalimat plain] + ということだ / とのことだ' },
      { type: 'Kesimpulan', rule: 'つまり〜ということだ ("artinya / jadi maksudnya...")' },
      { type: 'Rumor santai', rule: '[Kalimat plain] + とか ("dengar-dengar sih...")' },
    ],
    illegalTraps: [
      { wrong: '天気予報[てんきよほう]によると、明日[あした]は晴[は]れるとか。(di laporan berita/email formal)', right: '天気予報[てんきよほう]によると、明日[あした]は晴[は]れるとのことです。', why: '〜とか bernuansa rumor/tidak yakin — untuk laporan atau email formal, gunakan 〜とのことです atau 〜ということです.' },
    ],
    miniDiff: [
      { pattern: '〜ということだ / とのことだ', diff: 'Menyampaikan kabar formal atau merangkum makna ("artinya...")' },
      { pattern: '〜とか', diff: 'Kabar samar / dengar-dengar yang belum pasti 100%' },
      { pattern: '〜って', targetId: 'tte-casual', targetKind: 'grammar', diff: 'Kabar kasual sehari-hari di percakapan teman' },
    ],
  },
  'wake-da': {
    illegalTraps: [
      { wrong: '昨日[きのう]寝[ね]なかったから、眠[ねむ]いはずだ vs 眠[ねむ]いわけだ', right: '眠[ねむ]いわけだ ("pantas saja ngantuk!" — hasil sudah terlihat di depan mata).', why: '〜わけだ menjelaskan sebab dari FAKTA YANG SUDAH TERJADI; kalau belum dilihat/baru memprediksi, pakai 〜はずだ.' },
    ],
  },
  'wake-ga-nai': {
    formationTable: [
      { type: 'Verb / い-Adj', rule: 'V/い-Adj plain + わけがない / はずがない' },
      { type: 'な-Adj / Noun', rule: 'な-Adj な · N の + わけがない / はずがない' },
    ],
    illegalTraps: [
      { wrong: '彼[かれ]は嘘[うそ]をつくわけがない。(saat tidak ada dasar logis sama sekali)', right: 'ずっと一緒[いっしょ]に働[はたら]いてきたのだから、彼[かれ]が嘘[うそ]をつくわけがない。', why: '〜わけがない menyangkal keras berdasarkan premis kuat; untuk negasi lembut, pakai 〜とは思えない.' },
    ],
    miniDiff: [
      { pattern: '〜わけがない', diff: 'Penyangkalan sangat tegas & emosional ("mana mungkin!")' },
      { pattern: '〜はずがない', targetId: 'hazu-da', targetKind: 'grammar', diff: 'Penyangkalan logis objektif berdasarkan data/jadwal' },
      { pattern: '〜わけではない', targetId: 'wake-da', targetKind: 'grammar', diff: 'Negasi parsial ("bukan berarti...") — sering tertukar di ujian!' },
    ],
  },
  'hazu-da': {
    formationTable: [
      { type: 'Verb / い-Adj', rule: 'V/い-Adj plain + はずだ (melenceng: はずだったのに)' },
      { type: 'な-Adj / Noun', rule: 'な-Adj な · N の + はずだ' },
    ],
    miniDiff: [
      { pattern: '〜はずだ', diff: 'Prediksi logis ~90% berbasis jadwal/bukti ("mestinya...")' },
      { pattern: '〜わけだ', targetId: 'wake-da', targetKind: 'grammar', diff: 'Menjelaskan fakta yang sudah tampak nyata ("pantas saja...")' },
      { pattern: '〜べきだ', targetId: 'beki-da', targetKind: 'grammar', diff: 'Norma/kewajiban moral (bukan prediksi fakta)' },
      { pattern: 'Diff: わけ / はず / べき', targetId: 'epistemic-n3', targetKind: 'pitfall', diff: 'Tabel pembeda 3 serangkai N3' },
    ],
  },
  'to-wa-kagiranai': {
    formationTable: [
      { type: 'Semua kelas kata', rule: 'V/い-Adj plain · N/な-Adj (だ opsional) + とは限[かぎ]らない' },
      { type: 'Pasangan adverbia', rule: '必[かなら]ずしも〜とは限[かぎ]らない ("tidak selalu...")' },
    ],
    illegalTraps: [
      { wrong: '彼[かれ]は明日[あした]来[く]るとは限[かぎ]らない。(prediksi 1 kejadian spesifik)', right: '彼[かれ]は明日[あした]来[く]ないかもしれない。 / 高[たか]い店[みせ]がおいしいとは限[かぎ]らない。', why: '〜とは限らない membantah GENERALISASI atau aturan umum, bukan menebak 1 kejadian tunggal.' },
    ],
    miniDiff: [
      { pattern: '〜とは限らない', diff: 'Membantah generalisasi umum ("belum tentu semua X itu Y")' },
      { pattern: '〜わけではない', targetId: 'wake-da', targetKind: 'grammar', diff: 'Meluruskan kesalahpahaman ("bukan berarti...")' },
      { pattern: '〜に限る', targetId: 'ni-kagiru', targetKind: 'grammar', diff: 'Beda total: memilih opsi terbaik ("paling pas ya...")' },
    ],
  },

  // ===== VOICE, DIRECTION & KEIGO =====
  'giving-receiving': {
    formationTable: [
      { type: 'あげる (→ luar)', rule: 'Saya/Dalam は + Penerima に + N を あげる / V-てあげる' },
      { type: 'くれる (→ saya)', rule: 'Pemberi は + (私に) + N を くれる / V-てくれる' },
      { type: 'もらう (menerima)', rule: 'Saya は + Pemberi に/から + N を もらう / V-てもらう' },
    ],
    illegalTraps: [
      { wrong: '友達[ともだち]は私[わたし]に本[ほん]をあげました。', right: '友達[ともだち]は私[わたし]に本[ほん]をくれました。', why: 'Jika PENERIMA adalah saya/keluarga saya, DILARANG pakai あげる — wajib pakai くれる!' },
      { wrong: '部長[ぶちょう]に手伝[てつだ]ってあげましょうか。(sangat tidak sopan ke atasan)', right: '部長[ぶちょう]、お手伝[てつだ]いしましょうか。', why: '〜てあげる ke atasan/orang lebih tua terkesan merendahkan ("saya berbaik hati bantu kamu") — pakai お〜しましょうか.' },
    ],
    miniDiff: [
      { pattern: '〜てあげる', diff: 'Saya/pihak luar melakukan kebaikan ke pihak lain' },
      { pattern: '〜てくれる', diff: 'Orang lain melakukan kebaikan untuk saya (fokus pemberi)' },
      { pattern: '〜てもらう', diff: 'Saya menerima/meminta bantuan orang lain (fokus saya sebagai penerima)' },
    ],
  },
  'verb-suffix-pack': {
    formationTable: [
      { type: 'Mudah / Sulit', rule: 'V-stem + やすい (mudah) · にくい (sulit)' },
      { type: 'Terlalu / Selesai', rule: 'V-stem / Adj-stem + すぎる (terlalu) · V-stem + 終[お]わる' },
      { type: 'Mulai / Coba', rule: 'V-stem + 始[はじ]める / 出[だ]す · V-て + みる ("coba...")' },
    ],
    illegalTraps: [
      { wrong: 'この薬[くすり]は飲[の]みすぎるないほうがいい。', right: 'この薬[くすり]は飲[の]みすぎないほうがいい。', why: 'すぎる adalah verba Ichidan → negatifnya すぎない (bukan *すぎるない). Untuk い-Adj: 高すぎる (buang い), いい → よすぎる.' },
    ],
    miniDiff: [
      { pattern: 'V-stem + 始める', diff: 'Mulai melakukan aksi secara terencana/bertahap' },
      { pattern: 'V-stem + 出す', diff: 'Mulai terjadi tiba-tiba / tak terduga (急に雨が降り出した)' },
      { pattern: 'V-て + みる', diff: 'Mencoba melakukan untuk melihat hasilnya' },
    ],
  },
  'passive-voice': {
    formationTable: [
      { type: 'Godan', rule: 'u → areru (叱[しか]る → 叱[しか]られる · 踏[ふ]む → 踏[ふ]まれる)' },
      { type: 'Ichidan', rule: 'る → られる (食[た]べる → 食[た]べられる)' },
      { type: 'Irreguler', rule: 'する → される · 来[く]る → 来[こ]られる (pelaku ditandai に / によって)' },
    ],
    illegalTraps: [
      { wrong: 'この本[ほん]は夏目漱石[なつめそうせき]に書[か]かれた。(karya cipta/penemuan)', right: 'この本[ほん]は夏目漱石[なつめそうせき]によって書[か]かれた。', why: 'Untuk pencipta, penulis, atau penemu objek tak bernyawa, gunakan によって alih-alih に.' },
    ],
    miniDiff: [
      { pattern: 'Pasif Langsung', diff: 'Objek langsung dijadikan subjek (犬にかまれた)' },
      { pattern: 'Pasif Merugikan (迷惑)', diff: 'Bisa memakai verba intransitif (雨に降られた = kehujanan)' },
      { pattern: 'Kausatif-Pasif', targetId: 'causative-voice', targetKind: 'grammar', diff: 'Dipaksa/disuruh melakukan sesuatu (待たされた)' },
    ],
  },
  'causative-voice': {
    formationTable: [
      { type: 'Kausatif', rule: 'Godan -u→-aseru (行[い]かせる) · Ichidan -させる (食[た]べさせる) · させる · 来[こ]させる' },
      { type: 'Partikel Pelaku!', rule: 'Verba Intransitif → Orang を (部下[ぶか]を出張[しゅっちょう]させる) · Transitif → Orang に + N を (部下に書類[しょるい]を書[か]かせる)' },
      { type: 'Minta izin sopan', rule: 'V-kausatif-て + いただけますか (休[やす]ませていただけますか)' },
      { type: 'Kausatif-Pasif', rule: 'V-させられる (singkat Godan non-す: 書[か]かされる · 待[ま]たされる)' },
    ],
    illegalTraps: [
      { wrong: '部長[ぶちょう]は 田中[たなか]さんを 報告書[ほうこくしょ]を 書[か]かせた。', right: '部長[ぶちょう]は 田中[たなか]さんに 報告書[ほうこくしょ]を 書[か]かせた。', why: 'Dalam 1 klausa tidak boleh ada dua を ganda! Jika kata kerjanya transitif (membawa N を), pelaku yang disuruh WAJIB ditandai に.' },
      { wrong: '部長[ぶちょう]を休[やす]ませてください。(terbalik!)', right: '部長[ぶちょう]、今日[きょう]は早退[そうたい]させていただけますか。', why: '〜させてください / 〜させていただけますか berarti "izinkan SAYA melakukan V" — pelaku V adalah pembicara sendiri.' },
    ],
    miniDiff: [
      { pattern: '〜させる (paksa / izin)', diff: 'Menyuruh bawahan/anak, atau membiarkan/mengizinkan' },
      { pattern: '〜させられる (dipaksa)', diff: 'Terpaksa melakukan karena disuruh orang lain' },
      { pattern: '〜てもらう', targetId: 'giving-receiving', targetKind: 'grammar', diff: 'Meminta bantuan secara setara/sopan (bukan memerintah)' },
    ],
  },
  'keigo-core': {
    registerScope: 'written',
    formationTable: [
      { type: '尊敬語 (angkat lawan)', rule: 'お + V-stem + になる · V-pasif · 特別 (いらっしゃる・おっしゃる・召し上がる)' },
      { type: '謙譲語 (rendahkan diri)', rule: 'お + V-stem + する / いたす · 特別 (参[まい]る・申[もう]す・伺[うかが]う・いただく)' },
      { type: '丁寧語 (netral sopan)', rule: 'です / ます / ございます' },
    ],
    illegalTraps: [
      { wrong: '私[わたし]が明日[あした]の会議[かいぎ]にいらっしゃいます。', right: '私[わたし]が明日[あした]の会議[かいぎ]に参[まい]ります。', why: 'JANGAN pernah memakai 尊敬語 (いらっしゃる, おっしゃる, ご覧になる) untuk aksi diri sendiri atau anggota perusahaan sendiri ke klien luar!' },
      { wrong: 'お読[よ]みになられます。(二重敬語[にじゅうけいご] / double keigo)', right: 'お読[よ]みになります / 読[よ]まれます。', why: 'Hindari menumpuk dua bentuk hormat sekaligus (お〜になる + られる).' },
    ],
    miniDiff: [
      { pattern: '尊敬語 (Sonkeigo)', diff: 'Untuk aksi lawan bicara / atasan / klien (selalu arah ke atas)' },
      { pattern: '謙譲語 (Kenjougo)', diff: 'Untuk aksi diri sendiri / tim sendiri di hadapan pihak luar' },
      { pattern: '〜こと (aturan tertulis)', targetId: 'koto-rule', targetKind: 'grammar', diff: 'Gaya SOP/pengumuman impersonal tanpa keigo personal' },
    ],
  },
};
