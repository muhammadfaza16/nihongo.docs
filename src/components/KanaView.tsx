import { useState } from 'react';
import {
  CONFUSABLE_GROUPS,
  DAKUTEN_ROWS,
  EXTENDED_KATAKANA_ROWS,
  GOJUON_ROWS,
  KANA_CONFUSABLE_CHECKS,
  PITCH_MORA_EXAMPLES,
  YOUON_ROWS,
  type KanaCell,
  type KanaRow,
} from '../content/kana';
import type { ActiveRoute } from '../content/schema';
import { isSpeechSupported, speakJapanese } from '../lib/speech';
import { ContrastCheckSection, DocPager, MasteryToggle, PersonalNote, type PagerLink } from './StudyTools';

type KanaDisplay = 'hiragana' | 'katakana' | 'both';

function KanaGridTable({
  rows,
  headers,
  display,
  recallMode,
  peeked,
  onTogglePeek,
}: {
  rows: KanaRow[];
  headers: string[];
  display: KanaDisplay;
  recallMode: boolean;
  peeked: Set<string>;
  onTogglePeek: (key: string) => void;
}) {
  return (
    <div className="kana-table" role="grid">
      <div
        className="kana-row kana-header-row"
        style={{ gridTemplateColumns: `44px repeat(${headers.length}, minmax(0, 1fr))` }}
      >
        <div className="kana-row-label" />
        {headers.map((h) => (
          <div key={h} className="kana-col-head">
            {h}
          </div>
        ))}
      </div>

      {rows.map((r) => (
        <div
          key={r.row}
          className="kana-row"
          style={{ gridTemplateColumns: `44px repeat(${headers.length}, minmax(0, 1fr))` }}
        >
          <div className="kana-row-label">{r.row}</div>
          {r.cells.map((cell, ci) => {
            if (!cell) {
              return <div key={ci} className="kana-cell is-empty" aria-hidden="true" />;
            }
            const cellKey = `${r.row}-${cell.h}`;
            const showReading = !recallMode || peeked.has(cellKey);
            return (
              <KanaCellButton
                key={cellKey}
                cell={cell}
                display={display}
                showReading={showReading}
                onClick={() => {
                  speakJapanese(cell.h, 0.9);
                  if (recallMode) onTogglePeek(cellKey);
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

function KanaCellButton({
  cell,
  display,
  showReading,
  onClick,
}: {
  cell: KanaCell;
  display: KanaDisplay;
  showReading: boolean;
  onClick: () => void;
}) {
  const glyphNode =
    display === 'hiragana' ? (
      <span className="kana-glyph jp">{cell.h}</span>
    ) : display === 'katakana' ? (
      <span className="kana-glyph jp">{cell.k}</span>
    ) : (
      <span className="kana-glyph-pair jp">
        <span>{cell.h}</span>
        <span className="kana-glyph-sep">/</span>
        <span className="kana-glyph-kata">{cell.k}</span>
      </span>
    );

  return (
    <button
      type="button"
      className={`kana-cell is-interactive${cell.irregular ? ' is-irregular' : ''}`}
      onClick={onClick}
      title={`Klik untuk dengar bunyi "${cell.h}" (${cell.r})`}
    >
      {glyphNode}
      <span className={`kana-romaji${showReading ? '' : ' is-hidden'}`}>
        {showReading ? cell.r : '·'}
      </span>
    </button>
  );
}

export function KanaView({
  recallMode,
  isMastered,
  onToggleMastered,
  note,
  onSaveNote,
  next,
  onNavigate,
}: {
  recallMode: boolean;
  isMastered: boolean;
  onToggleMastered: () => void;
  note: string;
  onSaveNote: (val: string) => void;
  next?: PagerLink;
  onNavigate: (route: ActiveRoute) => void;
}) {
  const [display, setDisplay] = useState<KanaDisplay>('both');
  const [peeked, setPeeked] = useState<Set<string>>(() => new Set());

  const togglePeek = (key: string) => {
    setPeeked((prev) => {
      const nextSet = new Set(prev);
      if (nextSet.has(key)) nextSet.delete(key);
      else nextSet.add(key);
      return nextSet;
    });
  };

  return (
    <article className="article-wide">
      <div className="breadcrumb">panduan / kana</div>
      <header className="doc-header">
        <h1 className="doc-title">Hiragana & Katakana</h1>
        <p className="doc-subtitle">
          Sistem suku kata dasar bahasa Jepang. Hiragana dipakai untuk partikel, akhiran konjugasi, dan kata asli; Katakana dipakai untuk kata serapan, nama asing, dan penekanan.
        </p>
        <div className="meta-inline">
          <span className="level-pill is-n5">N5</span>
          <span>46 huruf dasar · 25 dakuten · 33 youon</span>
        </div>
      </header>

      <div className="kana-toolbar">
        <div className="furigana-bar" role="group" aria-label="Tampilan aksara">
          {(
            [
              ['hiragana', 'Hiragana'],
              ['katakana', 'Katakana'],
              ['both', 'Berdampingan'],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              className={`seg-btn${display === mode ? ' is-active' : ''}`}
              onClick={() => setDisplay(mode)}
            >
              {label}
            </button>
          ))}
        </div>

        {recallMode && (
          <div className="kana-recall-hint">
            Mode Uji arti aktif — klik huruf untuk melihat bunyinya.
            {peeked.size > 0 && (
              <button
                type="button"
                className="text-action"
                style={{ marginLeft: 8 }}
                onClick={() => setPeeked(new Set())}
              >
                sembunyikan semua
              </button>
            )}
          </div>
        )}
      </div>

      <section id="gojuon" className="section-block">
        <h2 className="section-heading">1. Tabel Dasar (Gojuon · 46 huruf)</h2>
        <p className="prose-p">
          Baris yang ditandai aksen merah (<code>し shi</code>, <code>ち chi</code>, <code>つ tsu</code>, <code>ふ fu</code>, <code>を o</code>) sedikit menyimpang dari pola konsonan + vokal biasa.
        </p>
        <KanaGridTable
          rows={GOJUON_ROWS}
          headers={['a', 'i', 'u', 'e', 'o']}
          display={display}
          recallMode={recallMode}
          peeked={peeked}
          onTogglePeek={togglePeek}
        />
      </section>

      <section id="dakuten" className="section-block">
        <h2 className="section-heading">2. Dakuten & Handakuten (゛ / ゜)</h2>
        <p className="prose-p">
          Tanda <code>゛</code> (dakuten) menyuarakan konsonan (<code>k→g</code>, <code>s→z</code>, <code>t→d</code>, <code>h→b</code>). Tanda <code>゜</code> (handakuten) khusus mengubah baris <code>h→p</code>. Dalam pengucapan modern, <code>ぢ</code> dibaca sama dengan <code>じ</code> (ji) dan <code>づ</code> sama dengan <code>ず</code> (zu).
        </p>
        <KanaGridTable
          rows={DAKUTEN_ROWS}
          headers={['a', 'i', 'u', 'e', 'o']}
          display={display}
          recallMode={recallMode}
          peeked={peeked}
          onTogglePeek={togglePeek}
        />
      </section>

      <section id="youon" className="section-block">
        <h2 className="section-heading">3. Kombinasi Youon (ゃ・ゅ・ょ kecil)</h2>
        <p className="prose-p">
          Kana berakhiran bunyi <code>-i</code> digabung dengan <code>ゃ / ゅ / ょ</code> berukuran kecil menjadi 1 ketukan (mora). Bandingkan ukuran: <code>びょういん</code> (rumah sakit) vs <code>びよういん</code> (salon).
        </p>
        <KanaGridTable
          rows={YOUON_ROWS}
          headers={['ya', 'yu', 'yo']}
          display={display}
          recallMode={recallMode}
          peeked={peeked}
          onTogglePeek={togglePeek}
        />
      </section>

      <section id="sound-rules" className="section-block">
        <h2 className="section-heading">4. Aturan Bunyi Penting</h2>
        <div className="table-wrap">
          <table className="docs-table">
            <thead>
              <tr>
                <th>Aturan</th>
                <th>Penulisan</th>
                <th>Contoh & Perbedaan Makna</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Sokuon (jeda konsonan)</strong></td>
                <td className="jp">っ / ッ (kecil)</td>
                <td>
                  Menahan konsonan berikutnya selama 1 ketukan penuh.{' '}
                  <span className="jp">きて</span> (datang) vs <span className="jp">きって</span> (prangko);{' '}
                  <span className="jp">カップ</span> (kappu).
                </td>
              </tr>
              <tr>
                <td><strong>Vokal panjang (Hiragana)</strong></td>
                <td className="jp">おう → ō · えい → ē</td>
                <td>
                  Bunyi <code>o</code> panjang lazim ditulis <code>う</code> (<span className="jp">とうきょう</span> = Tōkyō). Bunyi <code>e</code> panjang lazim ditulis <code>い</code> (<span className="jp">せんせい</span> = sensē).
                </td>
              </tr>
              <tr>
                <td><strong>Vokal panjang (Katakana)</strong></td>
                <td className="jp">ー (chōonpu)</td>
                <td>
                  Tanda strip <code>ー</code> memanjangkan vokal sebelumnya: <span className="jp">コーヒー</span> (kōhī), <span className="jp">データ</span> (dēta).
                </td>
              </tr>
              <tr>
                <td><strong>Partikel khusus</strong></td>
                <td className="jp">は · へ · を</td>
                <td>
                  Saat berfungsi sebagai partikel, <code>は</code> dibaca <strong>wa</strong>, <code>へ</code> dibaca <strong>e</strong>, dan <code>を</code> dibaca <strong>o</strong>.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="confusables" className="section-block">
        <h2 className="section-heading">5. Pasangan Huruf yang Sering Tertukar</h2>
        <p className="prose-p">
          Fokus pada arah tarikan dan ada-tidaknya simpul — jangan dihafal lewat bentuk globalnya.
        </p>
        <div className="compare-grid">
          {CONFUSABLE_GROUPS.map((group, idx) => (
            <div key={idx} className="compare-card">
              <div className="compare-card-head">
                <span className="compare-label jp">
                  {group.chars.map((c) => c.glyph).join(' · ')}
                </span>
                <span className={`level-pill ${group.script === 'Hiragana' ? 'is-n5' : 'is-n4'}`}>
                  {group.script}
                </span>
              </div>
              <div className="confusable-list">
                {group.chars.map((c) => (
                  <div key={c.glyph} className="confusable-item">
                    <span className="confusable-glyph jp">{c.glyph}</span>
                    <div className="confusable-text">
                      <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)' }}>
                        {c.reading}
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                        {c.cue}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="extended-katakana" className="section-block">
        <h2 className="section-heading">6. Katakana Serapan Asing (外来語専用音)</h2>
        <p className="prose-p">
          Kombinasi vokal kecil (<code>ァ・ィ・ゥ・ェ・ォ</code>) dipakai untuk menuliskan bunyi asing seperti <code>fa / ti / di / che / wi / v</code> — sangat penting untuk menulis nama Indonesia dan membaca istilah kerja lapangan. Klik setiap kombinasi untuk mendengar pelafalannya.
        </p>
        <div className="table-wrap">
          <table className="docs-table">
            <thead>
              <tr>
                <th>Kelompok</th>
                <th>Kombinasi & Bunyi</th>
                <th>Contoh Istilah Nyata</th>
              </tr>
            </thead>
            <tbody>
              {EXTENDED_KATAKANA_ROWS.map((row) => (
                <tr key={row.group}>
                  <td><strong>{row.group}</strong></td>
                  <td>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {row.items.map((it) => (
                        <button
                          key={it.k}
                          type="button"
                          className="chip-btn jp"
                          onClick={() => speakJapanese(it.example, 0.9)}
                          title={`Dengar contoh ${it.example}`}
                        >
                          <strong>{it.k}</strong> <span className="mono" style={{ fontSize: 11 }}>{it.r}</span>
                        </button>
                      ))}
                    </div>
                  </td>
                  <td style={{ fontSize: 13 }}>
                    {row.items.map((it, idx) => (
                      <span key={it.k}>
                        {idx > 0 && ' · '}
                        <span className="jp" style={{ fontWeight: 600 }}>{it.example}</span> ({it.meaning})
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="mora-pitch" className="section-block">
        <h2 className="section-heading">7. Ritme Ketukan (Mora) & Intonasi Dasar (Pitch Accent)</h2>
        <p className="prose-p">
          Bahasa Jepang berbasis <strong>ketukan rata (mora)</strong>, bukan tekanan keras seperti bahasa Inggris. Setiap 1 kana normal, <code>っ</code> kecil, <code>ー</code> panjang, dan <code>ん</code> bernilai tepat <strong>1 ketukan penuh</strong>; sedangkan kombinasi <em>youon</em> (<code>びょ</code>, <code>しゃ</code>) menyatu menjadi 1 ketukan.
        </p>
        <div className="table-wrap">
          <table className="docs-table">
            <thead>
              <tr>
                <th>Pasangan Kritis</th>
                <th>Pola Ketukan / Nada</th>
                <th>Perbedaan Makna</th>
              </tr>
            </thead>
            <tbody>
              {PITCH_MORA_EXAMPLES.map((m, idx) => (
                <tr key={idx}>
                  <td className="jp">
                    <strong>{m.pair}</strong>
                    {isSpeechSupported() && (
                      <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                        <button type="button" className="text-action" onClick={() => speakJapanese(m.sayA, 0.85)}>
                          dengar A
                        </button>
                        <button type="button" className="text-action" onClick={() => speakJapanese(m.sayB, 0.85)}>
                          dengar B
                        </button>
                      </div>
                    )}
                  </td>
                  <td className="mono" style={{ fontSize: 12.5 }}>{m.beats}</td>
                  <td>{m.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ContrastCheckSection
        checks={KANA_CONFUSABLE_CHECKS}
        furiganaMode="off"
        showRomaji={false}
        title="8. Cek Cepat Huruf Mirip & Katakana Kerja"
        collapsible
        defaultOpen={false}
      />

      <MasteryToggle mastered={isMastered} onToggle={onToggleMastered} />
      <PersonalNote key="kana" note={note} onSave={onSaveNote} />
      <DocPager next={next} onNavigate={onNavigate} />
    </article>
  );
}
