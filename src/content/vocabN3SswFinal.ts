import type { JLPTLevel, ParetoTier, VocabCluster, VocabItem } from './schema';

type CompactVocabTuple = [string, string, string, string, string, string, string, string?];

function expandTuples(
  rows: CompactVocabTuple[],
  level: JLPTLevel,
  pareto: ParetoTier = 'core'
): VocabItem[] {
  return rows.map(([id, wordJp, reading, meaningId, pos, exampleJp, exampleId, note]) => ({
    id,
    wordJp,
    reading,
    meaningId,
    pos,
    level,
    pareto,
    exampleJp,
    exampleId,
    ...(note ? { note } : {}),
  }));
}

/**
 * 5 dedicated high-yield clusters expanding SSW technical sectors (Building Cleaning & Automotive)
 * and JLPT N3 Moji-Goi core pillars (Onomatopoeia, Compound Verbs, Exam Synonyms, Kanji Affixes).
 */
export const VOCAB_N3_SSW_FINAL: VocabCluster[] = [
  {
    id: 'sec-ssw-cleaning-auto',
    title: 'SSW Building Cleaning & Otomotif / Mesin (ビルクリーニング・自動車整備)',
    description: 'Kosakata teknis 1 kata per baris untuk dua sektor SSW populer pekerja Indonesia: kebersihan gedung komersial dan perawatan/bengkel otomotif.',
    levelScope: 'N4–N3',
    domain: 'sectors',
    sourceBindings: [{ slotId: 'jmdict-open', status: 'active' }],
    items: expandTuples(
      [
        ['vca-01', '洗剤[せんざい|N3]', 'せんざい', 'deterjen / cairan pembersih', 'noun', '中性[ちゅうせい|N3] 洗剤[せんざい|N3]を 水[みず|N5]で 薄[うす|N4]めて 使[つか|N5]います。', 'Mengencerkan deterjen netral dengan air lalu memakainya.'],
        ['vca-02', '床[ゆか|N4]', 'ゆか', 'lantai bangunan', 'noun', 'ワックスを 塗[ぬ|N4]る 前[まえ|N5]に 床[ゆか|N4]の ほこりを 取[と|N5]ります。', 'Sebelum mengoleskan wax, bersihkan debu lantai dulu.'],
        ['vca-03', '雑巾[ぞうきん|N3]', 'ぞうきん', 'kain lap pembersih', 'noun', '固[かた|N4]く 絞[しぼ|N3]った 雑巾[ぞうきん|N3]で 手[て|N5]すりを 拭[ふ|N3]きます。', 'Mengelap pegangan tangga dengan kain lap yang diperas kencang.'],
        ['vca-04', '掃除機[そうじき|N4]', 'そうじき', 'mesin penyedot debu (vacuum)', 'noun', '廊下[ろうか|N4]に 掃除機[そうじき|N4]を かけてから モップで 拭[ふ|N3]きます。', 'Menyedot debu lorong dulu baru mengepel dengan mop.'],
        ['vca-05', '換気[かんき|N3]', 'かんき', 'ventilasi / pertukaran udara', 'n / v-suru', '強[つよ|N4]い 洗剤[せんざい|N3]を 使[つか|N5]うときは 必[かなら|N4]ず 換気[かんき|N3]を します。', 'Saat memakai cairan pembersih keras, wajib menyalakan ventilasi.'],
        ['vca-06', '汚[よご|N4]れ', 'よごれ', 'noda / kotoran membandel', 'noun', '油[あぶら|N4]の 汚[よご|N4]れは 温[あたた|N4]かい お湯[ゆ|N4]で 落[お|N4]としやすいです。', 'Noda minyak lebih mudah dihilangkan dengan air hangat.'],
        ['vca-07', '清掃中[せいそうちゅう|N3]', 'せいそうちゅう', 'sedang dibersihkan (papan tanda)', 'noun', 'トイレの 入口[いりぐち|N5]に「清掃中[せいそうちゅう|N3]」の 看板[かんばん|N3]を 置[お|N4]きます。', 'Meletakkan papan "Sedang Dibersihkan" di pintu masuk toilet.'],
        ['vca-08', '除菌[じょきん|N3]', 'じょきん', 'sterilisasi / menghilangkan kuman', 'n / v-suru', 'ドアノブを アルコールで 除菌[じょきん|N3]しました。', 'Mensterilkan gagang pintu dengan alkohol.'],
        ['vca-09', '整備[せいび|N3]', 'せいび', 'perawatan / servis teknis (otomotif)', 'n / v-suru', '定期[ていき|N3] 整備[せいび|N3]で ブレーキの 状態[じょうたい|N3]を 点検[てんけん|N3]します。', 'Memeriksa kondisi rem saat servis berkala.'],
        ['vca-10', '部品[ぶひん|N3]', 'ぶひん', 'suku cadang / komponen', 'noun', '古[ふる|N5]くなった 部品[ぶひん|N3]を 新[あたら|N5]しい ものに 交換[こうかん|N3]します。', 'Mengganti suku cadang yang sudah aus dengan yang baru.'],
        ['vca-11', '故障[こしょう|N4]', 'こしょう', 'kerusakan / mogok mesin', 'n / v-suru', 'エンジンの 故障[こしょう|N4] 原因[げんいん|N4]を テスターで 調[しら|N4]べます。', 'Menyelidiki penyebab kerusakan mesin dengan alat tester.'],
        ['vca-12', '締[し|N3]める', 'しめる', 'mengencangkan (baut/mur)', 'v-ichidan', 'トルクレンチで 規定[きてい|N3]の 力[ちから|N5]で ボルトを 締[し|N3]めます。', 'Mengencangkan baut sesuai torsi standar dengan kunci torsi.'],
        ['vca-13', '緩[ゆる|N3]む', 'ゆるむ', 'menjadi kendur / longgar', 'v-godan', 'ナットが 緩[ゆる|N3]んでいないか 指[ゆび|N4]で 確認[かくにん|N3]します。', 'Memastikan dengan jari apakah mur tidak ada yang kendur.'],
        ['vca-14', '塗装[とそう|N3]・鈑金[ばんきん|N3]', 'とそう・ばんきん', 'pengecatan & perbaikan bodi kendaraan', 'n / v-suru', '傷[きず|N3]が ついた ドアの 塗装[とそう|N3]を やり直[なお|N4]します。', 'Mengecat ulang pintu mobil yang tergores.'],
        ['vca-15', '点検[てんけん|N3]', 'てんけん', 'inspeksi / pemeriksaan berkala', 'n / v-suru', '納車[のうしゃ|N3] 前[まえ|N5]に タイヤの 空気圧[くうきあつ|N3]を 点検[てんけん|N3]します。', 'Memeriksa tekanan angin ban sebelum penyerahan mobil.'],
        ['vca-16', '車検[しゃけん|N3]', 'しゃけん', 'uji kelayakan kendaraan resmi Jepang', 'noun', '日本[にほん|N5]では 2年[にねん|N5]ごとに 車検[しゃけん|N3]を 受[う|N4]ける 必要[ひつよう|N4]が あります。', 'Di Jepang kendaraan wajib menjalani uji Shaken setiap 2 tahun.'],
        ['vca-17', '潤滑油[じゅんかつゆ|N3]', 'じゅんかつゆ', 'oli pelumas mesin', 'noun', '動[うご|N4]きが 悪[わる|N5]い 部分[ぶぶん|N3]に 潤滑油[じゅんかつゆ|N3]を 差[さ|N3]します。', 'Meneteskan pelumas pada bagian yang macet.'],
        ['vca-18', '溶接[ようせつ|N3]', 'ようせつ', 'pengelasan logam', 'n / v-suru', '溶接[ようせつ|N3] 作業[さぎょう|N3]の ときは 保護[ほご|N3]メガネを 必[かなら|N4]ず つけます。', 'Saat pekerjaan pengelasan wajib selalu memakai kacamata pelindung.'],
      ],
      'N3'
    ),
  },
  {
    id: 'n3-onomatopoeia',
    title: 'Onomatope Inti Ujian & Kerja (擬音語・擬態語)',
    description: '20 kata tiruan bunyi & keadaan frekuensi tertinggi yang rutin keluar di soal Moji-Goi & Choukai N4–N3 (menutup DBJG Ch. 8).',
    levelScope: 'N4–N3',
    domain: 'n3-lexicon',
    sourceBindings: [
      { slotId: 'jmdict-open', status: 'active' },
      { slotId: 'dbjg', ref: 'DBJG · Sound Symbolisms (p. 50)', status: 'active' },
    ],
    items: expandTuples(
      [
        ['vno-01', 'ぎりぎり', 'ぎりぎり', 'mepet sekali / nyaris terlambat', 'adv / na-adj', '走[はし|N5]った おかげで 始業[しぎょう|N3] ぎりぎりに 間[ま|N4]に 合[あ|N4]った。', 'Berkat berlari, saya pas-pasan sempat sebelum jam mulai kerja.'],
        ['vno-02', 'ぴったり', 'ぴったり', 'pas banget / tepat sekali (ukuran/waktu)', 'adv / suru', 'この 作業服[さぎょうふく|N3]は サイズが ぴったりです。', 'Seragam kerja ini ukurannya pas sekali.'],
        ['vno-03', 'しっかり', 'しっかり', 'dengan mantap / erat / teliti', 'adv / suru', 'ヘルメット の ひもを しっかり 締[し|N3]めてください。', 'Tolong kencangkan tali helm dengan mantap.'],
        ['vno-04', 'ばっちり', 'ばっちり', 'sempurna mantap / siap 100%', 'adv', '面接[めんせつ|N3]の 準備[じゅんび|N4]は ばっちりです。', 'Persiapan wawancara sudah beres 100%.'],
        ['vno-05', 'のんびり', 'のんびり', 'santai menikmati waktu tanpa buru-buru', 'adv / suru', '休[やす|N5]みの 日[ひ|N5]は 部屋[へや|N5]で のんびり 過[す|N4]ごします。', 'Di hari libur saya bersantai di kamar tanpa terburu-buru.'],
        ['vno-06', 'そっくり', 'そっくり', 'persis banget / mirip sekali', 'na-adj', 'あの 姉妹[しまい|N4]は 声[こえ|N5]も 顔[かお|N5]も そっくりだ。', 'Kakak-beradik itu suara maupun wajahnya mirip sekali.'],
        ['vno-07', 'すっきり', 'すっきり', 'segar / lega / rapi bersih', 'adv / suru', '部屋[へや|N5]を 片[かた|N4]づけたら 気分[きぶん|N4]が すっきりした。', 'Setelah membereskan kamar, perasaan jadi lega dan segar.'],
        ['vno-08', 'さっぱり', 'さっぱり', 'segar ringan (rasa) / sama sekali tidak (+ negatif)', 'adv', 'この 説明[せつめい|N4]は 難[むずか|N5]しくて さっぱり 分[わ|N5]からない。', 'Penjelasan ini sulit sampai saya sama sekali tidak paham.'],
        ['vno-09', 'どきどき', 'どきどき', 'berdebar-debar (gugup / tegang)', 'adv / suru', '初[はじ|N4]めての オンライン面接[めんせつ|N3]で 胸[むね|N3]が どきどきした。', 'Jantung saya berdebar kencang saat wawancara online pertama.'],
        ['vno-10', 'わくわく', 'わくわく', 'bersemangat tak sabar / antusias', 'adv / suru', '来月[らいげつ|N5] 日本[にほん|N5]へ 出発[しゅっぱつ|N4]するのを わくわくしている。', 'Saya sangat antusias menanti keberangkatan ke Jepang bulan depan.'],
        ['vno-11', 'いらいら', 'いらいら', 'kesal / jengkel tak sabaran', 'adv / suru', '渋滞[じゅうたい|N3]で バスが 動[うご|N4]かなくて いらいらした。', 'Saya merasa jengkel karena bus tidak bergerak akibat macet.'],
        ['vno-12', 'ぼんやり', 'ぼんやり', 'melamun / samar tidak fokus', 'adv / suru', '作業中[さぎょうちゅう|N3]に ぼんやりしていると 危険[きけん|N4]です。', 'Berbahaya kalau melamun saat sedang bekerja.'],
        ['vno-13', 'ぺらぺら', 'ぺらぺら', 'fasih lancar berbahasa asing', 'na-adj / adv', '先輩[せんぱい|N3]は 日本語[にほんご|N5]が ぺらぺらだ。', 'Senior sangat fasih berbahasa Jepang.'],
        ['vno-14', 'すらすら', 'すらすら', 'lancar tanpa tersendat (membaca/menjawab)', 'adv', '練習[れんしゅう|N5]した おかげで 自己紹介[じこしょうかい|N3]が すらすら 言[い|N5]えた。', 'Berkat latihan, saya bisa mengucapkan perkenalan diri dengan lancar.'],
        ['vno-15', 'ピカピカ', 'ぴかぴか', 'berkilau kinclong / baru bersih', 'na-adj / adv', '全員[ぜんいん|N3]で 掃除[そうじ|N5]して、床[ゆか|N4]が ピカピカに なった。', 'Setelah dibersihkan bersama-sama, lantainya jadi kinclong.'],
        ['vno-16', 'びっしょり', 'びっしょり', 'basah kuyup (keringat / hujan)', 'adv', '夏[なつ|N5]の 作業[さぎょう|N3]で シャツが 汗[あせ|N3]で びっしょりに なった。', 'Kemeja basah kuyup oleh keringat saat kerja musim panas.'],
        ['vno-17', 'ぼろぼろ', 'ぼろぼろ', 'usang rusak / kelelahan parah', 'na-adj / adv', '毎日[まいにち|N5] 履[は|N5]いた 安全靴[あんぜんぐつ|N3]が ぼろぼろに なった。', 'Sepatu safety yang dipakai tiap hari sudah usang rusak.'],
        ['vno-18', 'にこにこ', 'にこにこ', 'tersenyum ramah terus-menerus', 'adv / suru', 'いつも にこにこ 笑顔[えがお|N3]で 接客[せっきゃく|N3]しています。', 'Selalu melayani pelanggan dengan senyum ramah.'],
        ['vno-19', 'どんどん', 'どんどん', 'terus-menerus makin cepat / deras', 'adv', '毎日[まいにち|N5] 話[はな|N5]していると 日本語[にほんご|N5]が どんどん 上達[じょうたつ|N3]する。', 'Kalau bicara tiap hari, bahasa Jepang makin cepat berkembang.'],
        ['vno-20', 'こっそり', 'こっそり', 'diam-diam / sembunyi-sembunyi', 'adv', 'サプライズのために こっそり プレゼントを 準備[じゅんび|N4]した。', 'Diam-diam menyiapkan hadiah untuk kejutan.'],
      ],
      'N3'
    ),
  },
  {
    id: 'n3-compound-verbs',
    title: 'Verba Majemuk Inti (複合動詞 · JLPT N3)',
    description: '18 kata kerja gabungan (V1-stem + V2) yang mendominasi soal kosakata & bacaan N3 (menutup DIJG Appendix 2).',
    levelScope: 'N3',
    domain: 'n3-lexicon',
    sourceBindings: [
      { slotId: 'jmdict-open', status: 'active' },
      { slotId: 'dijg', ref: 'DIJG · Appendix 2 Compound Verbs (p. 626)', status: 'active' },
    ],
    items: expandTuples(
      [
        ['vcv-01', '見直[みなお|N3]す', 'みなおす', 'meninjau ulang / mengecek ulang', 'v-godan', '提出[ていしゅつ|N3]する 前[まえ|N5]に 書類[しょるい|N3]を もう一度[いちど|N5] 見直[みなお|N3]します。', 'Mengecek ulang dokumen sekali lagi sebelum dikumpulkan.'],
        ['vcv-02', 'やり直[なお|N4]す', 'やりなおす', 'mengulang kembali dari awal', 'v-godan', '手順[てじゅん|N3]を 間違[まちが|N4]えたので 最初[さいしょ|N4]から やり直[なお|N4]した。', 'Karena salah urutan langkah, saya mengulang dari awal.'],
        ['vcv-03', '取[と|N5]り替[か|N3]える', 'とりかえる', 'mengganti dengan yang baru', 'v-ichidan', '電池[でんち|N4]が 切[き|N5]れたので 新[あたら|N5]しいのに 取[と|N5]り替[か|N3]えた。', 'Karena baterainya habis, saya menggantinya dengan yang baru.'],
        ['vcv-04', '引[ひ|N4]き受[う|N4]ける', 'ひきうける', 'menyanggupi / menerima tanggung jawab', 'v-ichidan', '急[きゅう|N4]な 仕事[しごと|N5]だったが 責任[せきにん|N3]を 持[も|N5]って 引[ひ|N4]き受[う|N4]けた。', 'Meski tugas mendadak, saya menyanggupinya dengan penuh tanggung jawab.'],
        ['vcv-05', '申[もう|N4]し込[こ|N3]む', 'もうしこむ', 'mendaftar / mengajukan permohonan', 'v-godan', 'オンラインで JLPTの 試験[しけん|N4]に 申[もう|N4]し込[こ|N3]んだ。', 'Saya mendaftar ujian JLPT secara daring.'],
        ['vcv-06', '思[おも|N4]い出[だ|N5]す', 'おもいだす', 'teringat kembali', 'v-godan', 'この 歌[うた|N5]を 聞[き|N5]くと 地元[じもと|N3]の 友達[ともだち|N5]を 思[おも|N4]い出[だ|N5]す。', 'Kalau dengar lagu ini, saya teringat teman kampung halaman.'],
        ['vcv-07', '受[う|N4]け取[と|N5]る', 'うけとる', 'menerima (paket/dokumen/gaji)', 'v-godan', '受付[うけつけ|N4]で 会社[かいしゃ|N5]の 制服[せいふく|N3]を 受[う|N4]け取[と|N5]った。', 'Saya menerima seragam perusahaan di meja resepsionis.'],
        ['vcv-08', '支[し|N3]払[はら|N4]う', 'しはらう', 'membayar (tagihan/biaya)', 'v-godan', '家賃[やちん|N3]は 毎月[まいつき|N5] 口座[こうざ|N3]から 自動[じどう|N3]で 支[し|N3]払[はら|N4]われる。', 'Sewa rumah dibayarkan otomatis setiap bulan dari rekening.'],
        ['vcv-09', '組[く|N3]み立[た|N5]てる', 'くみたてる', 'merakit (komponen/furnitur)', 'v-ichidan', '図面[ずめん|N3]を 見[み|N5]ながら 金属[きんぞく|N3]の 部品[ぶひん|N3]を 組[く|N3]み立[た|N5]てる。', 'Merakit komponen logam sambil melihat gambar teknik.'],
        ['vcv-10', '取[と|N5]り消[け|N5]す', 'とりけす', 'membatalkan (reservasi/pesanan)', 'v-godan', '予定[よてい|N4]が 変[か|N4]わったので ホテルの 予約[よやく|N4]を 取[と|N5]り消[け|N5]した。', 'Karena jadwal berubah, saya membatalkan reservasi hotel.'],
        ['vcv-11', '当[あ|N4]てはまる', 'あてはまる', 'sesuai / berlaku cocok dengan syarat', 'v-godan', 'この 条件[じょうけん|N3]に 当[あ|N4]てはまる 人[ひと|N5]は 手[て|N5]を 挙[あ|N4]げてください。', 'Yang memenuhi syarat ini harap angkat tangan.'],
        ['vcv-12', '話[はな|N5]し合[あ|N4]う', 'はなしあう', 'berdiskusi bersama', 'v-godan', 'チームで 改善案[かいぜんあん|N3]に ついて 話[はな|N5]し合[あ|N4]った。', 'Berdiskusi bersama tim mengenai usulan perbaikan.'],
        ['vcv-13', '助[たす|N4]け合[あ|N4]う', 'たすけあう', 'saling membantu', 'v-godan', '忙[いそが|N5]しい 時間帯[じかんたい|N3]は スタッフ 同士[どうし|N3]で 助[たす|N4]け合[あ|N4]う。', 'Di jam sibuk sesama staf saling membantu.'],
        ['vcv-14', '書[か|N5]き留[と|N5]める', 'かきとめる', 'mencatat agar tidak lupa', 'v-ichidan', '大切[たいせつ|N4]な 指示[しじ|N3]は すぐ メモ帳[ちょう|N3]に 書[か|N5]き留[と|N5]める。', 'Segera mencatat instruksi penting di buku saku.'],
        ['vcv-15', '飛[と|N4]び出[だ|N5]す', 'とびだす', 'melompat keluar tiba-tiba', 'v-godan', '角[かど|N5]から 自転車[じてんしゃ|N5]が 飛[と|N4]び出[だ|N5]してきて 危[あぶ|N4]なかった。', 'Bahaya sekali tadi ada sepeda meluncur mendadak dari tikungan.'],
        ['vcv-16', '言[い|N5]い換[か|N3]える', 'いいかえる', 'memparafrasekan / menyebut dengan kata lain', 'v-ichidan', '専門用語[せんもんようご|N3]を 簡単[かんたん|N4]な 言葉[ことば|N5]に 言[い|N5]い換[か|N3]えて 説明[せつめい|N4]する。', 'Menjelaskan istilah teknis dengan memparafrasekannya ke kata sederhana.'],
        ['vcv-17', '切[き|N5]り替[か|N3]える', 'きりかえる', 'mengalihkan / mengganti mode/pikiran', 'v-ichidan', '失敗[しっぱい|N4]しても 気持[きも|N4]ちを 切[き|N5]り替[か|N3]えて 次[つぎ|N5]に 活[い|N3]かす。', 'Meski gagal, segera alihkan pikiran positif untuk perbaikan berikutnya.'],
        ['vcv-18', '見送[みおく|N4]る', 'みおくる', 'mengantar kepergian / menunda', 'v-godan', '空港[くうこう|N4]まで 帰国[きこく|N3]する 先輩[せんぱい|N3]を 見送[みおく|N4]りに 行[い|N5]った。', 'Pergi ke bandara mengantar kepulangan senior ke tanah air.'],
      ],
      'N3'
    ),
  },
  {
    id: 'n3-exam-synonyms',
    title: 'Pasangan Sinonim Ujian N3 (言い換え · Moji-Goi)',
    description: '16 kata formal N3 beserta padanan sederhananya — target langsung soal Seksi 4 (言い換え類義) JLPT N3!',
    levelScope: 'N3',
    domain: 'n3-lexicon',
    sourceBindings: [{ slotId: 'jmdict-open', status: 'active' }],
    items: expandTuples(
      [
        ['vsy-01', '直[ただ|N3]ちに', 'ただちに', 'segera / seketika (= すぐに)', 'adv', '異常[いじょう|N3]を 発見[はっけん|N3]したら 直[ただ|N3]ちに 作業[さぎょう|N3]を 止[と|N5]めてください。', 'Jika menemukan kejanggalan, segera hentikan pekerjaan.'],
        ['vsy-02', '非常[ひじょう|N3]に', 'ひじょうに', 'sangat / luar biasa (= とても)', 'adv', 'この 機械[きかい|N3]は 非常[ひじょう|N3]に 高温[こうおん|N3]に なるので 触[さわ|N4]らないこと。', 'Mesin ini menjadi sangat panas, jadi dilarang menyentuhnya.'],
        ['vsy-03', '徐々[じょじょ|N3]に', 'じょじょに', 'berangsur-angsur (= 少しずつ)', 'adv', '新[あたら|N5]しい 生活[せいかつ|N4]にも 徐々[じょじょ|N3]に 慣[な|N4]れてきました。', 'Saya mulai berangsur-angsur terbiasa dengan kehidupan baru.'],
        ['vsy-04', '偶然[ぐうぜん|N3]', 'ぐうぜん', 'kebetulan (= たまたま)', 'adv / noun', '駅[えき|N5]で 偶然[ぐうぜん|N3] 昔[むかし|N4]の クラスメートに 会[あ|N5]った。', 'Saya kebetulan bertemu teman sekelas lama di stasiun.'],
        ['vsy-05', '事前[じぜん|N3]に', 'じぜんに', 'sebelumnya / terlebih dulu (= あらかじめ)', 'adv', '工場[こうじょう|N4]を 見学[けんがく|N4]するには 事前[じぜん|N3]に 予約[よやく|N4]が 必要[ひつよう|N4]だ。', 'Untuk tur pabrik diperlukan reservasi sebelumnya.'],
        ['vsy-06', '迅速[じんそく|N3]に', 'じんそくに', 'dengan cepat tanggap (= 素早く)', 'na-adj / adv', 'クレームに 対[たい|N3]して 迅速[じんそく|N3]に 対応[たいおう|N3]した。', 'Merespons keluhan pelanggan dengan cepat tanggap.'],
        ['vsy-07', '欠点[けってん|N3]', 'けってん', 'kekurangan / kelemahan (= 短所)', 'noun', '自分[じぶん|N4]の 欠点[けってん|N3]を 知[し|N5]って 改善[かいぜん|N3]しようと 努力[どりょく|N3]する。', 'Mengetahui kekurangan diri lalu berusaha memperbaikinya.'],
        ['vsy-08', '修正[しゅうせい|N3]', 'しゅうせい', 'revisi / pembetulan (= 直すこと)', 'n / v-suru', '報告書[ほうこくしょ|N3]の 数字[すうじ|N3]を 修正[しゅうせい|N3]して 再提出[さいていしゅつ|N3]した。', 'Merevisi angka pada laporan lalu mengirimkannya kembali.'],
        ['vsy-09', '把握[はあく|N3]する', 'はあくする', 'memahami utuh / menguasai data (= しっかり理解する)', 'v-suru', '現場[げんば|N3]の 状況[じょうきょう|N3]を 正確[せいかく|N3]に 把握[はあく|N3]しておく。', 'Memahami situasi lapangan secara akurat.'],
        ['vsy-10', '検討[けんとう|N3]する', 'けんとうする', 'mempertimbangkan matang (= よく考える)', 'v-suru', 'いただいた ご提案[ていあん|N3]は 社内[しゃない|N3]で 検討[けんとう|N3]いたします。', 'Usulan Anda akan kami pertimbangkan secara internal.'],
        ['vsy-11', '実施[じっし|N3]する', 'じっしする', 'melaksanakan resmi (= 行う)', 'v-suru', '来月[らいげつ|N5] 防災[ぼうさい|N3]訓練[くんれん|N3]を 実施[じっし|N3]します。', 'Bulan depan kami akan melaksanakan latihan tanggap bencana.'],
        ['vsy-12', '延期[えんき|N3]する', 'えんきする', 'menunda jadwal (= 先延ばしにする)', 'v-suru', '大雨[おおあめ|N5]のため 屋外[おくがい|N3]イベントは 来週[らいしゅう|N5]へ 延期[えんき|N3]された。', 'Akibat hujan lebat, acara luar ruang ditunda ke minggu depan.'],
        ['vsy-13', '省略[しょうりゃく|N3]する', 'しょうりゃくする', 'melewatkan / meringkas (= 省く)', 'v-suru', '安全[あんぜん|N4]チェックの 工程[こうてい|N3]は 決[けっ|N3]して 省略[しょうりゃく|N3]しないこと。', 'Jangan pernah melewatkan tahapan pengecekan keselamatan.'],
        ['vsy-14', '厳守[げんしゅ|N3]する', 'げんしゅする', 'mematuhi ketat (= 必ず守る)', 'v-suru', '提出[ていしゅつ|N3] 期限[きげん|N3]を 厳守[げんしゅ|N3]してください。', 'Harap patuhi batas waktu pengumpulan secara ketat.'],
        ['vsy-15', '解消[かいしょう|N3]する', 'かいしょうする', 'menghilangkan beban/stres (= なくす)', 'v-suru', '休日[きゅうじつ|N3]は 散歩[さんぽ|N5]をして ストレスを 解消[かいしょう|N3]します。', 'Di hari libur saya berjalan-jalan untuk menghilangkan stres.'],
        ['vsy-16', '必須[ひっす|N3]', 'ひっす', 'wajib mutlak (= 絶対に必要)', 'noun / na-adj', 'この 現場[げんば|N3]では ヘルメット 着用[ちゃくよう|N3]が 必須[ひっす|N3]です。', 'Di lokasi ini pemakaian helm adalah kewajiban mutlak.'],
      ],
      'N3'
    ),
  },
  {
    id: 'n3-kanji-affixes',
    title: 'Prefiks & Sufiks Kanji Produktif N3 (無・不・未・再・的・化・性)',
    description: '16 kata kunci pembentuk kosakata N3 — pahami 7 imbuhan ini untuk menebak ratusan kata baru secara otomatis (DIJG App. 5).',
    levelScope: 'N3',
    domain: 'n3-lexicon',
    sourceBindings: [
      { slotId: 'jmdict-open', status: 'active' },
      { slotId: 'dijg', ref: 'DIJG · Appendix 5 Affixes (p. 679)', status: 'active' },
    ],
    items: expandTuples(
      [
        ['vaf-01', '無断[むだん|N3]', 'むだん', 'tanpa izin / tanpa kabar (無 = tanpa)', 'noun', '無断[むだん|N3] 欠勤[けっきん|N3]は 厳[きび|N3]しく 注意[ちゅうい|N4]されます。', 'Absen kerja tanpa kabar ditegur dengan tegas.'],
        ['vaf-02', '無料[むりょう|N4]', 'むりょう', 'gratis / tanpa biaya (無 = tanpa)', 'noun', '社員[しゃいん|N4] 食堂[しょくどう|N5]の お茶[ちゃ|N5]は 無料[むりょう|N4]です。', 'Teh di kantin karyawan gratis.'],
        ['vaf-03', '不足[ふそく|N3]', 'ふそく', 'kekurangan / defisit (不 = tidak/kurang)', 'n / v-suru', '人手[ひとで|N3] 不足[ふそく|N3]の 業界[ぎょうかい|N3]で 外国人[がいこくじん|N5]が 活躍[かつやく|N3]している。', 'Pekerja asing berperan aktif di industri yang kekurangan tenaga kerja.'],
        ['vaf-04', '不注意[ふちゅうい|N3]', 'ふちゅうい', 'kecerobohan / kurang hati-hati (不 = tidak)', 'noun / na-adj', '少[すこ|N5]しの 不注意[ふちゅうい|N3]が 大[おお|N5]きな 事故[じこ|N4]に つながる。', 'Sedikit kecerobohan bisa berujung kecelakaan besar.'],
        ['vaf-05', '未経験[みけいけん|N3]', 'みけいけん', 'belum berpengalaman (未 = belum)', 'noun', '未経験[みけいけん|N3]でも 丁寧[ていねい|N4]に 研修[けんしゅう|N3]するので 安心[あんしん|N4]してください。', 'Meski belum berpengalaman, ada pelatihan teliti jadi tenang saja.'],
        ['vaf-06', '未満[みまん|N3]', 'みまん', 'kurang dari / tidak termasuk batasnya (未 = belum)', 'suffix', '6歳[ろくさい|N5] 未満[みまん|N3]の 子供[こども|N5]は 入場[にゅうじょう|N3] 無料[むりょう|N4]です。', 'Anak usia di bawah 6 tahun (5 tahun ke bawah) gratis masuk.'],
        ['vaf-07', '再確認[さいかくにん|N3]', 'さいかくにん', 'konfirmasi ulang (再 = kembali/ulang)', 'n / v-suru', '出荷[しゅっか|N3]の 前[まえ|N5]に 数量[すうりょう|N3]を 再確認[さいかくにん|N3]します。', 'Mengonfirmasi ulang jumlah barang sebelum pengiriman.'],
        ['vaf-08', '再発[さいはつ|N3]', 'さいはつ', 'terjadi kembali / kambuh (再 = ulang)', 'n / v-suru', '同[おな|N5]じ ミスの 再発[さいはつ|N3]を 防[ふせ|N3]ぐ 仕組[しく|N3]みを 作[つく|N5]った。', 'Membuat sistem untuk mencegah kesalahan yang sama terulang kembali.'],
        ['vaf-09', '具体的[ぐたいてき|N3]', 'ぐたいてき', 'konkret / spesifik (〜的 = bersifat)', 'na-adj', '面接[めんせつ|N3]では 具体的[ぐたいてき|N3]な エピソードを 話[はな|N5]すと 伝[つた|N4]わりやすい。', 'Di wawancara, menceritakan contoh konkret lebih mudah dipahami.'],
        ['vaf-10', '効率的[こうりつてき|N3]', 'こうりつてき', 'efisien (〜的 = bersifat)', 'na-adj', '道具[どうぐ|N4]を 整理[せいり|N3]すれば 作業[さぎょう|N3]が 効率的[こうりつてき|N3]に なる。', 'Jika perkakas ditata rapi, pekerjaan menjadi efisien.'],
        ['vaf-11', '自動化[じどうか|N3]', 'じどうか', 'otomatisasi (〜化 = proses menjadi)', 'n / v-suru', '工場[こうじょう|N4]の 梱包[こんぽう|N3] ラインの 自動化[じどうか|N3]が 進[すす|N4]んでいる。', 'Otomatisasi jalur pengemasan pabrik sedang berkembang.'],
        ['vaf-12', '高齢化[こうれいか|N3]', 'こうれいか', 'penuaan populasi (〜化 = menjadi)', 'n / v-suru', '高齢化[こうれいか|N3]に 伴[ともな|N3]い、介護[かいご|N3] スタッフの 需要[じゅよう|N3]が 高[たか|N5]まっている。', 'Seiring penuaan populasi, kebutuhan staf Kaigo makin meningkat.'],
        ['vaf-13', '可能性[かのうせい|N3]', 'かのうせい', 'kemungkinan / potensi (〜性 = sifat)', 'noun', '台風[たいふう|N4]で 電車[でんしゃ|N5]が 止[と|N5]まる 可能性[かのうせい|N3]が ある。', 'Ada kemungkinan kereta berhenti akibat topan.'],
        ['vaf-14', '安全性[あんぜんせい|N3]', 'あんぜんせい', 'tingkat keamanan / keselamatan (〜性 = sifat)', 'noun', '製品[せいひん|N3]の 安全性[あんぜんせい|N3]を 厳[きび|N3]しく 検査[けんさ|N3]する。', 'Memeriksa tingkat keamanan produk dengan ketat.'],
        ['vaf-15', '該当[がいとう|N3]する', 'がいとうする', 'termasuk / memenuhi kriteria', 'v-suru', '該当[がいとう|N3]する 項目[こうもく|N3]に チェックを 入[い|N5]れてください。', 'Harap beri tanda centang pada poin yang sesuai kriteria Anda.'],
        ['vaf-16', '以上[いじょう|N4] / 以下[いか|N4]', 'いじょう / いか', 'lebih dari atau sama dengan (≥) / kurang dari atau sama dengan (≤)', 'noun', '体温[たいおん|N3]が 37.5度[ど|N4] 以上[いじょう|N4]の ときは 出勤[しゅっきん|N3]を 控[ひか|N3]えること。', 'Jika suhu tubuh 37,5°C ke atas, harap menahan diri tidak masuk kerja.'],
      ],
      'N3'
    ),
  },
];
