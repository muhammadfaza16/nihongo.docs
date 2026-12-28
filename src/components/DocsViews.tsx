import { ArrowRight, Bookmark } from 'lucide-react';
import { useState } from 'react';
import { KANJI_COMPONENTS, type MergedDocsData } from '../content';
import { stripRuby } from '../content/rubyParser';
import type {
  ActiveRoute,
  FuriganaMode,
  GrammarEntry,
  GuideEntry,
  JLPTLevel,
  PitfallEntry,
  SourceBinding,
} from '../content/schema';
import { MICRO_TUNNELS } from '../core/tunnels';
import { ConjugationLab } from './ConjugationLab';
import { ExampleCard } from './ExampleCard';
import type { PeekTarget } from './PeekDrawer';
import { RubyText } from './RubyText';
import { DocPager, PersonalNote, RecallText, type PagerLink } from './StudyTools';

export interface RecentPage {
  key: string;
  label: string;
  sublabel: string;
  route: ActiveRoute;
}

interface SharedViewProps {
  data: MergedDocsData;
  furiganaMode: FuriganaMode;
  showRomaji: boolean;
  recallMode: boolean;
  onNavigate: (route: ActiveRoute) => void;
  onStartTunnel?: (tunnelId: string) => void;
  bookmarks: string[];
  onToggleBookmark: (key: string) => void;
  recentPages?: RecentPage[];
}

/* ==================== OVERVIEW ==================== */
export function OverviewView({
  data,
  furiganaMode,
  showRomaji,
  recallMode,
  onNavigate,
  onStartTunnel,
  recentPages = [],
}: SharedViewProps) {
  const latest = recentPages[0];
  const others = recentPages.slice(1, 4);

  return (
    <div className="article-wide">
      <div className="doc-header overview-header">
        <h1 className="doc-title">Referensi Bahasa Jepang N5–N3</h1>
        <p className="doc-subtitle">
          Tata bahasa, perbedaan pola yang sering tertukar, kanji per komponen, dan bahasa lisan. Atur <strong>Furigana</strong> atau aktifkan <strong>Uji arti</strong> di bar atas untuk latihan baca aktif.
        </p>

        {latest && (
          <div className="continue-strip" aria-label="Lanjutkan membaca">
            <span className="continue-kicker">Lanjutkan</span>
            <button
              type="button"
              className="continue-primary"
              onClick={() => onNavigate(latest.route)}
            >
              <span className="jp">{latest.label}</span>
              <ArrowRight size={13} />
            </button>
            {others.length > 0 && (
              <span className="continue-others">
                {others.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className="text-action jp"
                    onClick={() => onNavigate(item.route)}
                  >
                    {item.label}
                  </button>
                ))}
              </span>
            )}
          </div>
        )}
      </div>

      <section className="section-block">
        <div className="index-list">
          <button type="button" className="index-item" onClick={() => onNavigate({ section: 'kana' })}>
            <span className="index-item-title">
              <span>Hiragana & Katakana</span>
              <span className="nav-level is-n5 jp">あ/ア</span>
            </span>
            <span className="index-item-desc">Tabel 46 huruf dasar, dakuten, youon, aturan bunyi, dan huruf mirip.</span>
          </button>

          <button type="button" className="index-item" onClick={() => onNavigate({ section: 'guides', id: 'mental-model' })}>
            <span className="index-item-title">
              <span>Struktur Dasar Kalimat</span>
              <span className="nav-level is-n5">Guide</span>
            </span>
            <span className="index-item-desc">Urutan modifier di kiri, subjek implisit, dan fungsi plain form.</span>
          </button>

          <button type="button" className="index-item" onClick={() => onNavigate({ section: 'guides', id: 'conjugation-engine' })}>
            <span className="index-item-title">
              <span>Konjugasi Kata Kerja</span>
              <span className="nav-level is-n4">Tabel</span>
            </span>
            <span className="index-item-desc">Aturan Ichidan, Godan, Irregular, dan tabel inspeksi lengkap.</span>
          </button>

          <button type="button" className="index-item" onClick={() => onNavigate({ section: 'pitfalls', id: 'wa-vs-ga' })}>
            <span className="index-item-title">
              <span>Perbandingan Pola</span>
              <span className="nav-level is-n3">{data.pitfalls.length} topik</span>
            </span>
            <span className="index-item-desc">は/が, に/で, たら/ば/なら/と, わけだ/はずだ/べきだ, 自動詞/他動詞.</span>
          </button>

          <button type="button" className="index-item" onClick={() => onNavigate({ section: 'grammar', id: 'wa-particle' })}>
            <span className="index-item-title">
              <span>Referensi Grammar</span>
              <span className="nav-level is-n3">{data.grammar.length} entri</span>
            </span>
            <span className="index-item-desc">Partikel, aspek, konjungsi, kondisional, modalitas N3, pasif, kausatif.</span>
          </button>

          <button type="button" className="index-item" onClick={() => onNavigate({ section: 'reading' })}>
            <span className="index-item-title">
              <span>Bacaan Beranotasi (Dokkai)</span>
              <span className="nav-level is-n3">{data.readings.length} teks</span>
            </span>
            <span className="index-item-desc">Teks pendek N5 → N3 dengan potong klausa, link grammar, dan Uji arti.</span>
          </button>

          <button type="button" className="index-item" onClick={() => onNavigate({ section: 'spoken' })}>
            <span className="index-item-title">
              <span>Bahasa Lisan</span>
              <span className="nav-level is-n4">{data.spoken.length} bentuk</span>
            </span>
            <span className="index-item-desc">Kontraksi percakapan, partikel akhir, dan penghilangan partikel.</span>
          </button>

          <button type="button" className="index-item" onClick={() => onNavigate({ section: 'kanji' })}>
            <span className="index-item-title">
              <span>Kanji</span>
              <span className="nav-level is-n5">{data.kanji.length} huruf</span>
            </span>
            <span className="index-item-desc">Pengelompokan berdasarkan komponen radikal dan kata majemuk umum.</span>
          </button>

          <button type="button" className="index-item" onClick={() => onNavigate({ section: 'vocab' })}>
            <span className="index-item-title">
              <span>Kosakata</span>
              <span className="nav-level is-n4">{data.vocabClusters.length} kelompok</span>
            </span>
            <span className="index-item-desc">Konektor, kata kerja kognitif, perubahan, dan adverbia dengan contoh.</span>
          </button>
        </div>
      </section>

      <section className="section-block">
        <div className="section-head-inline">
          <h2 className="section-heading" style={{ margin: 0 }}>Jalur Baca (Micro-Tunnels)</h2>
          <span className="nav-level">4–6 langkah · 10–15 mnt</span>
        </div>
        <div className="tunnel-list">
          {MICRO_TUNNELS.map((t) => (
            <button
              key={t.id}
              type="button"
              className="tunnel-row"
              onClick={() => onStartTunnel?.(t.id)}
            >
              <div className="tunnel-row-main">
                <span className="tunnel-row-title">{t.title}</span>
                <span className="tunnel-row-goal">{t.goal}</span>
              </div>
              <span className="tunnel-row-meta">
                <span className={`level-pill is-${t.level.slice(0, 2).toLowerCase()}`}>{t.level}</span>
                <span className="nav-level">{t.steps.length} langkah</span>
                <ArrowRight size={13} style={{ color: 'var(--text-muted)' }} />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-heading">Contoh Kontrol Baca</h2>
        <ExampleCard
          example={{
            id: 'hero-demo',
            jp: '毎日[まいにち|N5] 少[すこ|N5]しずつ 読[よ|N5]む 量[りょう|N3]が 増[ふ|N4]えるにつれて、ふりがななしでも 意味[いみ|N4]が 自然[しぜん|N3]に 頭[あたま|N5]に 入[はい|N5]るようになる。',
            romaji: 'Mainichi sukoshi zutsu yomu ryou ga fueru ni tsurete, furigana nashi de mo imi ga shizen ni atama ni hairu you ni naru.',
            idTranslation: 'Seiring bertambahnya porsi membaca setiap hari, makna kalimat masuk secara alami tanpa furigana.',
            register: 'plain',
            note: 'Mode >N5 menyembunyikan kanji N5; >N4 menyembunyikan N5–N4. Aktifkan "Uji arti" (R) untuk menyembunyikan terjemahan.',
            breakdown: [
              { surface: '読む量', reading: 'よむりょう', gloss: 'jumlah yang dibaca', role: 'subjek' },
              { surface: 'につれて', gloss: 'seiring dengan', role: 'N3' },
              { surface: '自然に', reading: 'しぜんに', gloss: 'secara alami', role: 'adverbia' },
              { surface: 'ようになる', gloss: 'menjadi bisa / terbiasa', role: 'N3' },
            ],
            source: 'original-docs',
          }}
          furiganaMode={furiganaMode}
          showRomaji={showRomaji}
          recallMode={recallMode}
        />
      </section>
    </div>
  );
}

/* ==================== GUIDE VIEW ==================== */
export function GuideView({
  entry,
  furiganaMode,
  note,
  onSaveNote,
  prev,
  next,
  onNavigate,
}: {
  entry: GuideEntry;
  furiganaMode: FuriganaMode;
  note: string;
  onSaveNote: (val: string) => void;
  prev?: PagerLink;
  next?: PagerLink;
  onNavigate: (route: ActiveRoute) => void;
}) {
  return (
    <article className="article">
      <div className="breadcrumb">panduan / {entry.id}</div>
      <header className="doc-header">
        <h1 className="doc-title">{entry.title}</h1>
        <p className="doc-subtitle">{entry.subtitle}</p>
        <div className="meta-inline">
          <span>{entry.levelScope}</span>
        </div>
      </header>

      {entry.overlayNotes && entry.overlayNotes.length > 0 && (
        <div className="callout tone-overlay">
          {entry.overlayNotes.map((n, i) => (
            <div key={i} className="callout-body">
              <strong>{n.ref ? `${n.ref} — ` : ''}{n.packName}:</strong> {n.note}
            </div>
          ))}
        </div>
      )}

      {entry.sections.map((sec) => (
        <section key={sec.id} id={sec.id} className="section-block">
          <h2 className="section-heading">{sec.heading}</h2>
          {sec.blocks.map((block, idx) => {
            if (block.type === 'paragraph') {
              return <p key={idx} className="prose-p">{block.text}</p>;
            }
            if (block.type === 'list' && block.items) {
              return (
                <ul key={idx} className="prose-list">
                  {block.items.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              );
            }
            if (block.type === 'callout') {
              return (
                <div key={idx} className={`callout tone-${block.tone ?? 'info'}`}>
                  {block.heading && <div className="callout-title">{block.heading}</div>}
                  <div className="callout-body">{block.text}</div>
                </div>
              );
            }
            if (block.type === 'code-pattern' && block.codeLines) {
              return (
                <div key={idx} className="signature-box">
                  {block.codeLines.map((line, i) => (
                    <div key={i} className="signature-line">
                      <span className="status-tag" style={{ marginRight: 8 }}>{line.label}</span>
                      <span className="jp" style={{ fontSize: 15.5 }}>
                        <RubyText text={line.jp} mode={furiganaMode} />
                      </span>
                      {line.note && (
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                          {line.note}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              );
            }
            if (block.type === 'table' && block.headers && block.rows) {
              return (
                <div key={idx} className="table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>{block.headers.map((h, hIdx) => <th key={`${h}-${hIdx}`}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>
                              <RubyText text={cell} mode={furiganaMode} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            if (block.type === 'conjugation-lab') {
              return <ConjugationLab key={idx} />;
            }
            return null;
          })}
        </section>
      ))}

      <PersonalNote key={`guide:${entry.id}`} note={note} onSave={onSaveNote} />
      <DocPager prev={prev} next={next} onNavigate={onNavigate} />
    </article>
  );
}

/* ==================== GRAMMAR VIEW ==================== */
export function GrammarView({
  entry,
  data,
  furiganaMode,
  showRomaji,
  recallMode,
  onNavigate,
  onPeek,
  isBookmarked,
  onToggleBookmark,
  note,
  onSaveNote,
  prev,
  next,
}: {
  entry: GrammarEntry;
  data: MergedDocsData;
  furiganaMode: FuriganaMode;
  showRomaji: boolean;
  recallMode: boolean;
  onNavigate: (route: ActiveRoute) => void;
  onPeek: (target: PeekTarget) => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  note: string;
  onSaveNote: (val: string) => void;
  prev?: PagerLink;
  next?: PagerLink;
}) {
  return (
    <article className="article">
      <div className="breadcrumb">grammar / {entry.category} / {entry.id}</div>

      <header className="doc-header">
        <div className="doc-header-top">
          <h1 className="doc-title">
            <span className="jp" style={{ marginRight: 10 }}>
              <RubyText text={entry.patternRuby} mode={furiganaMode} />
            </span>
            <span style={{ fontWeight: 400, fontSize: 20, color: 'var(--text-secondary)' }}>
              {entry.titleId}
            </span>
          </h1>
          <button
            type="button"
            className={`topbar-link${isBookmarked ? ' is-active' : ''}`}
            onClick={onToggleBookmark}
            title="Simpan referensi"
          >
            <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
            <span>{isBookmarked ? 'Tersimpan' : 'Simpan'}</span>
          </button>
        </div>

        <p className="doc-subtitle">{entry.summary}</p>
        <div className="meta-inline">
          <span className={`level-pill is-${entry.level.toLowerCase()}`}>{entry.level}</span>
          {entry.registerScope && entry.registerScope !== 'neutral' && (
            <span className="status-tag">
              {entry.registerScope === 'written' ? 'tertulis <w>' : 'lisan <s>'}
            </span>
          )}
          {entry.pareto === 'core' && <span>inti</span>}
          {showRomaji && <span>{entry.romaji}</span>}
        </div>
      </header>

      <section id="syntax" className="section-block">
        <div className="signature-box">
          <div className="signature-label">Bentuk</div>
          {entry.signature.map((sig, i) => (
            <div key={i} className="signature-line">
              <RubyText text={sig} mode={furiganaMode} />
            </div>
          ))}
          {entry.formationTable && entry.formationTable.length > 0 && (
            <div className="formation-grid">
              {entry.formationTable.map((row, idx) => (
                <div key={idx} className="formation-row">
                  <span className="formation-type">{row.type}</span>
                  <span className="formation-rule jp">
                    <RubyText text={row.rule} mode={furiganaMode} />
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {entry.overlayNotes && entry.overlayNotes.length > 0 && (
        <section id="overlay-notes" className="section-block">
          {entry.overlayNotes.map((n, idx) => (
            <div key={idx} className="callout tone-overlay">
              <div className="callout-title">
                {n.packName} {n.ref ? `· ${n.ref}` : ''}
              </div>
              <div className="callout-body">{n.note}</div>
            </div>
          ))}
        </section>
      )}

      <section id="core-logic" className="section-block">
        <h2 className="section-heading">Aturan Pemakaian</h2>
        <ul className="prose-list">
          {entry.coreLogic.map((line, i) => <li key={i}>{line}</li>)}
        </ul>
      </section>

      <section id="examples" className="section-block">
        <h2 className="section-heading">Contoh</h2>
        <div>
          {entry.examples.map((ex) => (
            <ExampleCard
              key={`${ex.id}-${recallMode}`}
              example={ex}
              furiganaMode={furiganaMode}
              showRomaji={showRomaji}
              recallMode={recallMode}
            />
          ))}
        </div>
      </section>

      {entry.illegalTraps && entry.illegalTraps.length > 0 && (
        <section id="traps" className="section-block">
          <h2 className="section-heading">Batas Pemakaian (✗ Salah vs ✓ Benar)</h2>
          <div className="trap-list">
            {entry.illegalTraps.map((t, i) => (
              <div key={i} className="trap-row">
                <div className="trap-pair jp">
                  <span className="trap-wrong">✗ {t.wrong}</span>
                  <span className="trap-right">✓ {t.right}</span>
                </div>
                <div className="trap-why">{t.why}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {entry.miniDiff && entry.miniDiff.length > 0 && (
        <section id="minidiff" className="section-block">
          <h2 className="section-heading">Beda Cepat vs Pola Mirip</h2>
          <div className="table-wrap">
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Pola</th>
                  <th>Batas Makna</th>
                </tr>
              </thead>
              <tbody>
                {entry.miniDiff.map((row, i) => (
                  <tr key={i}>
                    <td className="jp" style={{ whiteSpace: 'nowrap' }}>
                      {row.targetId ? (
                        <button
                          type="button"
                          className="text-action jp"
                          style={{ color: 'var(--indigo)', fontWeight: 600, fontSize: 13.5 }}
                          onClick={() =>
                            onPeek({ kind: row.targetKind ?? 'grammar', id: row.targetId! })
                          }
                          title="Klik untuk intip cepat"
                        >
                          {row.pattern}
                        </button>
                      ) : (
                        <strong>{row.pattern}</strong>
                      )}
                    </td>
                    <td>{row.diff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {entry.nuances.length > 0 && (
        <section id="nuances" className="section-block">
          <h2 className="section-heading">Catatan & Pengecualian</h2>
          {entry.nuances.map((n, i) => (
            <div key={i} className="callout">
              <div className="callout-title">{n.title}</div>
              <div className="callout-body">
                {n.body}
                {n.exampleJp && (
                  <div style={{ marginTop: 6 }}>
                    <div className="jp" style={{ fontSize: 15.5, color: 'var(--text)' }}>
                      <RubyText text={n.exampleJp} mode={furiganaMode} />
                    </div>
                    {n.exampleId && (
                      <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>
                        <RecallText key={`${entry.id}-n-${i}-${recallMode}`} text={n.exampleId} recallMode={recallMode} />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

      {entry.compareWith && entry.compareWith.length > 0 && (
        <section id="compare" className="section-block">
          <h2 className="section-heading">Terkait</h2>
          <div className="link-row-grid">
            {entry.compareWith.map((cw) => {
              const targetTitle =
                cw.kind === 'pitfall'
                  ? data.pitfalls.find((p) => p.id === cw.targetId)?.title ?? cw.targetId
                  : data.grammar.find((g) => g.id === cw.targetId)?.pattern ?? cw.targetId;
              return (
                <button
                  key={`${cw.kind}-${cw.targetId}`}
                  type="button"
                  className="link-card"
                  onClick={() =>
                    onNavigate(
                      cw.kind === 'pitfall'
                        ? { section: 'pitfalls', id: cw.targetId }
                        : { section: 'grammar', id: cw.targetId }
                    )
                  }
                >
                  <div className="link-card-title">
                    <span className="jp">{targetTitle}</span>
                    <span className="nav-level">{cw.kind === 'pitfall' ? 'diff' : 'grammar'}</span>
                  </div>
                  <div className="link-card-desc">{cw.reason}</div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      <PersonalNote key={`grammar:${entry.id}`} note={note} onSave={onSaveNote} />
      <DocPager prev={prev} next={next} onNavigate={onNavigate} />
    </article>
  );
}

/* ==================== PITFALL VIEW ==================== */
export function PitfallView({
  entry,
  data,
  furiganaMode,
  showRomaji,
  recallMode,
  onNavigate,
  isBookmarked,
  onToggleBookmark,
  note,
  onSaveNote,
  prev,
  next,
}: {
  entry: PitfallEntry;
  data: MergedDocsData;
  furiganaMode: FuriganaMode;
  showRomaji: boolean;
  recallMode: boolean;
  onNavigate: (route: ActiveRoute) => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  note: string;
  onSaveNote: (val: string) => void;
  prev?: PagerLink;
  next?: PagerLink;
}) {
  return (
    <article className="article-wide">
      <div className="breadcrumb">perbandingan / {entry.id}</div>
      <header className="doc-header">
        <div className="doc-header-top">
          <div>
            <h1 className="doc-title jp">{entry.title}</h1>
            <p className="doc-subtitle">{entry.subtitle}</p>
          </div>
          <button
            type="button"
            className={`topbar-link${isBookmarked ? ' is-active' : ''}`}
            onClick={onToggleBookmark}
          >
            <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
            <span>{isBookmarked ? 'Tersimpan' : 'Simpan'}</span>
          </button>
        </div>
        <div className="meta-inline">
          <span className={`level-pill is-${entry.level.toLowerCase()}`}>{entry.level}</span>
        </div>
      </header>

      <div className="callout tone-tip">
        <div className="callout-title">Ringkasan cepat</div>
        <div className="callout-body">{entry.mentalRule}</div>
      </div>

      {entry.overlayNotes && entry.overlayNotes.length > 0 && (
        <div className="callout tone-overlay">
          {entry.overlayNotes.map((n, i) => (
            <div key={i} className="callout-body">
              <strong>{n.packName} {n.ref ? `· ${n.ref}` : ''}:</strong> {n.note}
            </div>
          ))}
        </div>
      )}

      <section className="section-block" id="comparison">
        <h2 className="section-heading">Perbandingan</h2>
        <div className="compare-grid">
          {entry.columns.map((col) => (
            <div key={col.label} className="compare-card">
              <div className="compare-card-head">
                <span className="compare-label">{col.label}</span>
                <span className={`level-pill is-${col.level.toLowerCase()}`}>{col.level}</span>
              </div>
              <div className="compare-pattern">{col.patternJp}</div>
              <div className="compare-question">{col.coreQuestion}</div>

              <div className="compare-subhead">Dipakai saat</div>
              <ul className="compare-list">
                {col.useWhen.map((u, i) => <li key={i}>{u}</li>)}
              </ul>

              <div className="compare-subhead">Hindari saat</div>
              <ul className="compare-list">
                {col.avoidWhen.map((a, i) => <li key={i}>{a}</li>)}
              </ul>

              <div className="compare-example">
                <div className="compare-example-jp">
                  <RubyText text={col.quickExampleJp} mode={furiganaMode} />
                </div>
                <div className="compare-example-id">
                  <RecallText
                    key={`${entry.id}-${col.label}-${recallMode}`}
                    text={col.quickExampleId}
                    recallMode={recallMode}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block" id="matrix">
        <h2 className="section-heading">Tabel Keputusan</h2>
        <div className="table-wrap">
          <table className="docs-table">
            <thead>
              <tr>
                {entry.decisionMatrix.headers.map((h) => <th key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {entry.decisionMatrix.rows.map((row, idx) => (
                <tr key={idx}>
                  {row.map((cell, ci) => (
                    <td key={ci} className={ci > 0 && ci < row.length - 1 ? 'jp' : undefined}>
                      {ci === 0 ? <strong>{cell}</strong> : <RubyText text={cell} mode={furiganaMode} />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-block" id="examples">
        <h2 className="section-heading">Contoh</h2>
        <div>
          {entry.examples.map((ex) => (
            <ExampleCard
              key={`${ex.id}-${recallMode}`}
              example={ex}
              furiganaMode={furiganaMode}
              showRomaji={showRomaji}
              recallMode={recallMode}
            />
          ))}
        </div>
      </section>

      {entry.relatedGrammarIds.length > 0 && (
        <section className="section-block">
          <h2 className="section-heading">Entri Terkait</h2>
          <div className="pill-bar">
            {entry.relatedGrammarIds.map((id) => {
              const g = data.grammar.find((item) => item.id === id);
              if (!g) return null;
              return (
                <button
                  key={id}
                  type="button"
                  className="chip-btn jp"
                  onClick={() => onNavigate({ section: 'grammar', id })}
                >
                  {g.pattern} · {g.titleId}
                </button>
              );
            })}
          </div>
        </section>
      )}

      <PersonalNote key={`pitfall:${entry.id}`} note={note} onSave={onSaveNote} />
      <DocPager prev={prev} next={next} onNavigate={onNavigate} />
    </article>
  );
}

/* ==================== SPOKEN VIEW ==================== */
export function SpokenView({ data, furiganaMode, recallMode }: SharedViewProps) {
  const [cat, setCat] = useState<'all' | 'contraction' | 'ending-particle' | 'omission'>('all');
  const rows = cat === 'all' ? data.spoken : data.spoken.filter((s) => s.category === cat);

  return (
    <article className="article-wide">
      <div className="breadcrumb">bahasa-lisan</div>
      <header className="doc-header">
        <h1 className="doc-title">Bahasa Lisan & Kontraksi</h1>
        <p className="doc-subtitle">
          Bentuk singkat yang umum muncul di percakapan, manga, dan siaran santai beserta padanan formalnya.
        </p>
      </header>

      <div className="pill-bar">
        {([
          ['all', 'Semua'],
          ['contraction', 'Kontraksi'],
          ['ending-particle', 'Partikel Akhir'],
          ['omission', 'Elisi Partikel'],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={`chip-btn${cat === key ? ' is-active' : ''}`}
            onClick={() => setCat(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="table-wrap table-wrap-stack">
        <table className="docs-table docs-table-stack">
          <thead>
            <tr>
              <th>Lisan</th>
              <th>Formal</th>
              <th>Makna & Contoh</th>
              <th>Register</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr key={item.id}>
                <td data-label="Lisan">
                  <div className="jp" style={{ fontWeight: 700, fontSize: 15, color: 'var(--text)' }}>
                    {item.spoken}
                  </div>
                  <div style={{ marginTop: 4 }}>
                    <span className={`level-pill is-${item.level.toLowerCase()}`}>{item.level}</span>
                  </div>
                </td>
                <td data-label="Formal" className="jp" style={{ color: 'var(--text-secondary)' }}>{item.formal}</td>
                <td data-label="Makna & Contoh">
                  <div style={{ marginBottom: 5 }}>{item.nuance}</div>
                  <div className="jp" style={{ fontSize: 15.5, color: 'var(--text)' }}>
                    <RubyText text={item.exampleJp} mode={furiganaMode} />
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>
                    <RecallText key={`${item.id}-${recallMode}`} text={item.exampleId} recallMode={recallMode} />
                  </div>
                </td>
                <td data-label="Register" style={{ fontSize: 13 }}>{item.registerNote}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

/* ==================== KANJI GRAPH VIEW ==================== */
export function KanjiGraphView({
  data,
  initialChar,
  recallMode,
}: {
  data: MergedDocsData;
  initialChar?: string;
  recallMode: boolean;
}) {
  const [level, setLevel] = useState<'ALL' | JLPTLevel>('ALL');
  const [comp, setComp] = useState('ALL');
  const [selectedChar, setSelectedChar] = useState(initialChar ?? data.kanji[0]?.char ?? '言');

  const visible = data.kanji.filter((k) => {
    const okLvl = level === 'ALL' || k.level === level;
    const okComp = comp === 'ALL' || k.components.includes(comp);
    return okLvl && okComp;
  });

  const active =
    data.kanji.find((k) => k.char === selectedChar) ?? visible[0] ?? data.kanji[0];

  const siblings = active
    ? data.kanji.filter(
        (k) =>
          k.char !== active.char &&
          k.components.some((c) => active.components.includes(c))
      )
    : [];

  const hasKlcRef = Boolean(active?.klcSlot && active.klcSlot !== 'awaiting-klc');

  return (
    <article className="article-wide">
      <div className="breadcrumb">kanji</div>
      <header className="doc-header">
        <h1 className="doc-title">Kanji per Komponen</h1>
        <p className="doc-subtitle">
          Dikelompokkan berdasarkan radikal dan komponen pembentuknya. Pilih huruf untuk melihat bacaan, struktur, dan kata majemuk umum.
        </p>
      </header>

      <div className="pill-bar">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {(['ALL', 'N5', 'N4', 'N3'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              className={`chip-btn${level === lvl ? ' is-active' : ''}`}
              onClick={() => setLevel(lvl)}
            >
              {lvl}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {KANJI_COMPONENTS.map((c) => (
            <button
              key={c.key}
              type="button"
              className={`chip-btn jp${comp === c.key ? ' is-active' : ''}`}
              onClick={() => setComp(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="kanji-layout">
        <div className="kanji-grid">
          {visible.map((k) => (
            <button
              key={k.char}
              type="button"
              className={`kanji-tile${active?.char === k.char ? ' is-selected' : ''}`}
              onClick={() => setSelectedChar(k.char)}
            >
              <span className="kanji-tile-char">{k.char}</span>
              {!recallMode && (
                <span className="kanji-tile-meaning">{k.meaningId.split(',')[0]}</span>
              )}
            </button>
          ))}
        </div>

        {active && (
          <div className="kanji-detail-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div className="kanji-big">{active.char}</div>
              <div className="nav-level" style={{ textAlign: 'right', lineHeight: 1.8 }}>
                <div>
                  <span className={`level-pill is-${active.level.toLowerCase()}`}>{active.level}</span>
                </div>
                <div>{active.strokes} coretan</div>
                {hasKlcRef && <div style={{ color: 'var(--ok-text)' }}>{active.klcSlot}</div>}
              </div>
            </div>

            <div style={{ fontSize: 15.5, fontWeight: 700, marginTop: 10 }}>
              <RecallText key={`${active.char}-m-${recallMode}`} text={active.meaningId} recallMode={recallMode} />
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: '6px 0 12px', lineHeight: 1.55 }}>
              {active.structureNote}
            </p>

            <div className="meta-row">
              <span className="meta-key">On</span>
              <span className="meta-val jp">{active.onyomi.join(' · ') || '—'}</span>
            </div>
            <div className="meta-row">
              <span className="meta-key">Kun</span>
              <span className="meta-val jp">{active.kunyomi.join(' · ') || '—'}</span>
            </div>
            <div className="meta-row">
              <span className="meta-key">Komponen</span>
              <span className="meta-val jp">{active.components.join(' · ')}</span>
            </div>

            <div className="compare-subhead" style={{ marginTop: 14 }}>Kata majemuk</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 6 }}>
              {active.compounds.map((c) => (
                <div
                  key={c.word}
                  style={{
                    borderTop: '1px solid var(--border)',
                    paddingTop: 5,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: 8,
                  }}
                >
                  <div>
                    <span className="jp" style={{ fontWeight: 600, fontSize: 14 }}>{c.word}</span>
                    <span className="jp" style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 6 }}>{c.reading}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', textAlign: 'right' }}>
                    <RecallText key={`${active.char}-${c.word}-${recallMode}`} text={c.meaning} recallMode={recallMode} />
                  </div>
                </div>
              ))}
            </div>

            {siblings.length > 0 && (
              <>
                <div className="compare-subhead" style={{ marginTop: 14 }}>Komponen sama</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 6 }}>
                  {siblings.slice(0, 8).map((s) => (
                    <button
                      key={s.char}
                      type="button"
                      className="chip-btn jp"
                      style={{ padding: '2px 7px', fontSize: 15 }}
                      onClick={() => setSelectedChar(s.char)}
                      title={s.meaningId}
                    >
                      {s.char}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

/* ==================== VOCAB CLUSTERS VIEW ==================== */
export function VocabView({
  data,
  furiganaMode,
  recallMode,
  initialClusterId,
}: {
  data: MergedDocsData;
  furiganaMode: FuriganaMode;
  recallMode: boolean;
  initialClusterId?: string;
}) {
  const [selectedId, setSelectedId] = useState(
    initialClusterId ?? data.vocabClusters[0]?.id
  );
  const cluster =
    data.vocabClusters.find((c) => c.id === selectedId) ?? data.vocabClusters[0];

  return (
    <article className="article-wide">
      <div className="breadcrumb">kosakata</div>
      <header className="doc-header">
        <h1 className="doc-title">Kosakata per Kelompok Makna</h1>
        <p className="doc-subtitle">
          Daftar kata frekuensi tinggi yang disusun berdasarkan fungsi kalimat dengan contoh pemakaian langsung.
        </p>
      </header>

      <div className="pill-bar">
        {data.vocabClusters.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`chip-btn${cluster?.id === c.id ? ' is-active' : ''}`}
            onClick={() => setSelectedId(c.id)}
          >
            {c.title}
          </button>
        ))}
      </div>

      {cluster && (
        <section className="section-block">
          <p className="prose-p">{cluster.description}</p>
          <div className="table-wrap table-wrap-stack">
            <table className="docs-table docs-table-stack">
              <thead>
                <tr>
                  <th>Kata</th>
                  <th>Arti</th>
                  <th>Contoh</th>
                </tr>
              </thead>
              <tbody>
                {cluster.items.map((item) => (
                  <tr key={item.id}>
                    <td data-label="Kata">
                      <div className="jp" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>
                        <RubyText text={item.wordJp} mode={furiganaMode} />
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                        <span className={`level-pill is-${item.level.toLowerCase()}`}>{item.level}</span>
                        <span className="nav-level">{item.pos}</span>
                      </div>
                    </td>
                    <td data-label="Arti">
                      <div style={{ color: 'var(--text)', fontWeight: 500 }}>
                        <RecallText key={`${item.id}-m-${recallMode}`} text={item.meaningId} recallMode={recallMode} />
                      </div>
                      <div className="jp" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        {stripRuby(item.reading)}
                      </div>
                    </td>
                    <td data-label="Contoh">
                      <div className="jp" style={{ fontSize: 15.5, color: 'var(--text)', lineHeight: 1.95 }}>
                        <RubyText text={item.exampleJp} mode={furiganaMode} />
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>
                        <RecallText key={`${item.id}-e-${recallMode}`} text={item.exampleId} recallMode={recallMode} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </article>
  );
}

/* ==================== RIGHT RAIL ==================== */
export function RightRail({
  tocItems,
  level,
  pareto,
  bindings,
  onOpenSources,
}: {
  tocItems: Array<{ id: string; label: string }>;
  level?: string;
  pareto?: string;
  bindings?: SourceBinding[];
  onOpenSources: () => void;
}) {
  const externalBindings = bindings?.filter((b) => b.slotId !== 'original-docs') ?? [];

  return (
    <aside className="right-rail">
      {tocItems.length > 0 && (
        <>
          <div className="toc-title">Di halaman ini</div>
          <nav className="toc-list">
            {tocItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="toc-link">
                {item.label}
              </a>
            ))}
          </nav>
        </>
      )}

      {(level || externalBindings.length > 0) && (
        <div className="meta-list">
          {level && (
            <div className="meta-row">
              <span className="meta-key">Level</span>
              <span className="meta-val">{level}{pareto === 'core' ? ' · inti' : ''}</span>
            </div>
          )}

          {externalBindings.length > 0 && (
            <div style={{ marginTop: 10 }}>
              <div className="toc-title" style={{ marginBottom: 4 }}>Referensi luar</div>
              {externalBindings.map((b, i) => (
                <div
                  key={`${b.slotId}-${i}`}
                  className={`slot-line${b.status === 'active' ? ' is-patched' : ''}`}
                >
                  <span>{b.slotId}</span>
                  <span>{b.ref ?? (b.status === 'active' ? 'aktif' : 'kosong')}</span>
                </div>
              ))}
              <button
                type="button"
                className="text-action"
                style={{ marginTop: 6 }}
                onClick={onOpenSources}
              >
                kelola overlay →
              </button>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
