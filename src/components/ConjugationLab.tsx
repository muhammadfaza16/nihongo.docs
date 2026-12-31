import { useMemo, useState } from 'react';
import {
  conjugateWord,
  deconjugateWord,
  type WordKind,
} from '../lib/conjugator';
import { kanaToRomaji } from '../lib/romajiToKana';

interface PresetItem {
  dict: string;
  reading?: string;
  meaning: string;
  kind?: WordKind;
}

const VERB_PRESETS: PresetItem[] = [
  { dict: '食べる', reading: 'たべる', meaning: 'makan · Ichidan', kind: 'ichidan' },
  { dict: '書く', reading: 'かく', meaning: 'menulis · Godan', kind: 'godan' },
  { dict: '読む', reading: 'よむ', meaning: 'membaca · Godan', kind: 'godan' },
  { dict: '帰る', reading: 'かえる', meaning: 'pulang · Godan jebakan -eru!', kind: 'godan' },
  { dict: '行く', reading: 'いく', meaning: 'pergi · Godan pengecualian', kind: 'godan' },
  { dict: 'する', reading: 'する', meaning: 'melakukan · Irregular', kind: 'suru' },
  { dict: '来る', reading: 'くる', meaning: 'datang · Irregular', kind: 'kuru' },
];

const ADJ_PRESETS: PresetItem[] = [
  { dict: '高い', reading: 'たかい', meaning: 'mahal/tinggi · い-Adj', kind: 'i-adj' },
  { dict: 'いい', reading: 'いい', meaning: 'bagus · い-Adj irreguler', kind: 'i-adj' },
  { dict: '静か', reading: 'しずか', meaning: 'tenang · な-Adj', kind: 'na-adj' },
  { dict: 'きれい', reading: 'きれい', meaning: 'indah · な-Adj jebakan -い!', kind: 'na-adj' },
];

const DECONJ_PRESETS = [
  '待たされた',
  '食べさせられた',
  '飲んじゃった',
  '行かなかった',
  '書かなくてはいけない',
  '高かった',
  '静かじゃなかった',
];

export function ConjugationLab({ showRomaji = false }: { showRomaji?: boolean }) {
  const [mode, setMode] = useState<'conjugate' | 'deconjugate'>('conjugate');
  const [wordType, setWordType] = useState<'verb' | 'adj'>('verb');
  const [query, setQuery] = useState('食べる');
  const [forcedKind, setForcedKind] = useState<WordKind | 'auto'>('auto');
  const [deconjInput, setDeconjInput] = useState('待たされた');

  const result = useMemo(
    () => conjugateWord(query, forcedKind === 'auto' ? undefined : forcedKind),
    [query, forcedKind]
  );

  const presetReading = useMemo(
    () => [...VERB_PRESETS, ...ADJ_PRESETS].find((p) => p.dict === query)?.reading,
    [query]
  );

  const kanaResult = useMemo(() => {
    if (!showRomaji) return null;
    if (presetReading && presetReading !== query) {
      return conjugateWord(presetReading, forcedKind === 'auto' ? undefined : forcedKind);
    }
    return null;
  }, [showRomaji, presetReading, query, forcedKind]);

  const deconjResults = useMemo(() => deconjugateWord(deconjInput), [deconjInput]);

  const presets = wordType === 'verb' ? VERB_PRESETS : ADJ_PRESETS;

  return (
    <div className="lab-shell">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div className="furigana-bar" role="group" aria-label="Mode lab">
          <button
            type="button"
            className={`seg-btn${mode === 'conjugate' ? ' is-active' : ''}`}
            onClick={() => setMode('conjugate')}
          >
            Konjugasi Kata
          </button>
          <button
            type="button"
            className={`seg-btn${mode === 'deconjugate' ? ' is-active' : ''}`}
            onClick={() => setMode('deconjugate')}
          >
            Bedah Bentuk (De-conjugate)
          </button>
        </div>

        {mode === 'conjugate' && (
          <div className="furigana-bar" role="group" aria-label="Preset jenis kata">
            <button
              type="button"
              className={`seg-btn${wordType === 'verb' ? ' is-active' : ''}`}
              onClick={() => {
                setWordType('verb');
                setQuery('食べる');
                setForcedKind('ichidan');
              }}
            >
              Kata Kerja
            </button>
            <button
              type="button"
              className={`seg-btn${wordType === 'adj' ? ' is-active' : ''}`}
              onClick={() => {
                setWordType('adj');
                setQuery('高い');
                setForcedKind('i-adj');
              }}
            >
              Adjektiva (い・な)
            </button>
          </div>
        )}
      </div>

      {mode === 'conjugate' ? (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <input
              type="text"
              className="lab-input jp"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setForcedKind('auto');
              }}
              placeholder="Ketik verba/adjektiva Jepang (mis. 泳ぐ, 勉強する, 帰る, 静か)..."
              aria-label="Kata dasar untuk dikonjugasi"
            />
            <select
              className="lab-select"
              value={forcedKind}
              onChange={(e) => setForcedKind(e.target.value as WordKind | 'auto')}
              aria-label="Kelas kata"
            >
              <option value="auto">Auto-deteksi</option>
              <option value="godan">Godan (五段)</option>
              <option value="ichidan">Ichidan (一段)</option>
              <option value="suru">Irregular (する)</option>
              <option value="kuru">Irregular (来る)</option>
              <option value="i-adj">い-Adjective</option>
              <option value="na-adj">な-Adjective</option>
            </select>
          </div>

          <div className="lab-verb-row">
            {presets.map((item) => (
              <button
                key={item.dict}
                type="button"
                className={`chip-btn jp${query === item.dict ? ' is-active' : ''}`}
                onClick={() => {
                  setQuery(item.dict);
                  setForcedKind(item.kind ?? 'auto');
                }}
              >
                {item.dict} <span style={{ opacity: 0.72, fontSize: 11 }}>({item.meaning})</span>
              </button>
            ))}
          </div>

          {result ? (
            <>
              <div className="meta-inline" style={{ marginTop: 0, marginBottom: 10 }}>
                <span className="meta-inline-accent">{result.kindLabel}</span>
                <span className="jp" style={{ fontWeight: 600 }}>{result.dict}</span>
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
                    {result.forms.map((row, rIdx) => {
                      const romSource = kanaResult?.forms[rIdx]?.jp ?? row.jp;
                      const parenKana = row.jp.match(/\(([ぁ-んァ-ヶー]+)\)/)?.[1];
                      const romText = showRomaji
                        ? parenKana
                          ? kanaToRomaji(parenKana)
                          : !/[\u4e00-\u9faf]/.test(romSource)
                            ? kanaToRomaji(romSource.replace(/\(\+ N\)/g, '').trim())
                            : ''
                        : '';
                      return (
                        <tr key={row.name}>
                          <td><strong>{row.name}</strong></td>
                          <td>
                            <div className="jp" style={{ fontSize: 15, color: 'var(--text)', fontWeight: 600 }}>{row.jp}</div>
                            {romText && (
                              <div className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{romText}</div>
                            )}
                          </td>
                          <td>{row.usage}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <p className="prose-p" style={{ marginBottom: 0, fontSize: 13 }}>
              Ketik bentuk kamus verba atau adjektiva dalam kana/kanji (contoh: <span className="jp">待つ</span>, <span className="jp">確認する</span>, <span className="jp">新しい</span>).
            </p>
          )}
        </>
      ) : (
        <>
          <div style={{ marginBottom: 10 }}>
            <input
              type="text"
              className="lab-input jp"
              style={{ width: '100%' }}
              value={deconjInput}
              onChange={(e) => setDeconjInput(e.target.value)}
              placeholder="Tempel bentuk terkonjugasi dari bacaan (mis. 待たされた, 飲んじゃった, 食べさせられた)..."
              aria-label="Kata terkonjugasi untuk dibedah"
            />
          </div>

          <div className="lab-verb-row">
            {DECONJ_PRESETS.map((sample) => (
              <button
                key={sample}
                type="button"
                className={`chip-btn jp${deconjInput === sample ? ' is-active' : ''}`}
                onClick={() => setDeconjInput(sample)}
              >
                {sample}
              </button>
            ))}
          </div>

          {deconjResults.length > 0 ? (
            <div className="deconj-list">
              {deconjResults.map((cand, idx) => (
                <div key={idx} className="deconj-row">
                  <div className="deconj-head">
                    <span className="jp deconj-base">{cand.base}</span>
                    <span className="nav-level">{cand.kindHint}</span>
                  </div>
                  <div className="deconj-steps">
                    {[...cand.steps].reverse().join(' → ')}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="prose-p" style={{ marginBottom: 0, fontSize: 13 }}>
              Belum ditemukan pola akhiran untuk &ldquo;<span className="jp">{deconjInput}</span>&rdquo; — mungkin sudah berupa bentuk kamus dasar atau kata benda.
            </p>
          )}
        </>
      )}
    </div>
  );
}
