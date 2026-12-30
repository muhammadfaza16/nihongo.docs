import type { ExampleSentence } from './schema';

/**
 * Additional contrasting examples merged into grammar entries so omnibus and
 * previously 1-example entries demonstrate every sub-pattern (+ / - / nuance).
 */
export const GRAMMAR_EXTRA_EXAMPLES: Record<string, ExampleSentence[]> = {
  'basic-particles-pack': [
    {
      id: 'bpp-ex-2',
      jp: '机[つくえ|N5]の上[うえ|N5]にノートやペンなどが置[お|N4]いてある。',
      romaji: 'Tsukue no ue ni nooto ya pen nado ga oite aru.',
      idTranslation: 'Di atas meja diletakkan buku catatan, pena, dan sebagainya (contoh sebagian).',
      register: 'plain',
      source: 'original-docs',
    },
    {
      id: 'bpp-ex-3',
      jp: 'この店[みせ|N5]は朝[あさ|N5]9時[じ|N5]から夜[よる|N5]8時[じ|N5]まで開[あ|N5]いている。',
      romaji: 'Kono mise wa asa kuji kara yoru hachiji made aite iru.',
      idTranslation: 'Toko ini buka dari jam 9 pagi sampai jam 8 malam.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'souda-youda-rashii': [
    {
      id: 'syr-ex-3',
      jp: '空[そら|N5]が暗[くら|N4]くなってきた。もうすぐ雨[あめ|N5]が降[ふ|N5]りそうだ。',
      romaji: 'Sora ga kuraku natte kita. Mou sugu ame ga furisou da.',
      idTranslation: 'Langit mulai gelap. Kelihatannya sebentar lagi akan turun hujan (tanda visual langsung).',
      register: 'plain',
      source: 'original-docs',
    },
    {
      id: 'syr-ex-4',
      jp: '天気予報[てんきよほう|N4]によると、明日[あした|N5]は涼[すず|N4]しくなるそうだ。',
      romaji: 'Tenki yohou ni yoru to, ashita wa suzushiku naru sou da.',
      idTranslation: 'Menurut prakiraan cuaca, katanya besok akan menjadi sejuk (kabar dari sumber).',
      register: 'plain',
      source: 'original-docs',
    },
    {
      id: 'syr-ex-5',
      jp: '駅[えき|N5]の前[まえ|N5]が混[こ|N4]んでいる。何[なに|N5]か事故[じこ|N4]があったようだ。',
      romaji: 'Eki no mae ga konde iru. Nanika jiko ga atta you da.',
      idTranslation: 'Depan stasiun macet. Sepertinya telah terjadi suatu kecelakaan (dugaan dari bukti).',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'verb-suffix-pack': [
    {
      id: 'vsp-ex-2',
      jp: '説明[せつめい|N4]が長[なが|N5]すぎて、途中[とちゅう|N3]で分[わ|N5]からなくなった。',
      romaji: 'Setsumei ga nagasugite, tochuu de wakaranaku natta.',
      idTranslation: 'Penjelasannya terlalu panjang sehingga di tengah jalan saya jadi tidak paham.',
      register: 'plain',
      source: 'original-docs',
    },
    {
      id: 'vsp-ex-3',
      jp: 'このペンは軽[かる|N5]くて書[か|N5]きやすい。まず一度[いちど|N5]使[つか|N5]ってみて。',
      romaji: 'Kono pen wa karukute kakiyasui. Mazu ichido tsukatte mite.',
      idTranslation: 'Pena ini ringan dan enak dipakai menulis. Coba pakai sekali dulu deh.',
      register: 'casual',
      source: 'original-docs',
    },
  ],
  'role-markers-n3': [
    {
      id: 'rm-ex-3',
      jp: '独学[どくがく|N3]の学習者[がくしゅうしゃ|N3]にとって、例文[れいぶん|N3]の質[しつ|N3]はとても重要[じゅうよう|N3]だ。',
      romaji: 'Dokugaku no gakushuusha ni totte, reibun no shitsu wa totemo juuyou da.',
      idTranslation: 'Bagi pembelajar otodidak, kualitas contoh kalimat sangatlah penting.',
      register: 'plain',
      source: 'original-docs',
    },
    {
      id: 'rm-ex-4',
      jp: '国[くに|N5]によって、食文化[しょくぶんか|N3]や挨拶[あいさつ|N4]の習慣[しゅうかん|N3]が違[ちが|N5]う。',
      romaji: 'Kuni ni yotte, shokubunka ya aisatsu no shuukan ga chigau.',
      idTranslation: 'Tergantung negaranya, budaya makan dan kebiasaan salam berbeda-beda.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'contrast-connectors-n3': [
    {
      id: 'cc-ex-3',
      jp: '兄[あに|N5]が外[そと|N5]で遊[あそ|N5]ぶのが好[す|N5]きなのに対[たい|N3]して、弟[おとうと|N5]は家[いえ|N5]で本[ほん|N5]を読[よ|N5]むのが好[す|N5]きだ。',
      romaji: 'Ani ga soto de asobu no ga suki na no ni taishite, otouto wa ie de hon o yomu no ga suki da.',
      idTranslation: 'Sementara kakak suka bermain di luar, sebaliknya adik suka membaca buku di rumah.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'degree-hodo-kurai': [
    {
      id: 'dhk-ex-2',
      jp: '今年[ことし|N5]の夏[なつ|N5]は、去年[きょねん|N5]ほど暑[あつ|N5]くない。',
      romaji: 'Kotoshi no natsu wa, kyonen hodo atsukunai.',
      idTranslation: 'Musim panas tahun ini tidak sepanas tahun lalu.',
      register: 'plain',
      source: 'original-docs',
    },
    {
      id: 'dhk-ex-3',
      jp: '1時間[じかん|N5]も並[なら|N4]ぶくらいなら、別[べつ|N4]の店[みせ|N5]へ行[い|N5]ったほうがいい。',
      romaji: 'Ichijikan mo narabu kurai nara, betsu no mise e itta hou ga ii.',
      idTranslation: 'Daripada harus antre sampai 1 jam, lebih baik pergi ke restoran lain.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'quote-to-omou': [
    {
      id: 'qto-ex-2',
      jp: '明日[あした|N5]の会議[かいぎ|N4]に田中[たなか|N5]さんが来[く|N5]るかどうか、まだ分[わ|N5]からない。',
      romaji: 'Ashita no kaigi ni Tanaka-san ga kuru ka dou ka, mada wakaranai.',
      idTranslation: 'Saya belum tahu apakah Tanaka akan datang ke rapat besok atau tidak.',
      register: 'plain',
      source: 'original-docs',
    },
    {
      id: 'qto-ex-3',
      jp: '次[つぎ|N5]の電車[でんしゃ|N5]が何時[なんじ|N5]に出[で|N5]るか教[おし|N5]えてください。',
      romaji: 'Tsugi no densha ga nanji ni deru ka oshiete kudasai.',
      idTranslation: 'Tolong beri tahu jam berapa kereta berikutnya berangkat.',
      register: 'polite',
      source: 'original-docs',
    },
  ],
  'nagara-time': [
    {
      id: 'nt-ex-2',
      jp: '寝[ね|N5]る前[まえ|N5]に、必[かなら|N4]ず電気[でんき|N5]を消[け|N5]します。',
      romaji: 'Neru mae ni, kanarazu denki o keshimasu.',
      idTranslation: 'Sebelum tidur, saya selalu mematikan lampu.',
      register: 'polite',
      source: 'original-docs',
    },
    {
      id: 'nt-ex-3',
      jp: '仕事[しごと|N5]が終[お|N4]わったあとで、一緒[いっしょ|N5]に食事[しょくじ|N4]に行[い|N5]こう。',
      romaji: 'Shigoto ga owatta ato de, issho ni shokuji ni ikou.',
      idTranslation: 'Setelah pekerjaan selesai, ayo pergi makan bersama.',
      register: 'casual',
      source: 'original-docs',
    },
  ],
  'kara-vs-node': [
    {
      id: 'kvn-ex-2',
      jp: 'もう遅[おそ|N4]いから、そろそろ帰[かえ|N5]ろうよ。',
      romaji: 'Mou osoi kara, sorosoro kaerou yo.',
      idTranslation: 'Sudah larut nih, yuk pulang sekarang (alasan subjektif + ajakan → から).',
      register: 'casual',
      source: 'original-docs',
    },
  ],
  'noni-temo': [
    {
      id: 'nvst-ex-2',
      jp: 'たとえ雨[あめ|N5]が降[ふ|N5]っても、明日[あした|N5]の練習[れんしゅう|N5]は予定[よてい|N4]どおり行[おこな|N3]う。',
      romaji: 'Tatoe ame ga futte mo, ashita no renshuu wa yotei doori okonau.',
      idTranslation: 'Sekalipun turun hujan, latihan besok tetap dilaksanakan sesuai jadwal.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'permission-prohibition': [
    {
      id: 'pp-ex-2',
      jp: 'ここで写真[しゃしん|N5]を撮[と|N5]ってはいけません。',
      romaji: 'Koko de shashin o totte wa ikemasen.',
      idTranslation: 'Dilarang mengambil foto di sini.',
      register: 'polite',
      source: 'original-docs',
    },
  ],
  'obligation-noneed': [
    {
      id: 'on-ex-2',
      jp: '明日[あした|N5]は在宅[ざいたく|N3]なので、スーツを着[き|N5]なくてもいいです。',
      romaji: 'Ashita wa zaitaku na node, suutsu o kinakutemo ii desu.',
      idTranslation: 'Karena besok kerja dari rumah, tidak perlu memakai jas.',
      register: 'polite',
      source: 'original-docs',
    },
  ],
  'tai-tagaru': [
    {
      id: 'tt-ex-2',
      jp: '妹[いもうと|N5]は新[あたら|N5]しいカメラを欲[ほ|N5]しがっている。',
      romaji: 'Imouto wa atarashii kamera o hoshigatte iru.',
      idTranslation: 'Adik perempuan saya kelihatan sangat menginginkan kamera baru (orang ketiga → がっている).',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'passive-voice': [
    {
      id: 'pv-ex-2',
      jp: '帰[かえ|N5]り道[みち|N5]で急[きゅう|N4]に雨[あめ|N5]に降[ふ|N5]られて、服[ふく|N5]がぬれてしまった。',
      romaji: 'Kaerimichi de kyuu ni ame ni furarete, fuku ga nurete shimatta.',
      idTranslation: 'Di jalan pulang saya mendadak kehujanan sampai baju basah kuyup (pasif merugikan).',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'causative-voice': [
    {
      id: 'cv-ex-2',
      jp: '風邪[かぜ|N5]をひいたので、今日[きょう|N5]は早[はや|N5]めに帰[かえ|N5]らせていただけますか。',
      romaji: 'Kaze o hiita node, kyou wa hayame ni kaerasete itadakemasu ka.',
      idTranslation: 'Karena masuk angin, bolehkah saya izin pulang lebih awal hari ini? (minta izin sopan).',
      register: 'formal',
      source: 'original-docs',
    },
  ],
  'keigo-core': [
    {
      id: 'kg-ex-3',
      jp: '私[わたし|N5]が明日[あした|N5]10時[じ|N5]に御社[おんしゃ|N3]へ伺[うかが|N3]います。',
      romaji: 'Watashi ga ashita juuji ni onsha e ukagaimasu.',
      idTranslation: 'Saya akan berkunjung ke perusahaan Anda besok pukul 10 (謙譲語 untuk diri sendiri).',
      register: 'formal',
      source: 'original-docs',
    },
  ],
  'shika-dake': [
    {
      id: 'sd-ex-2',
      jp: '時間[じかん|N5]がないので、大事[だいじ|N4]な点[てん|N3]だけ説明[せつめい|N4]します。',
      romaji: 'Jikan ga nai node, daiji na ten dake setsumei shimasu.',
      idTranslation: 'Karena tidak ada waktu, saya akan menjelaskan poin pentingnya saja (netral → だけ).',
      register: 'polite',
      source: 'original-docs',
    },
  ],
  'plan-intention': [
    {
      id: 'pi-ex-2',
      jp: '週末[しゅうまつ|N4]は家[いえ|N5]でゆっくり休[やす|N5]むつもりだったが、急[きゅう|N4]な用事[ようじ|N4]が入[はい|N5]った。',
      romaji: 'Shuumatsu wa ie de yukkuri yasumu tsumori datta ga, kyuu na youji ga haitta.',
      idTranslation: 'Akhir pekan tadinya saya berencana santai di rumah, tapi mendadak ada urusan.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'advice-imperative': [
    {
      id: 'ai-ex-2',
      jp: 'ここは工事中[こうじちゅう|N3]だ。危[あぶ|N5]ないから入[はい|N5]るな！',
      romaji: 'Koko wa koujichuu da. Abunai kara hairu na!',
      idTranslation: 'Di sini sedang ada konstruksi. Berbahaya, jangan masuk! (禁止形).',
      register: 'casual',
      source: 'original-docs',
    },
  ],
  'comparison-superlative': [
    {
      id: 'cs-ex-2',
      jp: '四季[しき|N3]の中[なか|N5]で、秋[あき|N5]が一番[いちばん|N5]過[す|N4]ごしやすい。',
      romaji: 'Shiki no naka de, aki ga ichiban sugoshii yasui.',
      idTranslation: 'Di antara empat musim, musim gugur yang paling nyaman dijalani.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'naru-suru-change': [
    {
      id: 'nsc-ex-2',
      jp: '音[おと|N5]が大[おお|N5]きすぎるから、少[すこ|N5]し小[ちい|N5]さくしてください。',
      romaji: 'Oto ga ookisugiru kara, sukoshi chiisaku shite kudasai.',
      idTranslation: 'Suaranya terlalu keras, tolong kecilkan sedikit (perubahan disengaja → くする).',
      register: 'polite',
      source: 'original-docs',
    },
  ],
  'toki-clause': [
    {
      id: 'toki-ex-2',
      jp: '日本[にほん|N5]に着[つ|N4]いたとき、まずSIMカードを買[か|N5]った。',
      romaji: 'Nihon ni tsuita toki, mazu SIM kaado o katta.',
      idTranslation: 'Saat sudah tiba di Jepang, hal pertama yang saya beli adalah kartu SIM (V-た とき = sesudah tiba).',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'noda-nda': [
    {
      id: 'noda-ex-2',
      jp: 'あれ、傘[かさ|N5]を持[も|N5]っているんですね。外[そと|N5]は雨[あめ|N5]なんですか。',
      romaji: 'Are, kasa o motte iru n desu ne. Soto wa ame nan desu ka.',
      idTranslation: 'Loh, kamu bawa payung ya. Memangnya di luar sedang hujan?',
      register: 'polite',
      source: 'original-docs',
    },
  ],
  'shi-reasons': [
    {
      id: 'shi-ex-2',
      jp: 'もう終電[しゅうでん|N3]の時間[じかん|N5]だし、そろそろ帰[かえ|N5]りましょう。',
      romaji: 'Mou shuuden no jikan da shi, sorosoro kaerimashou.',
      idTranslation: 'Sudah jam kereta terakhir pula, mari kita pulang sekarang.',
      register: 'polite',
      source: 'original-docs',
    },
  ],
  'baai-wa': [
    {
      id: 'bw-ex-2',
      jp: 'パスワードを忘[わす|N5]れた場合[ばあい|N4]は、こちらから再設定[さいせってい|N3]してください。',
      romaji: 'Pasuwaado o wasureta baai wa, kochira kara saisettei shite kudasai.',
      idTranslation: 'Apabila lupa kata sandi, silakan atur ulang dari sini.',
      register: 'formal',
      source: 'original-docs',
    },
  ],
  'kamoshirenai-deshou': [
    {
      id: 'kd-ex-2',
      jp: 'この天気[てんき|N5]なら、午後[ごご|N5]にはきっと晴[は|N4]れるでしょう。',
      romaji: 'Kono tenki nara, gogo ni wa kitto hareru deshou.',
      idTranslation: 'Kalau cuacanya begini, sore nanti kemungkinan besar akan cerah.',
      register: 'polite',
      source: 'original-docs',
    },
  ],
  'to-iu-koto-da': [
    {
      id: 'tikd-ex-2',
      jp: 'つまり、来月[らいげつ|N5]から送料[そうりょう|N3]が無料[むりょう|N3]になるということですね。',
      romaji: 'Tsumari, raigetsu kara souryou ga muryou ni naru to iu koto desu ne.',
      idTranslation: 'Artinya, mulai bulan depan ongkos kirim jadi gratis ya (kesimpulan/parafrase).',
      register: 'polite',
      source: 'original-docs',
    },
  ],
  'koto-ni-suru-naru': [
    {
      id: 'knsn-ex-2',
      jp: '健康[けんこう|N3]のために、毎日[まいにち|N5]30分[ぷん|N5]歩[ある|N5]くことにしている。',
      romaji: 'Kenkou no tame ni, mainichi sanjuppun aruku koto ni shite iru.',
      idTranslation: 'Demi kesehatan, saya membuat aturan pribadi untuk berjalan kaki 30 menit setiap hari.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'tara-cond': [
    {
      id: 'tara-ex-2',
      jp: '窓[まど|N5]を開[あ|N5]けたら、外[そと|N5]はもう雪[ゆき|N5]が積[つ|N3]もっていた。',
      romaji: 'Mado o aketara, soto wa mou yuki ga tsumotte ita.',
      idTranslation: 'Begitu saya buka jendela, ternyata di luar salju sudah menumpuk (penemuan tak terduga).',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'ba-cond': [
    {
      id: 'ba-ex-2',
      jp: '早[はや|N5]く予約[よやく|N4]すれば、もっと安[やす|N5]く買[か|N5]えたのに。',
      romaji: 'Hayaku yoyaku sureba, motto yasuku kaeta noni.',
      idTranslation: 'Padahal kalau pesan lebih awal, tadi bisa beli lebih murah.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'nara-cond': [
    {
      id: 'nara-ex-2',
      jp: '日本料理[にほんりょうり|N5]を食[た|N5]べるなら、駅[えき|N5]の北口[きたぐち|N5]にある店[みせ|N5]がおすすめだ。',
      romaji: 'Nihon ryouri o taberu nara, eki no kitaguchi ni aru mise ga osusume da.',
      idTranslation: 'Kalau mau makan masakan Jepang, saya rekomendasikan kedai di pintu utara stasiun.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'to-cond': [
    {
      id: 'to-ex-2',
      jp: 'この角[かど|N5]を右[みぎ|N5]へ曲[ま|N5]がると、すぐ銀行[ぎんこう|N5]が見[み|N5]えます。',
      romaji: 'Kono kado o migi e magaru to, sugu ginkou ga miemasu.',
      idTranslation: 'Kalau belok kanan di tikungan ini, bank langsung terlihat (petunjuk arah otomatis).',
      register: 'polite',
      source: 'original-docs',
    },
  ],
  'hazu-da': [
    {
      id: 'hazu-ex-2',
      jp: '鍵[かぎ|N5]はバッグに入[い|N5]れたはずなのに、どこにも見[み|N5]つからない。',
      romaji: 'Kagi wa baggu ni ireta hazu na noni, doko ni mo mitsukaranai.',
      idTranslation: 'Padahal kuncinya mestinya sudah saya masukkan ke tas, tapi tidak ketemu di mana-mana.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'beki-da': [
    {
      id: 'beki-ex-2',
      jp: '相手[あいて|N3]の事情[じじょう|N3]も聞[き|N5]かずに、すぐ批判[ひはん|N3]すべきではない。',
      romaji: 'Aite no jijou mo kikazu ni, sugu hihan subeki de wa nai.',
      idTranslation: 'Kita semestinya tidak langsung mengkritik tanpa mendengar situasi pihak lawan.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'wake-ga-nai': [
    {
      id: 'wgn-ex-2',
      jp: '一度[いちど|N5]も練習[れんしゅう|N5]していないのに、すぐ弾[ひ|N4]けるわけがない。',
      romaji: 'Ichido mo renshuu shite inai noni, sugu hikeru wake ga nai.',
      idTranslation: 'Sekali pun belum pernah latihan, mana mungkin bisa langsung memainkannya.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'uchi-ni': [
    {
      id: 'uchi-ex-2',
      jp: '音楽[おんがく|N5]を聴[き|N4]いているうちに、いつの間[ま|N4]にか眠[ねむ|N4]ってしまった。',
      romaji: 'Ongaku o kiite iru uchi ni, itsu no ma ni ka nemutte shimatta.',
      idTranslation: 'Selagi mendengarkan musik, tanpa sadar saya tertidur (perubahan tak disadari).',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'ni-tsurete': [
    {
      id: 'ntsu-ex-2',
      jp: '頂上[ちょうじょう|N3]に近[ちか|N5]づくにしたがって、気温[きおん|N3]が下[さ|N4]がってきた。',
      romaji: 'Choujou ni chikazuku ni shitagatte, kion ga sagatte kita.',
      idTranslation: 'Seiring mendekati puncak, suhu udara semakin turun.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'ni-kagiru': [
    {
      id: 'nk-ex-2',
      jp: '眠[ねむ|N4]れない夜[よる|N5]は、スマホを見[み|N5]ないで本[ほん|N5]を読[よ|N5]むに限[かぎ|N3]る。',
      romaji: 'Nemurenai yoru wa, sumaho o minaide hon o yomu ni kagiru.',
      idTranslation: 'Di malam susah tidur, paling pas memang membaca buku tanpa melihat ponsel.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'nodakara': [
    {
      id: 'ndk-ex-2',
      jp: 'せっかく京都[きょうと|N5]まで来[き|N5]たのだから、地元[じもと|N3]の料理[りょうり|N5]を食[た|N5]べよう。',
      romaji: 'Sekkaku Kyouto made kita no dakara, jimoto no ryouri o tabeyou.',
      idTranslation: 'Mumpung sudah jauh-jauh sampai Kyoto, yuk makan masakan khas daerah sini.',
      register: 'casual',
      source: 'original-docs',
    },
  ],
  'tewa-dewa': [
    {
      id: 'tw-ex-2',
      jp: 'こんなに雨[あめ|N5]が強[つよ|N5]くては、外[そと|N5]で試合[しあい|N4]をするのは無理[むり|N4]だ。',
      romaji: 'Konna ni ame ga tsuyokute wa, soto de shiai o suru no wa muri da.',
      idTranslation: 'Kalau hujan sederas ini, mustahil mengadakan pertandingan di luar.',
      register: 'plain',
      source: 'original-docs',
    },
  ],
  'tte-casual': [
    {
      id: 'tte-ex-2',
      jp: '「敬語[けいご|N3]」って、最初[さいしょ|N4]は難[むずか|N5]しく感[かん|N4]じるよね。',
      romaji: '"Keigo" tte, saisho wa muzukashiku kanjiru yo ne.',
      idTranslation: 'Soal "keigo", awalnya memang terasa sulit ya.',
      register: 'casual',
      source: 'original-docs',
    },
  ],
  'koto-rule': [
    {
      id: 'kr-ex-2',
      jp: '試験[しけん|N4]開始[かいし|N3]後[ご|N5]は、スマートフォンを操作[そうさ|N3]しないこと。',
      romaji: 'Shiken kaishi go wa, sumaatofon o sousa shinai koto.',
      idTranslation: 'Setelah ujian dimulai, dilarang mengoperasikan ponsel.',
      register: 'formal',
      source: 'original-docs',
    },
  ],
};
