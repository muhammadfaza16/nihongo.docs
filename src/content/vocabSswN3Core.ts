import type { VocabCluster } from './schema';

/**
 * Expanded SSW Technical Operations & High-Yield JLPT N3 Discourse Vocabulary.
 */
export const VOCAB_SSW_N3_CORE: VocabCluster[] = [
  {
    id: 'sec-ssw-field-ops',
    title: 'Operasional Lapangan SSW (Alat, Dapur, Hotel & Operan Shift)',
    description: 'Istilah kerja harian lintas sektor SSW: perkakas tangan, higienitas dapur/restoran, resepsionis hotel, dan operan shift Kaigo.',
    levelScope: 'N4–N3',
    domain: 'sectors',
    sourceBindings: [{ slotId: 'jmdict-open', status: 'active' }],
    items: [
      { id: 'vso-01', wordJp: '検品[けんぴん|N3] / 仕分[しわ|N3]け / パレット', reading: 'けんぴん / しわけ / ぱれっと', meaningId: 'pengecekan fisik barang / penyortiran per tujuan / palet alas barang gudang', pos: 'n / v-suru', level: 'N3', pareto: 'core', exampleJp: '届[とど|N4]いた 商品[しょうひん|N4]を 検品[けんぴん|N3]して 店[みせ|N5]ごとに 仕分[しわ|N3]けします。', exampleId: 'Mengecek fisik barang yang tiba lalu menyortirnya per cabang toko.' },
      { id: 'vso-02', wordJp: 'スパナ / ペンチ / ハンマー / メジャー', reading: 'すぱな / ぺんち / はんまー / めじゃー', meaningId: 'kunci pas / tang penjepit / palu / meteran gulung pengukur', pos: 'noun', level: 'N3', pareto: 'core', exampleJp: '緩[ゆる|N3]んだ ボルトを スパナで しっかり 締[し|N3]め直[なお|N4]します。', exampleId: 'Mengencangkan ulang baut yang longgar dengan kunci pas.' },
      { id: 'vso-03', wordJp: '切断[せつだん|N3] / 研磨[けんま|N3] / 塗装[とそう|N3]', reading: 'せつだん / けんま / とそう', meaningId: 'pemotongan material / pengamplasan・pemolesan / pengecatan', pos: 'n / v-suru', level: 'N3', pareto: 'high-yield', exampleJp: '金属[きんぞく|N3]を 研磨[けんま|N3]するときは 粉[こな|N4]が 飛[と|N4]ぶので 防塵[ぼうじん|N3]マスクを します。', exampleId: 'Saat memoles logam, serbuknya beterbangan sehingga wajib memakai masker anti-debu.' },
      { id: 'vso-04', wordJp: '水漏[みずも|N3]れ / 異常音[いじょうおん|N3] / メーター', reading: 'みずもれ / いじょうおん / めーたー', meaningId: 'kebocoran air / suara mesin tidak normal / jarum・angka indikator tekanan/suhu', pos: 'noun', level: 'N3', pareto: 'core', exampleJp: 'パイプの 水漏[みずも|N3]れを 見[み|N5]つけたので バルブを 閉[し|N5]めました。', exampleId: 'Karena menemukan kebocoran air pada pipa, saya menutup katup kerannya.' },
      { id: 'vso-05', wordJp: '原材料[げんざいりょう|N3] / 殺菌[さっきん|N3] / 盛[も|N3]り付[つ|N4]け', reading: 'げんざいりょう / さっきん / もりつけ', meaningId: 'bahan baku makanan / sterilisasi pembunuh bakteri / penataan hidangan di piring', pos: 'n / v-suru', level: 'N3', pareto: 'core', exampleJp: 'まな板[いた|N3]と 包丁[ほうちょう|N3]は 肉用[にくよう|N4]と 野菜用[やさいよう|N4]に 分[わ|N4]けて 殺菌[さっきん|N3]します。', exampleId: 'Talenan dan pisau dapur dipisahkan antara khusus daging dan sayur lalu disterilkan.' },
      { id: 'vso-06', wordJp: '配膳[はいぜん|N3] / 下膳[げぜん|N3] / テイクアウト', reading: 'はいぜん / げぜん / ていくあうと', meaningId: 'mengantar sajian ke meja / mengangkat piring kotor / bungkus bawa pulang (お持ち帰り)', pos: 'n / v-suru', level: 'N3', pareto: 'high-yield', exampleJp: '店内[てんない|N3]で お召[め|N4]し上[あ|N5]がりですか、テイクアウトですか。', exampleId: 'Apakah dimakan di dalam restoran, atau dibungkus bawa pulang?' },
      { id: 'vso-07', wordJp: 'フロント / 荷物預[にもつあず|N3]かり / アメニティ', reading: 'ふろんと / にもつあずかり / あめにてぃ', meaningId: 'resepsionis hotel / penitipan koper tamu / perlengkapan mandi kamar hotel (sikat gigi/handuk)', pos: 'noun', level: 'N3', pareto: 'high-yield', exampleJp: 'チェックイン 前[まえ|N5]でも フロントで お荷物[にもつ|N4]を お預[あず|N3]かりいたします。', exampleId: 'Sebelum jam check-in pun kami dapat menitipkan koper Anda di resepsionis.' },
      { id: 'vso-08', wordJp: '申[もう|N4]し送[おく|N4]り / 記録[きろく|N3] / ナースコール', reading: 'もうしおくり / きろく / なーすこーる', meaningId: 'serah-terima informasi antar-shift (operan jaga!) / pencatatan log / bel panggil perawat/kaigo', pos: 'n / v-suru', level: 'N3', pareto: 'core', note: '申し送り sangat penting di Kaigo, rumah sakit, maupun pabrik 24 jam!', exampleJp: '夜勤[やきん|N3]の スタッフへ 利用者様[りようしゃさま|N3]の 体調[たいちょう|N3]を 申[もう|N4]し送[おく|N4]りします。', exampleId: 'Menyampaikan operan kondisi kesehatan lansia kepada staf shift malam.' },
      { id: 'vso-09', wordJp: '認知症[にんちしょう|N3] / 誤嚥[ごえん|N3] / 体位変換[たいいへんかん|N3]', reading: 'にんちしょう / ごえん / たいいへんかん', meaningId: 'demensia pikun lansia / salah telan masuk saluran napas / mengubah posisi tidur pasien (cegah luka baring)', pos: 'noun', level: 'N3', pareto: 'high-yield', exampleJp: '誤嚥[ごえん|N3]を 防[ふせ|N3]ぐために、姿勢[しせい|N3]を 起[お|N5]こしてから 少[すこ|N5]しずつ 食[た|N5]べていただきます。', exampleId: 'Demi mencegah tersedak ke paru-paru, tegakkan postur duduk lansia dulu baru disuapi sedikit demi sedikit.' },
    ],
  },
  {
    id: 'sec-n3-abstract-nouns',
    title: 'Kata Benda Abstrak & Analisis Wacana (JLPT N3)',
    description: 'Kata benda konseptual yang mendominasi teks bacaan (Dokkai) dan soal kosakata JLPT N3.',
    levelScope: 'N3',
    domain: 'n3-lexicon',
    sourceBindings: [{ slotId: 'jmdict-open', status: 'active' }],
    items: [
      { id: 'vna-01', wordJp: '影響[えいきょう|N3] (を与[あた|N3]える / を受[う|N4]ける)', reading: 'えいきょう', meaningId: 'pengaruh・dampak (memberi dampak / terkena dampak)', pos: 'n / v-suru', level: 'N3', pareto: 'core', exampleJp: '睡眠不足[すいみんぶそく|N3]は 作業[さぎょう|N3]の 安全[あんぜん|N4]に 悪[わる|N5]い 影響[えいきょう|N3]を 与[あた|N3]えます。', exampleId: 'Kurang tidur memberikan dampak buruk bagi keselamatan kerja.' },
      { id: 'vna-02', wordJp: '原因[げんいん|N4] / 理由[りゆう|N4] / 効果[こうか|N3]', reading: 'げんいん / りゆう / こうか', meaningId: 'penyebab teknis masalah / alasan keputusan / efek khasiat・hasil positif', pos: 'noun', level: 'N3', pareto: 'core', exampleJp: '事故[じこ|N4]の 原因[げんいん|N4]を 調[しら|N4]べて 再発防止[さいはつぼうし|N3]の 対策[たいさく|N3]を 立[た|N5]てます。', exampleId: 'Menyelidiki penyebab kecelakaan lalu menyusun langkah pencegahan agar tak terulang.' },
      { id: 'vna-03', wordJp: '目的[もくてき|N3] / 手段[しゅだん|N3] / 工夫[くふう|N3]', reading: 'もくてき / しゅだん / くふう', meaningId: 'tujuan sasaran / cara・sarana / akal kreatif・inovasi praktis', pos: 'n / v-suru', level: 'N3', pareto: 'core', exampleJp: 'ミスを 減[へ|N3]らすために ラベルの 色[いろ|N5]を 分[わ|N4]ける 工夫[くふう|N3]を しました。', exampleId: 'Demi mengurangi salah ambil, kami membuat inovasi praktis dengan membedakan warna label.' },
      { id: 'vna-04', wordJp: '特徴[とくちょう|N3] / 共通点[きょうつうてん|N3] / 傾向[けいこう|N3]', reading: 'とくちょう / きょうつうてん / けいこう', meaningId: 'ciri khas karakteristik / titik persamaan / kecenderungan tren', pos: 'noun', level: 'N3', pareto: 'core', exampleJp: '最近[さいきん|N4]は 現金[げんきん|N3]を 使[つか|N5]わない 人[ひと|N5]が 増[ふ|N4]える 傾向[けいこう|N3]に ある。', exampleId: 'Belakangan ini ada kecenderungan makin banyak orang tidak memakai uang tunai.' },
      { id: 'vna-05', wordJp: '割合[わりあい|N3] / 平均[へいきん|N3] / 基準[きじゅん|N3]', reading: 'わりあい / へいきん / きじゅん', meaningId: 'persentase・rasio / rata-rata / standar tolok ukur', pos: 'noun', level: 'N3', pareto: 'core', exampleJp: '品質[ひんしつ|N3]の 基準[きじゅん|N3]を 満[み|N3]たしていない 製品[せいひん|N3]は 出荷[しゅっか|N3]できません。', exampleId: 'Produk yang tidak memenuhi standar kualitas tidak boleh dikirim keluar.' },
      { id: 'vna-06', wordJp: '条件[じょうけん|N3] / 規則[きそく|N4] / 制限[せいげん|N3]', reading: 'じょうけん / きそく / せいげん', meaningId: 'syarat ketentuan / peraturan tata tertib / batasan limit', pos: 'n / v-suru', level: 'N3', pareto: 'core', exampleJp: '寮[りょう|N4]の 規則[きそく|N4]と 門限[もんげん|N3]を きちんと 守[まも|N3]ってください。', exampleId: 'Harap patuhi peraturan asrama dan jam malam dengan tertib.' },
      { id: 'vna-07', wordJp: '状況[じょうきょう|N3] / 環境[かんきょう|N3] / 雰囲気[ふんいき|N3]', reading: 'じょうきょう / かんきょう / ふんいき', meaningId: 'situasi perkembangan saat ini / lingkungan sekitar / suasana atmosfer tempat', pos: 'noun', level: 'N3', pareto: 'core', exampleJp: '私[わたし|N5]の 職場[しょくば|N3]は 雰囲気[ふんいき|N3]が よくて 質問[しつもん|N5]しやすい 環境[かんきょう|N3]です。', exampleId: 'Tempat kerja saya suasananya bagus dan lingkungannya enak untuk bertanya.' },
    ],
  },
  {
    id: 'sec-n3-discourse-verbs',
    title: 'Verba Argumentasi, Solusi & Sikap Kerja (JLPT N3)',
    description: 'Kata kerja level menengah N3 untuk menyelesaikan masalah, menyampaikan opini, dan mengelola tugas.',
    levelScope: 'N3',
    domain: 'n3-lexicon',
    sourceBindings: [{ slotId: 'jmdict-open', status: 'active' }],
    items: [
      { id: 'vnd-01', wordJp: '解決[かいけつ|N3]する / 対応[たいおう|N3]する', reading: 'かいけつする / たいおうする', meaningId: 'menyelesaikan masalah hingga tuntas / menangani・merespons situasi (に)', pos: 'v-suru', level: 'N3', pareto: 'core', exampleJp: 'みんなで 協力[きょうりょく|N3]して トラブルを 早[はや|N5]く 解決[かいけつ|N3]できました。', exampleId: 'Berkat kerja sama semuanya, masalahnya dapat cepat diselesaikan.' },
      { id: 'vnd-02', wordJp: '努力[どりょく|N3]する / 我慢[がまん|N3]する / 後悔[こうかい|N3]する', reading: 'どりょくする / がまんする / こうかいする', meaningId: 'berusaha keras / menahan diri・sabar (tidak menahan sakit di kerja!) / menyesal', pos: 'v-suru', level: 'N3', pareto: 'core', exampleJp: '痛[いた|N4]みを 我慢[がまん|N3]して 働[はたら|N4]くと もっと 悪化[あっか|N3]するので 報告[ほうこく|N3]してください。', exampleId: 'Kalau bekerja sambil menahan rasa sakit justru makin parah, jadi harap melapor.' },
      { id: 'vnd-03', wordJp: '賛成[さんせい|N4]する ↔ 反対[はんたい|N4]する · 認[みと|N3]める', reading: 'さんせいする ↔ はんたいする · みとめる', meaningId: 'setuju (に) ↔ menentang (に) · mengakui・menyetujui', pos: 'verb', level: 'N3', pareto: 'core', exampleJp: 'ミスを 隠[かく|N3]さないで 正直[しょうじき|N3]に 認[みと|N3]めることが 大切[たいせつ|N4]です。', exampleId: 'Penting untuk mengakui kesalahan secara jujur tanpa menyembunyikannya.' },
      { id: 'vnd-04', wordJp: '信頼[しんらい|N3]する / 感謝[かんしゃ|N3]する / 尊敬[そんけい|N3]する', reading: 'しんらいする / かんしゃする / そんけいする', meaningId: 'mempercayai penuh / berterima kasih mendalam (に) / menghormati', pos: 'v-suru', level: 'N3', pareto: 'core', exampleJp: 'いつも 親切[しんせつ|N4]に 教[おし|N5]えてくださる 先輩方[せんぱいがた|N3]に 感謝[かんしゃ|N3]しています。', exampleId: 'Saya sangat berterima kasih kepada para senior yang selalu mengajari dengan ramah.' },
      { id: 'vnd-05', wordJp: '節約[せつやく|N3]する / 集中[しゅうちゅう|N3]する / 緊張[きんちょう|N3]する', reading: 'せつやくする / しゅうちゅうする / きんちょうする', meaningId: 'menghemat (uang/listrik/air) / berkonsentrasi (に) / gugup tegang', pos: 'v-suru', level: 'N3', pareto: 'core', exampleJp: '自炊[じすい|N3]を して 食費[しょくひ|N3]を 節約[せつやく|N3]しています。', exampleId: 'Saya memasak sendiri untuk menghemat biaya makan.' },
      { id: 'vnd-06', wordJp: '提出[ていしゅつ|N3]する / 申請[しんせい|N3]する / 許可[きょか|N3]する', reading: 'ていしゅつする / しんせいする / きょかする', meaningId: 'menyerahkan dokumen・tugas / mengajukan permohonan resmi / mengizinkan', pos: 'v-suru', level: 'N3', pareto: 'core', exampleJp: '期限[きげん|N3]までに ビザ更新[こうしん|N3]の 書類[しょるい|N3]を 入管[にゅうかん|N3]に 提出[ていしゅつ|N3]します。', exampleId: 'Menyerahkan dokumen perpanjangan visa ke Imigrasi sebelum tenggat waktu.' },
      { id: 'vnd-07', wordJp: '保存[ほぞん|N3]する / 削除[さくじょ|N3]する / 維持[いじ|N3]する', reading: 'ほぞんする / さくじょする / いじする', meaningId: 'menyimpan (makanan/data) / menghapus / mempertahankan kondisi・kualitas', pos: 'v-suru', level: 'N3', pareto: 'core', exampleJp: '開封後[かいふうご|N3]は 10度以下[じゅうどいか|N4]の 冷蔵庫[れいぞうこ|N5]で 保存[ほぞん|N3]してください。', exampleId: 'Setelah kemasan dibuka, harap simpan di dalam kulkas bersuhu di bawah 10 derajat.' },
      { id: 'vnd-08', wordJp: '発生[はっせい|N3]する / 防止[ぼうし|N3]する / 回復[かいふく|N3]する', reading: 'はっせいする / ぼうしする / かいふくする', meaningId: 'terjadi・muncul (masalah/bencana) / mencegah terjadinya / pulih sembuh', pos: 'v-suru', level: 'N3', pareto: 'core', exampleJp: '労働災害[ろうどうさいがい|N3]を 防止[ぼうし|N3]するために 毎朝[まいあさ|N5] 指差呼称[しさこしょう|N3]を 行[おこな|N3]います。', exampleId: 'Demi mencegah kecelakaan kerja, setiap pagi kami melakukan tunjuk-sebut (shisa koshou).' },
    ],
  },
];
