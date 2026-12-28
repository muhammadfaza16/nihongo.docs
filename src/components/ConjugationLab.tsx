import { useState } from 'react';

interface ConjugationSpec {
  dict: string;
  reading: string;
  meaning: string;
  wordClass: string;
  forms: Array<{ name: string; jp: string; usage: string }>;
}

const VERBS: ConjugationSpec[] = [
  {
    dict: '食べる',
    reading: 'たべる',
    meaning: 'makan',
    wordClass: 'Ichidan (一段)',
    forms: [
      { name: 'Dictionary (Plain)', jp: '食べる', usage: 'Klausa dasar, modifikasi noun' },
      { name: 'Polite (ます)', jp: '食べます', usage: 'Output sopan akhir kalimat' },
      { name: 'Negative (ない)', jp: '食べない', usage: '〜なければならない, 〜ないで' },
      { name: 'Past (た)', jp: '食べた', usage: '〜たら, 〜たことがある' },
      { name: 'Te-form (て)', jp: '食べて', usage: '〜ている, 〜ておく, 〜てしまう' },
      { name: 'Potential (bisa)', jp: '食べられる', usage: 'Sama bentuk dengan pasif (lisan: 食べれる)' },
      { name: 'Passive (受身)', jp: '食べられる', usage: 'Dimakan / terdampak aksi' },
      { name: 'Causative (使役)', jp: '食べさせる', usage: 'Menyuruh / mengizinkan makan' },
      { name: 'Conditional (〜ば)', jp: '食べれば', usage: 'Syarat logis' },
      { name: 'Volitional', jp: '食べよう', usage: 'Ajakan / niat (〜ようと思う)' },
    ],
  },
  {
    dict: '書く',
    reading: 'かく',
    meaning: 'menulis',
    wordClass: 'Godan (五段)',
    forms: [
      { name: 'Dictionary (Plain)', jp: '書く', usage: 'Klausa dasar, modifikasi noun' },
      { name: 'Polite (ます)', jp: '書きます', usage: 'Output sopan akhir kalimat' },
      { name: 'Negative (ない)', jp: '書かない', usage: 'Geser く → か + ない' },
      { name: 'Past (た)', jp: '書いた', usage: 'Aturan bunyi く → いた' },
      { name: 'Te-form (て)', jp: '書いて', usage: 'Aturan bunyi く → いて' },
      { name: 'Potential (bisa)', jp: '書ける', usage: 'Geser く → け + る' },
      { name: 'Passive (受身)', jp: '書かれる', usage: 'Geser く → か + れる' },
      { name: 'Causative (使役)', jp: '書かせる', usage: 'Geser く → か + せる' },
      { name: 'Conditional (〜ば)', jp: '書けば', usage: 'Geser く → け + ば' },
      { name: 'Volitional', jp: '書こう', usage: 'Geser く → こ + う' },
    ],
  },
  {
    dict: '読む',
    reading: 'よむ',
    meaning: 'membaca',
    wordClass: 'Godan (五段)',
    forms: [
      { name: 'Dictionary (Plain)', jp: '読む', usage: 'Klausa dasar' },
      { name: 'Polite (ます)', jp: '読みます', usage: 'Output sopan' },
      { name: 'Negative (ない)', jp: '読まない', usage: 'Geser む → ま + ない' },
      { name: 'Past (た)', jp: '読んだ', usage: 'Aturan む/ぶ/ぬ → んだ' },
      { name: 'Te-form (て)', jp: '読んで', usage: 'Aturan む/ぶ/ぬ → んで' },
      { name: 'Potential (bisa)', jp: '読める', usage: 'Geser む → め + る' },
      { name: 'Passive (受身)', jp: '読まれる', usage: 'Geser む → ま + れる' },
      { name: 'Causative (使役)', jp: '読ませる', usage: 'Geser む → ま + せる' },
      { name: 'Conditional (〜ば)', jp: '読めば', usage: 'Geser む → め + ば' },
      { name: 'Volitional', jp: '読もう', usage: 'Geser む → も + う' },
    ],
  },
  {
    dict: '話す',
    reading: 'はなす',
    meaning: 'berbicara',
    wordClass: 'Godan (五段)',
    forms: [
      { name: 'Dictionary (Plain)', jp: '話す', usage: 'Klausa dasar' },
      { name: 'Polite (ます)', jp: '話します', usage: 'Output sopan' },
      { name: 'Negative (ない)', jp: '話さない', usage: 'Geser す → さ + ない' },
      { name: 'Past (た)', jp: '話した', usage: 'Aturan す → した' },
      { name: 'Te-form (て)', jp: '話して', usage: 'Aturan す → して' },
      { name: 'Potential (bisa)', jp: '話せる', usage: 'Geser す → せ + る' },
      { name: 'Passive (受身)', jp: '話される', usage: 'Geser す → さ + れる' },
      { name: 'Causative (使役)', jp: '話させる', usage: 'Geser す → さ + せる' },
      { name: 'Conditional (〜ば)', jp: '話せば', usage: 'Geser す → せ + ば' },
      { name: 'Volitional', jp: '話そう', usage: 'Geser す → そ + う' },
    ],
  },
  {
    dict: 'する',
    reading: 'する',
    meaning: 'melakukan',
    wordClass: 'Irregular',
    forms: [
      { name: 'Dictionary (Plain)', jp: 'する', usage: 'Berlaku ke semua N-する (確認する dll.)' },
      { name: 'Polite (ます)', jp: 'します', usage: 'Output sopan' },
      { name: 'Negative (ない)', jp: 'しない', usage: 'Negatif plain' },
      { name: 'Past (た)', jp: 'した', usage: 'Lampau plain' },
      { name: 'Te-form (て)', jp: 'して', usage: 'Koneksi / helper' },
      { name: 'Potential (bisa)', jp: 'できる', usage: 'Berubah total ke できる' },
      { name: 'Passive (受身)', jp: 'される', usage: 'Sangat sering di tulisan teknis' },
      { name: 'Causative (使役)', jp: 'させる', usage: '〜させてください' },
      { name: 'Conditional (〜ば)', jp: 'すれば', usage: 'Syarat logis' },
      { name: 'Volitional', jp: 'しよう', usage: 'Ajakan / niat' },
    ],
  },
  {
    dict: '来る',
    reading: 'くる',
    meaning: 'datang',
    wordClass: 'Irregular',
    forms: [
      { name: 'Dictionary (Plain)', jp: '来る (くる)', usage: 'Bacaan ku-' },
      { name: 'Polite (ます)', jp: '来ます (きます)', usage: 'Bacaan ki-' },
      { name: 'Negative (ない)', jp: '来ない (こない)', usage: 'Bacaan ko-' },
      { name: 'Past (た)', jp: '来た (きた)', usage: 'Bacaan ki-' },
      { name: 'Te-form (て)', jp: '来て (きて)', usage: 'Bacaan ki-' },
      { name: 'Potential (bisa)', jp: '来られる (こられる)', usage: 'Bacaan ko-' },
      { name: 'Passive (受身)', jp: '来られる (こられる)', usage: 'Bacaan ko-' },
      { name: 'Causative (使役)', jp: '来させる (こさせる)', usage: 'Bacaan ko-' },
      { name: 'Conditional (〜ば)', jp: '来れば (くれば)', usage: 'Bacaan ku-' },
      { name: 'Volitional', jp: '来よう (こよう)', usage: 'Bacaan ko-' },
    ],
  },
];

const ADJECTIVES: ConjugationSpec[] = [
  {
    dict: '高い',
    reading: 'たかい',
    meaning: 'tinggi / mahal',
    wordClass: 'い-Adjective',
    forms: [
      { name: 'Plain / Modifikasi Noun', jp: '高い (+ N)', usage: '高い本 (langsung tanpa な/の)' },
      { name: 'Polite', jp: '高いです', usage: 'Cukup tambah です' },
      { name: 'Negative', jp: '高くない', usage: 'Buang い + くない' },
      { name: 'Past', jp: '高かった', usage: 'Buang い + かった' },
      { name: 'Past Negative', jp: '高くなかった', usage: 'Buang い + くなかった' },
      { name: 'Sambung (〜て)', jp: '高くて', usage: 'Menyambung dua sifat (高くて広い)' },
      { name: 'Adverbia / Perubahan', jp: '高く (なる・する)', usage: '高くなる (menjadi mahal) · 高くする' },
      { name: 'Conditional (〜ば)', jp: '高ければ', usage: 'Buang い + ければ' },
    ],
  },
  {
    dict: 'いい',
    reading: 'いい (よい)',
    meaning: 'baik / bagus',
    wordClass: 'い-Adjective (Irregular)',
    forms: [
      { name: 'Plain / Modifikasi Noun', jp: 'いい (+ N)', usage: 'Hanya bentuk positif non-lampau memakai いい' },
      { name: 'Negative', jp: 'よくない', usage: 'Semua konjugasi kembali ke akar よい' },
      { name: 'Past', jp: 'よかった', usage: '〜てよかった (syukurlah...)' },
      { name: 'Past Negative', jp: 'よくなかった', usage: 'Lampau negatif' },
      { name: 'Sambung (〜て)', jp: 'よくて', usage: 'Menyambung sifat' },
      { name: 'Adverbia / Perubahan', jp: 'よく (なる・する)', usage: 'よくなる (membaik)' },
      { name: 'Kesan (〜そうだ)', jp: 'よさそうだ', usage: 'Pengecualian wajib: sisipkan さ' },
    ],
  },
  {
    dict: '静か',
    reading: 'しずか',
    meaning: 'tenang / sunyi',
    wordClass: 'な-Adjective',
    forms: [
      { name: 'Modifikasi Noun', jp: '静かな (+ N)', usage: 'Wajib sisipkan な sebelum kata benda' },
      { name: 'Plain / Polite', jp: '静かだ / 静かです', usage: 'Sama seperti Noun' },
      { name: 'Negative', jp: '静かじゃない / ではない', usage: 'Sopan: 静かじゃありません' },
      { name: 'Past', jp: '静かだった', usage: 'Sopan: 静かでした' },
      { name: 'Past Negative', jp: '静かじゃなかった', usage: 'Lampau negatif' },
      { name: 'Sambung (〜て)', jp: '静かで', usage: 'Pakai で (bukan *くて): 静かで便利だ' },
      { name: 'Adverbia / Perubahan', jp: '静かに (なる・する)', usage: '静かになる (menjadi sunyi) · 静かにする' },
      { name: 'Sebelum ので / のに', jp: '静かなので / 静かなのに', usage: 'Wajib sisipkan な' },
    ],
  },
  {
    dict: 'きれい',
    reading: 'きれい',
    meaning: 'bersih / indah',
    wordClass: 'な-Adjective (Jebakan -い)',
    forms: [
      { name: 'Modifikasi Noun', jp: 'きれいな (+ N)', usage: 'Berakhir い tapi termasuk な-Adj! (juga: 有名, 嫌い)' },
      { name: 'Negative', jp: 'きれいじゃない', usage: 'Bukan *きれくない' },
      { name: 'Past', jp: 'きれいだった', usage: 'Bukan *きれかった' },
      { name: 'Sambung (〜て)', jp: 'きれいで', usage: 'Bukan *きれくて' },
      { name: 'Perubahan', jp: 'きれいになる / にする', usage: 'Bukan *きれくなる' },
    ],
  },
];

export function ConjugationLab() {
  const [tab, setTab] = useState<'verb' | 'adj'>('verb');
  const list = tab === 'verb' ? VERBS : ADJECTIVES;
  const [selected, setSelected] = useState(VERBS[0].dict);

  const active = list.find((item) => item.dict === selected) ?? list[0];

  return (
    <div className="lab-shell">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 12 }}>
        <div className="furigana-bar" role="group" aria-label="Jenis kata">
          <button
            type="button"
            className={`seg-btn${tab === 'verb' ? ' is-active' : ''}`}
            onClick={() => {
              setTab('verb');
              setSelected(VERBS[0].dict);
            }}
          >
            Kata Kerja
          </button>
          <button
            type="button"
            className={`seg-btn${tab === 'adj' ? ' is-active' : ''}`}
            onClick={() => {
              setTab('adj');
              setSelected(ADJECTIVES[0].dict);
            }}
          >
            Adjektiva (い・な)
          </button>
        </div>
      </div>

      <div className="lab-verb-row">
        {list.map((item) => (
          <button
            key={item.dict}
            type="button"
            className={`chip-btn jp${item.dict === active.dict ? ' is-active' : ''}`}
            onClick={() => setSelected(item.dict)}
          >
            {item.dict} <span style={{ opacity: 0.72, fontSize: 11 }}>({item.meaning})</span>
          </button>
        ))}
      </div>

      <div className="meta-inline" style={{ marginTop: 0, marginBottom: 10 }}>
        <span className="meta-inline-accent">{active.wordClass}</span>
        <span className="jp">{active.reading}</span>
        <span>{active.meaning}</span>
      </div>

      <div className="table-wrap" style={{ margin: 0 }}>
        <table className="docs-table">
          <thead>
            <tr>
              <th>Bentuk</th>
              <th>Output</th>
              <th>Pemakaian / Aturan</th>
            </tr>
          </thead>
          <tbody>
            {active.forms.map((row) => (
              <tr key={row.name}>
                <td><strong>{row.name}</strong></td>
                <td className="jp" style={{ fontSize: 15, color: 'var(--text)', fontWeight: 600 }}>{row.jp}</td>
                <td>{row.usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
