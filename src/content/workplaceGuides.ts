import type { GuideEntry } from './schema';

/**
 * Tactical workplace & interview playbooks replacing LPK classroom drills
 * for independent JFT-Basic / SSW (Tokutei Ginou) / Gijinkoku candidates.
 */
export const WORKPLACE_GUIDES: GuideEntry[] = [
  {
    id: 'shokuba-hourensou',
    title: 'Komunikasi Kerja & 報連相',
    subtitle: 'Etika salam lapangan, budaya Hou-Ren-Sou (Lapor-Kabar-Konsultasi), konfirmasi instruksi, dan izin sakit/telat.',
    order: 6,
    levelScope: 'N4–N3',
    category: 'workplace',
    summary:
      'Di tempat kerja Jepang, kemampuan melapor cepat tanpa menyembunyikan masalah jauh lebih dihargai daripada bahasa Jepang rumit.',
    sourceBindings: [{ slotId: 'original-docs', status: 'active' }],
    sections: [
      {
        id: 'aisatsu-traps',
        heading: '1. Salam Kerja Wajib & 3 Jebakan Fatal',
        blocks: [
          {
            type: 'paragraph',
            text: 'Salam di perusahaan/pabrik Jepang memiliki fungsi koordinasi tim. Tiga ungkapan yang sering salah dipakai oleh pekerja baru:',
          },
          {
            type: 'table',
            headers: ['Situasi', 'Gunakan (✓)', 'JANGAN Pakai ke Atasan (✗)'],
            rows: [
              ['Masuk shift (pagi maupun malam!)', 'おはようございます。', 'こんばんは (terasa seperti tamu luar)'],
              ['Menyapa rekan / atasan di jam kerja', 'お疲[つか|N4]れ様[さま|N4]です。', 'ご苦労様[くろうさま|N3]です (hanya dari atasan ke bawahan!)'],
              ['Pulang duluan saat rekan masih kerja', 'お先[さき|N5]に 失礼[しつれい|N4]します。', 'さようなら / バイバイ'],
              ['Menerima instruksi dari atasan', 'かしこまりました / 承知[しょうち|N3]しました。', '了解[りょうかい|N3]です (terlalu santai ke atasan)'],
              ['Meminta maaf atas kesalahan kerja', '申[もう|N3]し訳[わけ|N3]ございません。', 'ごめんなさい (terlalu kekanak-kanakan di kantor)'],
            ],
          },
        ],
      },
      {
        id: 'hou-ren-sou',
        heading: '2. Rumus 報・連・相 (Hou-Ren-Sou)',
        blocks: [
          {
            type: 'callout',
            tone: 'warn',
            heading: 'Aturan Emas Melapor Masalah: Kesimpulan & Maaf Dulu, Baru Kronologi',
            text: 'Jangan pernah memulai laporan kesalahan dengan alasan panjang ("Tadi karena ramai lalu..."). Di Jepang itu terdengar seperti 言い訳 (mencari alasan). Sebutkan masalah intinya dulu dalam 5 detik pertama agar atasan bisa segera mengambil tindakan.',
          },
          {
            type: 'code-pattern',
            codeLines: [
              {
                label: '報告 (Lapor Selesai)',
                jp: '主任[しゅにん|N3]、指示[しじ|N3]された 梱包作業[こんぽうさぎょう|N3]が 終[お|N4]わりました。次[つぎ|N5]は 何[なに|N5]を すれば よろしいでしょうか。',
                note: 'Pak Shunin, pekerjaan pengemasan yang diinstruksikan sudah selesai. Berikutnya sebaiknya saya mengerjakan apa?',
              },
              {
                label: '報告 (Lapor Masalah)',
                jp: '申[もう|N3]し訳[わけ|N3]ありません。2番[ばん|N5]の 機械[きかい|N3]から 変[へん|N4]な 音[おと|N5]が して、止[と|N5]まってしまいました。見[み|N5]ていただけますか。',
                note: 'Mohon maaf. Terdengar suara aneh dari mesin nomor 2 lalu mesinnya berhenti. Bolehkah tolong diperiksa?',
              },
              {
                label: '連絡 (Kabar Telat)',
                jp: 'お疲[つか|N4]れ様[さま|N4]です。電車[でんしゃ|N5]が 事故[じこ|N4]で 遅[おく|N4]れているため、出社[しゅっしゃ|N3]が 15分[ふん|N5]ほど 遅[おく|N4]れます。',
                note: 'Mengabari fakta jadwal tanpa opini — kirim SEBELUM jam masuk kerja lewat!',
              },
              {
                label: '相談 (Konsultasi)',
                jp: 'すみません、今[いま|N5] 少[すこ|N5]し お時間[じかん|N5] よろしいでしょうか。作業[さぎょう|N3]の やり方[かた|N4]について 相談[そうだん|N3]したいことが あるんですが。',
                note: 'Selalu tanyakan ketersediaan waktu atasan terlebih dahulu sebelum berkonsultasi.',
              },
            ],
          },
        ],
      },
      {
        id: 'fukushou-leave',
        heading: '3. Konfirmasi Ulang Instruksi (復唱) & Izin Sakit',
        blocks: [
          {
            type: 'paragraph',
            text: 'Saat diberi instruksi angka, lokasi, atau jam, ulangi poin intinya (復唱 / fukushou) untuk mencegah salah paham:',
          },
          {
            type: 'code-pattern',
            codeLines: [
              {
                label: '復唱 (Ulangi Poin)',
                jp: '確認[かくにん|N3]します。Aの 箱[はこ|N5]を 20個[こ|N4]、3時[じ|N5]までに 2階[にかい|N5]の 倉庫[そうこ|N3]へ 運[はこ|N4]ぶんですね。かしこまりました。',
                note: 'Saya konfirmasi: membawa 20 kotak A ke gudang lantai 2 paling lambat jam 3 ya. Baik, saya laksanakan.',
              },
              {
                label: 'Izin Demam Pagi',
                jp: 'おはようございます。今朝[けさ|N5]から 38度[ど|N4]の 熱[ねつ|N4]が ありまして、本日[ほんじつ|N3] お休[やす|N5]みを いただけますでしょうか。病院[びょういん|N5]へ 行[い|N5]ったあと、また ご連絡[れんらく|N4]いたします。',
                note: 'Sebutkan suhu/gejala + minta izin libur + janji memberi kabar lagi setelah dari dokter.',
              },
            ],
          },
        ],
      },
      {
        id: 'cushion-words-chat',
        heading: '4. クッション言葉 (Bantalan Sopan) & Etika Telepon/Chat Kerja',
        blocks: [
          {
            type: 'paragraph',
            text: 'Sebelum meminta tolong, menyela, atau menolak di kantor Jepang, letakkan "kata bantalan" (クッション言葉) di depan kalimat agar tidak terdengar kasar atau memerintah:',
          },
          {
            type: 'table',
            headers: ['Bantalan Sopan', 'Fungsi & Waktu Pakai', 'Contoh Penggunaan Nyata'],
            rows: [
              ['恐[おそ|N3]れ入[い|N5]りますが、…', 'Permisi/mohon maaf sebelum meminta tolong atau bertanya ke atasan/klien', '恐[おそ|N3]れ入[い|N5]りますが、もう一度[いちど|N5] お名前[なまえ|N5]を お願[ねが|N4]いできますか。'],
              ['お手数[てすう|N3]をおかけしますが、…', 'Meminta lawan bicara melakukan tugas tambahan (isi formulir, cek file)', 'お手数[てすう|N3]ですが、こちらに サインを お願[ねが|N4]いいたします。'],
              ['差[さ|N3]し支[つか|N3]えなければ、…', 'Bertanya hal agak pribadi/jadwal ("jika tidak keberatan...")', '差[さ|N3]し支[つか|N3]えなければ、ご都合[つごう|N4]の いい 日[ひ|N5]を 教[おし|N4]えていただけますか。'],
              ['あいにく … / 申[もう|N3]し訳[わけ|N3]ございませんが、…', 'Menolak permintaan atau mengabari ketidakhadiran dengan lembut', 'あいにく 部長[ぶちょう|N4]は 只今[ただいま|N3] 席[せき|N3]を 外[はず|N3]しております。'],
            ],
          },
          {
            type: 'code-pattern',
            codeLines: [
              {
                label: 'Angkat Telepon Kantor',
                jp: 'お電話[でんわ|N5]ありがとうございます。〇〇会社[かいしゃ|N5]の [Nama] でございます。',
                note: 'Jangan pernah pakai もしもし saat menerima telepon resmi perusahaan!',
              },
              {
                label: 'Chat Kerja (LINE / Slack)',
                jp: 'お疲[つか|N4]れ様[さま|N4]です。[Nama] です。明日[あした|N5]の シフトについて 確認[かくにん|N3]させてください。よろしく お願[ねが|N4]いいたします。',
                note: 'Selalu buka dengan お疲れ様です + sebutkan nama + inti singkat + tutup dengan よろしくお願いいたします.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'safety-k3-5s',
    title: 'Rambu K3, 5S & Hidup di Jepang',
    subtitle: 'Kanji rambu keselamatan lapangan, budaya 5S, slip gaji (給与明細), administrasi balai kota, dan pemilahan sampah.',
    order: 7,
    levelScope: 'N5–N4',
    category: 'workplace',
    summary:
      'Referensi cepat kosakata penyelamat nyawa di pabrik/lapangan serta istilah dokumen wajib yang selalu diujikan di JFT-Basic A2 & kehidupan nyata di Jepang.',
    sourceBindings: [{ slotId: 'original-docs', status: 'active' }],
    sections: [
      {
        id: 'safety-signs',
        heading: '1. Kanji Rambu K3 Wajib Hafal 1 Detik',
        blocks: [
          {
            type: 'table',
            headers: ['Rambu Kanji', 'Bacaan', 'Makna & Tindakan'],
            rows: [
              ['危険[きけん|N4] / 注意[ちゅうい|N4]', 'きけん / ちゅうい', 'BAHAYA (risiko fatal) / AWAS PERHATIAN'],
              ['立入禁止[たちいりきんし|N3]', 'たちいりきんし', 'Dilarang masuk area ini tanpa izin'],
              ['火気厳禁[かきげんきん|N3]', 'かきげんきん', 'Dilarang keras menyalakan api / merokok'],
              ['触[さわ|N4]るな / 接触禁止[せっしょくきんし|N3]', 'さわるな / せっしょくきんし', 'Jangan disentuh! (mesin panas/bertegangan/diperiksa)'],
              ['足元注意[あしもとちゅうい|N3] / 頭上注意[ずじょうちゅうい|N3]', 'あしもと / ずじょうちゅうい', 'Awas pijakan licin-tersandung / Awas benda di atas kepala'],
              ['非常口[ひじょうぐち|N3] / 消火器[しょうかき|N3]', 'ひじょうぐち / しょうかき', 'Pintu darurat evakuasi / Alat pemadam api (APAR)'],
              ['点検中[てんけんちゅう|N3] / 故障中[こしょうちゅう|N3]', 'てんけんちゅう / こしょうちゅう', 'Sedang diperiksa teknisi / Sedang rusak'],
              ['保護具着用[ほごぐちゃくよう|N3]', 'ほごぐちゃくよう', 'Wajib memakai APD (ヘルメット, 安全靴[あんぜんぐつ|N3], 手袋[てぶくろ|N4], マスク)'],
            ],
          },
        ],
      },
      {
        id: 'five-s',
        heading: '2. Prinsip 5S di Tempat Kerja Jepang',
        blocks: [
          {
            type: 'list',
            items: [
              '整理 (せいり · Ringkas): Memisahkan barang/alat yang masih terpakai dan membuang yang tidak perlu.',
              '整頓 (せいとん · Rapi): Menaruh alat di posisi berlabel tetap agar siap diambil kapan saja.',
              '清掃 (せいそう · Resik): Membersihkan area kerja dan mesin sambil mengecek ada tidaknya baut longgar/bocor.',
              '清潔 (せいけつ · Rawat): Menjaga standar kebersihan & higienitas (terutama sanitasi tangan/seragam di F&B & Kaigo).',
              '躾 (しつけ · Rajin/Disiplin): Membiasakan taat SOP keselamatan tanpa perlu diawasi.',
            ],
          },
        ],
      },
      {
        id: 'payslip-city',
        heading: '3. Membaca Slip Gaji (給与明細) & Urusan Balai Kota',
        blocks: [
          {
            type: 'callout',
            tone: 'tip',
            heading: 'Jangan Kaget Saat Gaji Pertama Masuk: 総支給額 vs 手取り',
            text: 'Angka di kontrak kerja adalah gaji kotor (基本給 / 総支給額). Setelah dikurangi potongan wajib (控除: pajak, pensiun 厚生年金, asuransi kesehatan 健康保険, dan sewa asrama), uang bersih yang ditransfer ke rekening disebut 手取り (てどり).',
          },
          {
            type: 'table',
            headers: ['Istilah Dokumen', 'Bacaan', 'Arti Penting'],
            rows: [
              ['基本給[きほんきゅう|N3] / 残業手当[ざんぎょうてあて|N3]', 'きほんきゅう / ざんぎょうてあて', 'Gaji pokok / Tunjangan uang lembur'],
              ['控除[こうじょ|N3] / 手取[てど|N3]り', 'こうじょ / てどり', 'Potongan wajib / Gaji bersih yang diterima di bank'],
              ['在留[ざいりゅう|N3]カード / 住民票[じゅうみんひょう|N3]', 'ざいりゅうカード / じゅうみんひょう', 'Kartu izin tinggal (wajib selalu dibawa!) / Surat domisili dari 市役所[しやくしょ|N4]・区役所[くやくしょ|N4]'],
              ['燃[も|N4]えるゴミ / 資源[しげん|N3]ゴミ / 粗大[そだい|N3]ゴミ', 'もえる / しげん / そだいゴミ', 'Sampah dapat dibakar / Daur ulang (botol-kaleng dicuci!) / Sampah ukuran besar (wajib stiker berbayar)'],
              ['賞味期限[しょうみきげん|N3] vs 消費期限[しょうひきげん|N3]', 'しょうみ vs しょうひきげん', 'Batas nikmat rasa (makanan kering) vs Batas aman konsumsi (bento/susu — lewat tanggal dilarang dimakan!)'],
              ['食前[しょくぜん|N3] / 食後[しょくご|N3] / 食間[しょっかん|N3]', 'しょくぜん / しょくご / しょっかん', 'Minum obat sebelum makan / sesudah makan / di sela jam makan (2 jam setelah makan, BUKAN sambil makan!)'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mensetsu-playbook',
    title: 'Playbook Mensetsu User Jepang',
    subtitle: 'Etika wawancara, template Jikoshoukai kerja 60 detik, dan 10 pertanyaan wajib pewawancara Jepang beserta jawaban natural.',
    order: 8,
    levelScope: 'N4–N3',
    category: 'workplace',
    summary:
      'Panduan taktis pengganti drill wawancara LPK: apa yang sebenarnya dinilai user Jepang dan cara menjawab tegas dengan bahasa sopan yang alami.',
    sourceBindings: [{ slotId: 'original-docs', status: 'active' }],
    sections: [
      {
        id: 'etiquette',
        heading: '1. Etika & Penyelamat Saat Tidak Dengar Pertanyaan',
        blocks: [
          {
            type: 'list',
            items: [
              'Pewawancara Jepang menilai 3 hal utama sebelum tata bahasa rumit: suara lantang-ceria (元気な挨拶), kejujuran, dan kesediaan bekerja sama di tim.',
              'Jika wawancara online (Zoom): tegakkan punggung, tatap kamera, membungkuk ringan (~15–30°) saat mengucapkan 「失礼いたします」 dan 「ありがとうございました」.',
              'JANGAN DIAM MEMBEKU atau asal menjawab 「はい」 kalau pertanyaan tidak terdengar jelas! Meminta ulang dengan sopan justru menunjukkan kemampuan komunikasi kerja yang matang:',
            ],
          },
          {
            type: 'code-pattern',
            codeLines: [
              {
                label: 'Minta Ulang Sopan',
                jp: 'すみません、少[すこ|N5]し 聞[き|N5]き取[と|N4]れませんでした。もう一度[いちど|N5] お願[ねが|N4]いできますでしょうか。',
                note: 'Maaf, tadi kurang terdengar jelas. Bolehkah diulangi sekali lagi?',
              },
              {
                label: 'Minta Lebih Pelan',
                jp: '恐[おそ|N3]れ入[い|N3]りますが、もう 少[すこ|N5]し ゆっくり 話[はな|N5]していただけますか。',
                note: 'Mohon maaf, bolehkah berbicara sedikit lebih perlahan?',
              },
            ],
          },
        ],
      },
      {
        id: 'jikoshoukai',
        heading: '2. Template 自己紹介 (Jikoshoukai Kerja 60 Detik)',
        blocks: [
          {
            type: 'code-pattern',
            codeLines: [
              {
                label: '1. Pembuka',
                jp: 'はじめまして。インドネシアの ジャカルタから 参[まい|N4]りました、[Nama] と 申[もう|N4]します。現在[げんざい|N3] 24歳[さい|N5]です。',
                note: 'Pakai 〜と申します (謙譲語) — langsung memberi kesan jauh lebih sopan daripada 〜です.',
              },
              {
                label: '2. Pengalaman / Skill',
                jp: 'インドネシアでは 2年間[ねんかん|N5]、食品工場[しょくひんこうじょう|N3]で 品質検査[ひんしつけんさ|N3]と 梱包[こんぽう|N3]の 仕事[しごと|N5]を していました。',
                note: 'Sebutkan durasi + bidang kerja/kuliah konkret.',
              },
              {
                label: '3. Kekuatan & Penutup',
                jp: '私[わたし|N5]の 長所[ちょうしょ|N3]は、体力[たいりょく|N3]が あって 決[き|N4]められた ルールを きちんと 守[まも|N3]ることです。本日[ほんじつ|N3]は どうぞ よろしく お願[ねが|N4]いいたします。',
                note: 'Tutup dengan membungkuk rapi.',
              },
            ],
          },
        ],
      },
      {
        id: 'top-10-qa',
        heading: '3. 10 Pertanyaan Wajib Mensetsu & Pola Jawaban Aman',
        blocks: [
          {
            type: 'table',
            headers: ['Pertanyaan User Jepang', 'Contoh Jawaban Kuat & Natural', 'Catatan Taktis'],
            rows: [
              [
                '1. どうして日本[にほん|N5]で働[はたら|N4]きたいですか。(Motivasi ke Jepang)',
                '日本[にほん|N5]の 高[たか|N5]い 技術[ぎじゅつ|N3]と 安全管理[あんぜんかんり|N3]を 学[まな|N3]びながら、自分[じぶん|N4]の 経験[けいけん|N4]を 活[い|N3]かして 働[はたら|N4]きたいと 思[おも|N4]ったからです。',
                'Jangan cuma jawab "karena gajinya besar"; gabungkan minat pada standar kerja Jepang + kontribusi.',
              ],
              [
                '2. なぜ弊社[へいしゃ|N3]（この仕事[しごと|N5]）を選[えら|N4]びましたか。(Kenapa perusahaan/bidang ini)',
                '前[まえ|N5]の 仕事[しごと|N5]の 経験[けいけん|N4]が 役[やく|N4]に立[た|N5]つと 思[おも|N4]いましたし、御社[おんしゃ|N3]の 丁寧[ていねい|N4]な サービスに 魅力[みりょく|N3]を 感[かん|N3]じたからです。',
                'Gunakan 御社 (おんしゃ) untuk menyebut perusahaan pewawancara secara lisan!',
              ],
              [
                '3. あなたの長所[ちょうしょ|N3]は何[なん|N5]ですか。(Kelebihan diri)',
                '時間[じかん|N5]と 約束[やくそく|N4]を 必[かなら|N4]ず 守[まも|N3]ることです。前[まえ|N5]の 職場[しょくば|N3]でも 一度[いちど|N4]も 遅刻[ちこく|N3]しませんでした。',
                'Disiplin waktu (tidak pernah telat) adalah nilai nomor 1 di mata perusahaan Jepang.',
              ],
              [
                '4. 短所[たんしょ|N3]は何[なん|N5]ですか。(Kekurangan diri)',
                '慎重[しんちょう|N3]すぎるところが あります。そのため、メモを 取[と|N5]って 優先順位[ゆうせんじゅんい|N3]を つけるように しています。',
                'Sebut kekurangan ringan (mis. terlalu hati-hati) + usaha nyata mengatasinya (〜ようにしています).',
              ],
              [
                '5. 日本語[にほんご|N5]はどうやって勉強[べんきょう|N5]しましたか。(Belajar mandiri)',
                '毎日[まいにち|N5] 2時間[じかん|N5]、独学[どくがく|N3]で 文法[ぶんぽう|N3]と 聴解[ちょうかい|N3]を 勉強[べんきょう|N5]して、試験[しけん|N4]に 合格[ごうかく|N3]しました。今[いま|N5]も 毎日[まいにち|N5] 続[つづ|N4]けています。',
                'Lulus otodidak (独学) justru dipandang bukti kemandirian & disiplin tinggi!',
              ],
              [
                '6. 日本[にほん|N5]で何年間[なんねんかん|N5]働[はたら|N4]きたいですか。(Rencana durasi)',
                '特定技能[とくていぎのう|N3]の 5年間[ごねんかん|N5]、しっかり 働[はたら|N4]きたいと 思[おも|N4]っています。チャンスが あれば もっと 長[なが|N5]く 続[つづ|N4]けたいです。',
                'Perusahaan mengeluarkan biaya rekrutmen besar — tunjukkan komitmen jangka panjang (3–5+ tahun).',
              ],
              [
                '7. 立[た|N5]ち仕事[しごと|N5]や残業[ざんぎょう|N3]がありますが、大丈夫[だいじょうぶ|N5]ですか。',
                'はい、体力[たいりょく|N3]には 自信[じしん|N3]が ありますので 大丈夫[だいじょうぶ|N5]です。残業[ざんぎょう|N3]や シフトも 対応[たいおう|N3]できます。',
                'Jawab tegas di awal dengan はい、大丈夫です + alasan singkat.',
              ],
              [
                '8. 分[わ|N5]からないことがあったら、どうしますか。',
                '勝手[かって|N3]に 判断[はんだん|N3]しないで、すぐに 先輩[せんぱい|N3]や 上司[じょうし|N3]に 確認[かくにん|N3]・相談[そうだん|N3]します。',
                'Jawaban kunci K3: "tidak memutuskan seenaknya sendiri, langsung tanya/konfirmasi".',
              ],
              [
                '9. 家族[かぞく|N5]は日本[にほん|N5]へ行[い|N5]くことに賛成[さんせい|N4]していますか。',
                'はい、家族[かぞく|N5]も とても 応援[おうえん|N3]してくれています。',
                'Memastikan tidak ada kendala izin keluarga di tengah kontrak.',
              ],
              [
                '10. 最後[さいご|N4]に何[なに|N5]か質問[しつもん|N5]はありますか。(Pertanyaan balik)',
                'はい。入社[にゅうしゃ|N3]する 前[まえ|N5]に、特[とく|N4]に 勉強[べんきょう|N5]しておいたほうが いい 専門用語[せんもんようご|N3]などは ありますでしょうか。',
                'Jangan jawab "tidak ada"! Bertanya apa yang perlu dipersiapkan sebelum masuk menunjukkan antusiasme tinggi.',
              ],
            ],
          },
        ],
      },
    ],
  },
];
