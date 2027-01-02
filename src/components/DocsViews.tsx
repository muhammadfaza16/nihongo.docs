import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  Compass,
  GitCompare,
  Languages,
  MessageCircle,
  SlidersHorizontal,
  Table2,
  Volume2,
  X,
} from 'lucide-react';
import { memo, useDeferredValue, useMemo, useState } from 'react';
import { KANJI_COMPONENTS, type MergedDocsData } from '../content';
import { stripRuby, toReadingText } from '../content/rubyParser';
import type {
  ActiveRoute,
  FuriganaMode,
  GrammarEntry,
  GuideEntry,
  JLPTLevel,
  PitfallEntry,
  SourceBinding,
  VocabDomain,
} from '../content/schema';
import { LEARNING_STAGES, MICRO_TUNNELS, type LearningStageId } from '../core/tunnels';
import { kanaToRomaji, romajiToHiragana } from '../lib/romajiToKana';
import { isSpeechSupported, speakJapanese } from '../lib/speech';
import { routeToMasteryKey } from '../state/userStore';
import { ConjugationLab } from './ConjugationLab';
import { ExampleCard } from './ExampleCard';
import type { PeekTarget } from './PeekDrawer';
import { RubyText } from './RubyText';
import {
  ContrastCheckSection,
  DocPager,
  MasteryToggle,
  PersonalNote,
  RecallText,
  type PagerLink,
} from './StudyTools';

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
  mastered: string[];
  onToggleMastered: (key: string) => void;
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
  mastered,
  recentPages = [],
}: SharedViewProps) {
  const latest = recentPages[0];
  const others = recentPages.slice(1, 3);
  const masteredSet = useMemo(() => new Set(mastered), [mastered]);

  const stageStats = useMemo(() => {
    return LEARNING_STAGES.map((st) => {
      const units = MICRO_TUNNELS.filter((t) => t.stage === st.id);
      const uniqueKeys = new Set<string>();
      for (const u of units) {
        for (const step of u.steps) {
          const k = routeToMasteryKey(step.route);
          if (k) uniqueKeys.add(k);
        }
      }
      const total = uniqueKeys.size;
      let done = 0;
      uniqueKeys.forEach((k) => {
        if (masteredSet.has(k)) done++;
      });
      return { stage: st, units, done, total };
    });
  }, [masteredSet]);

  const [selectedStage, setSelectedStage] = useState<LearningStageId>(() => {
    for (const st of LEARNING_STAGES) {
      const units = MICRO_TUNNELS.filter((t) => t.stage === st.id);
      const hasRemaining = units.some((u) =>
        u.steps.some((s) => {
          const k = routeToMasteryKey(s.route);
          return k ? !mastered.includes(k) : false;
        })
      );
      if (hasRemaining) return st.id;
    }
    return 'stage-1-n5';
  });

  const activeStageStat =
    stageStats.find((s) => s.stage.id === selectedStage) ?? stageStats[0];
  const totalVocabWords = useMemo(
    () => data.vocabClusters.reduce((acc, c) => acc + c.items.length, 0),
    [data.vocabClusters]
  );

  return (
    <div className="article-wide">
      {/* Duolingo-style Hero Banner */}
      <section className="duo-hero">
        <div className="duo-hero-body">
          <div className="duo-hero-pills">
            <span className="level-pill is-n5">N5</span>
            <span className="level-pill is-n4">JFT/N4</span>
            <span className="level-pill is-n3">N3</span>
            <span className="duo-hero-stat">
              {data.grammar.length} Grammar · {totalVocabWords} Kosakata · {data.readings.length} Bacaan & Kerja
            </span>
          </div>
          <h1 className="doc-title duo-hero-title">Jalur Mandiri Lulus Tes & Kerja Jepang</h1>
          <p className="duo-hero-desc">
            Peta belajar terstruktur dari nol sampai <strong>JFT-Basic A2 / JLPT N4–N3</strong> & kesiapan <strong>Mensetsu</strong> tanpa LPK, cukup fokus satu tahap aktif tanpa kewalahan.
          </p>
          <div className="duo-hero-actions">
            {latest ? (
              <button
                type="button"
                className="primary-btn duo-hero-cta"
                onClick={() => onNavigate(latest.route)}
              >
                <span>Lanjutkan:</span>
                <span className="jp">{latest.label}</span>
                <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="button"
                className="primary-btn duo-hero-cta"
                onClick={() =>
                  onStartTunnel?.(activeStageStat.units[0]?.id ?? MICRO_TUNNELS[0].id)
                }
              >
                <span>Mulai Tahap 1</span>
                <ArrowRight size={15} />
              </button>
            )}
            <button
              type="button"
              className="secondary-btn duo-hero-cta"
              onClick={() => onNavigate({ section: 'guides', id: 'conjugation-engine' })}
            >
              <SlidersHorizontal size={14} />
              <span>Workbench Konjugasi</span>
            </button>
          </div>
          {others.length > 0 && (
            <div className="duo-hero-recent">
              <span className="nav-level">Baru dibuka:</span>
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
            </div>
          )}
        </div>
      </section>

      {/* Main Asymmetric Workspace: Left 4-Stage Unit Path (65%) + Right Sticky Quick Tools (35%) */}
      <div className="overview-grid">
        <section className="section-block" style={{ marginBottom: 0 }}>
          <div className="section-head-inline">
            <h2 className="section-heading" style={{ margin: 0 }}>Peta Belajar 4 Tahap</h2>
            <span className="nav-level">4–6 langkah per unit · bebas jeda</span>
          </div>

          <div className="stage-tabs" role="tablist" aria-label="Tahap kurikulum">
            {stageStats.map(({ stage, done, total }) => {
              const badgeCls =
                stage.badge === 'N5'
                  ? 'is-n5'
                  : stage.badge === 'N3'
                    ? 'is-n3'
                    : 'is-n4';
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedStage === stage.id}
                  className={`stage-tab${selectedStage === stage.id ? ' is-active' : ''}`}
                  onClick={() => setSelectedStage(stage.id)}
                >
                  <div className="stage-tab-top">
                    <span className={`level-pill ${badgeCls}`}>{stage.badge}</span>
                    <span className="stage-tab-progress">
                      {done}/{total}
                    </span>
                  </div>
                  <span className="stage-tab-title">{stage.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="stage-banner">
            <div className="stage-banner-title">{activeStageStat.stage.title}</div>
            <div className="stage-banner-target">{activeStageStat.stage.target}</div>
          </div>

          <div className="tunnel-list duo-unit-path">
            {activeStageStat.units.map((t) => {
              const globalIdx = MICRO_TUNNELS.findIndex((x) => x.id === t.id);
              const lvlKey = t.level.slice(0, 2).toLowerCase();
              const cleanTitle = t.title.replace(/^\d+\s*·\s*/, '');
              const doneSteps = t.steps.filter((s) => {
                const k = routeToMasteryKey(s.route);
                return k ? masteredSet.has(k) : false;
              }).length;
              const allDone = t.steps.length > 0 && doneSteps === t.steps.length;

              return (
                <button
                  key={t.id}
                  type="button"
                  className={`tunnel-row duo-unit-card is-${lvlKey}`}
                  onClick={() => onStartTunnel?.(t.id)}
                >
                  <span className={`duo-unit-num is-${lvlKey}`}>
                    {String(globalIdx + 1).padStart(2, '0')}
                  </span>
                  <div className="tunnel-row-main">
                    <span className="tunnel-row-title">{cleanTitle}</span>
                    <span className="tunnel-row-goal">{t.goal}</span>
                  </div>
                  <span className="tunnel-row-meta">
                    {allDone ? (
                      <span className="unit-done-pill">✓ Selesai</span>
                    ) : (
                      <>
                        <span className={`level-pill is-${lvlKey}`}>{t.level}</span>
                        <span className="nav-level">
                          {doneSteps > 0 ? `${doneSteps}/${t.steps.length}` : `${t.steps.length} step`}
                        </span>
                      </>
                    )}
                    <ArrowRight size={14} className="duo-unit-arrow" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <aside className="overview-tools">
          <div className="overview-tools-card">
            <div className="overview-tools-head">
              <Compass size={15} />
              <span>Akses Cepat</span>
            </div>

            <div className="quick-tool-list">
              <button type="button" className="quick-tool-btn" onClick={() => onNavigate({ section: 'kana' })}>
                <span className="quick-tool-icon is-n5"><Languages size={15} /></span>
                <span className="quick-tool-text">
                  <strong>Hiragana & Katakana</strong>
                  <small>46 huruf · dakuten · bunyi</small>
                </span>
              </button>

              <button type="button" className="quick-tool-btn" onClick={() => onNavigate({ section: 'guides', id: 'core-tables' })}>
                <span className="quick-tool-icon is-n5"><Table2 size={15} /></span>
                <span className="quick-tool-text">
                  <strong>Tabel Inti & Angka 万</strong>
                  <small>こそあど · counter · 内/外</small>
                </span>
              </button>

              <button type="button" className="quick-tool-btn" onClick={() => onNavigate({ section: 'guides', id: 'conjugation-engine' })}>
                <span className="quick-tool-icon is-n4"><SlidersHorizontal size={15} /></span>
                <span className="quick-tool-text">
                  <strong>Konjugasi & Bedah Bentuk</strong>
                  <small>Conjugator + De-conjugator</small>
                </span>
              </button>

              <button type="button" className="quick-tool-btn" onClick={() => onNavigate({ section: 'pitfalls', id: 'wa-vs-ga' })}>
                <span className="quick-tool-icon is-n4"><GitCompare size={15} /></span>
                <span className="quick-tool-text">
                  <strong>Perbandingan Pola ({data.pitfalls.length})</strong>
                  <small>は/が · に/で · Cek Insting</small>
                </span>
              </button>

              <button type="button" className="quick-tool-btn" onClick={() => onNavigate({ section: 'reading' })}>
                <span className="quick-tool-icon is-n3"><BookOpen size={15} /></span>
                <span className="quick-tool-text">
                  <strong>Bacaan & Dokumen ({data.readings.length})</strong>
                  <small>Dokumen kerja · Kaiwa · Dokkai</small>
                </span>
              </button>

              <button type="button" className="quick-tool-btn" onClick={() => onNavigate({ section: 'spoken' })}>
                <span className="quick-tool-icon is-gold"><MessageCircle size={15} /></span>
                <span className="quick-tool-text">
                  <strong>Bahasa Lisan ({data.spoken.length})</strong>
                  <small>〜ちゃう · 〜てる · 〜なきゃ</small>
                </span>
              </button>
            </div>

            <div className="overview-tools-foot">
              <button type="button" className="chip-btn" onClick={() => onNavigate({ section: 'kanji' })}>
                Kanji ({data.kanji.length})
              </button>
              <button type="button" className="chip-btn" onClick={() => onNavigate({ section: 'vocab' })}>
                Kosakata ({totalVocabWords})
              </button>
              <button type="button" className="chip-btn" onClick={() => onNavigate({ section: 'grammar', id: 'wa-particle' })}>
                Grammar ({data.grammar.length})
              </button>
            </div>
          </div>
        </aside>
      </div>

      <section className="section-block" style={{ marginTop: 34 }}>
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
  showRomaji,
  isMastered,
  onToggleMastered,
  note,
  onSaveNote,
  prev,
  next,
  onNavigate,
}: {
  entry: GuideEntry;
  furiganaMode: FuriganaMode;
  showRomaji: boolean;
  isMastered: boolean;
  onToggleMastered: () => void;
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
              <strong>{n.ref ? `${n.ref}, ` : ''}{n.packName}:</strong> {n.note}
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
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span className="status-tag">{line.label}</span>
                        <span className="jp" style={{ fontSize: 15.5 }}>
                          <RubyText text={line.jp} mode={furiganaMode} />
                        </span>
                        {isSpeechSupported() && /[\u3040-\u30ff\u4e00-\u9faf]/.test(line.jp) && (
                          <button
                            type="button"
                            className="text-action"
                            onClick={() => speakJapanese(line.jp)}
                            title="Dengarkan pelafalan (ja-JP)"
                          >
                            <Volume2 size={12} /> dengar
                          </button>
                        )}
                      </div>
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
                          {row.map((cell, cIdx) => {
                            const hasJpSentence =
                              isSpeechSupported() &&
                              /[\u3040-\u30ff\u4e00-\u9faf]{3,}/.test(stripRuby(cell)) &&
                              /[。？?！!]|ます|です|ください/.test(stripRuby(cell));
                            return (
                              <td key={cIdx}>
                                <RubyText text={cell} mode={furiganaMode} />
                                {hasJpSentence && (
                                  <button
                                    type="button"
                                    className="text-action"
                                    style={{ marginLeft: 6 }}
                                    onClick={() => speakJapanese(cell)}
                                    title="Dengarkan kalimat ini (ja-JP)"
                                  >
                                    <Volume2 size={11} /> dengar
                                  </button>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            if (block.type === 'conjugation-lab') {
              return <ConjugationLab key={idx} showRomaji={showRomaji} />;
            }
            return null;
          })}
        </section>
      ))}

      <MasteryToggle mastered={isMastered} onToggle={onToggleMastered} />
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
  isMastered,
  onToggleMastered,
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
  isMastered: boolean;
  onToggleMastered: () => void;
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
          {entry.coreLogic.map((line, i) => (
            <li key={i}>
              <RubyText text={line} mode={furiganaMode} />
            </li>
          ))}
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
                  <span className="trap-wrong">
                    ✗ <RubyText text={t.wrong} mode={furiganaMode} />
                    {showRomaji && (
                      <span className="trap-romaji">{kanaToRomaji(toReadingText(t.wrong))}</span>
                    )}
                  </span>
                  <span className="trap-right">
                    ✓ <RubyText text={t.right} mode={furiganaMode} />
                    {showRomaji && (
                      <span className="trap-romaji">{kanaToRomaji(toReadingText(t.right))}</span>
                    )}
                  </span>
                </div>
                <div className="trap-why">
                  <RubyText text={t.why} mode={furiganaMode} />
                </div>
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

      {entry.quickChecks && entry.quickChecks.length > 0 && (
        <ContrastCheckSection
          key={`gqc-${entry.id}`}
          checks={entry.quickChecks}
          furiganaMode={furiganaMode}
          showRomaji={showRomaji}
          title="Latihan Insting & Audio (Uji Pemahaman)"
          collapsible
          defaultOpen={false}
        />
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

      <MasteryToggle mastered={isMastered} onToggle={onToggleMastered} />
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
  isMastered,
  onToggleMastered,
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
  isMastered: boolean;
  onToggleMastered: () => void;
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
        {entry.summary && (
          <p className="prose-p" style={{ marginTop: 10, marginBottom: 0 }}>
            {entry.summary}
          </p>
        )}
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

      {entry.quickChecks && entry.quickChecks.length > 0 && (
        <ContrastCheckSection
          key={`qc-${entry.id}`}
          checks={entry.quickChecks}
          furiganaMode={furiganaMode}
          showRomaji={showRomaji}
        />
      )}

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

      <MasteryToggle mastered={isMastered} onToggle={onToggleMastered} />
      <PersonalNote key={`pitfall:${entry.id}`} note={note} onSave={onSaveNote} />
      <DocPager prev={prev} next={next} onNavigate={onNavigate} />
    </article>
  );
}

/* ==================== SPOKEN VIEW ==================== */
export function SpokenView({
  data,
  furiganaMode,
  showRomaji,
  recallMode,
  mastered,
  onToggleMastered,
}: SharedViewProps) {
  const [cat, setCat] = useState<'all' | 'contraction' | 'ending-particle' | 'omission' | 'strategy' | 'dialect'>('all');
  const rows = cat === 'all' ? data.spoken : data.spoken.filter((s) => s.category === cat);

  return (
    <article className="article-wide">
      <div className="breadcrumb">bahasa-lisan</div>
      <header className="doc-header">
        <h1 className="doc-title">Bahasa Lisan, Kontraksi, Aizuchi & Dialek Kerja ({data.spoken.length})</h1>
        <p className="doc-subtitle">
          Bentuk singkat percakapan harian, strategi sopan kantor (Aizuchi & penolakan halus), serta dialek kerja Kansai/Tokai beserta padanan formalnya.
        </p>
      </header>

      <div className="pill-bar">
        {([
          ['all', 'Semua'],
          ['contraction', 'Kontraksi'],
          ['ending-particle', 'Partikel Akhir'],
          ['omission', 'Elisi Partikel'],
          ['strategy', 'Strategi & Aizuchi'],
          ['dialect', 'Dialek Kerja'],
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
              <th>Makna & Perbandingan Kalimat</th>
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
                <td data-label="Formal" className="jp" style={{ color: 'var(--text-secondary)' }}>
                  <RubyText text={item.formal} mode={furiganaMode} />
                </td>
                <td data-label="Makna & Contoh">
                  <div style={{ marginBottom: 6 }}>{item.nuance}</div>
                  <div className="jp" style={{ fontSize: 15.5, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className="status-tag">Lisan</span>
                    <RubyText text={item.exampleJp} mode={furiganaMode} />
                    {isSpeechSupported() && (
                      <button
                        type="button"
                        className="text-action"
                        onClick={() => speakJapanese(item.exampleJp)}
                        title="Dengarkan versi lisan (ja-JP)"
                      >
                        <Volume2 size={12} /> dengar
                      </button>
                    )}
                  </div>
                  {item.exampleFormalJp && (
                    <div className="jp" style={{ fontSize: 13.5, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginTop: 3 }}>
                      <span className="status-tag">Baku</span>
                      <RubyText text={item.exampleFormalJp} mode={furiganaMode} />
                      {isSpeechSupported() && (
                        <button
                          type="button"
                          className="text-action"
                          onClick={() => speakJapanese(item.exampleFormalJp)}
                          title="Dengarkan versi baku/formal (ja-JP)"
                        >
                          <Volume2 size={11} /> dengar
                        </button>
                      )}
                    </div>
                  )}
                  {showRomaji && (
                    <div className="example-romaji" style={{ marginTop: 2 }}>
                      {kanaToRomaji(toReadingText(item.exampleJp))}
                    </div>
                  )}
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 3 }}>
                    <RecallText key={`${item.id}-${recallMode}`} text={item.exampleId} recallMode={recallMode} />
                  </div>
                </td>
                <td data-label="Register" style={{ fontSize: 13 }}>{item.registerNote}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <MasteryToggle
        mastered={mastered.includes('spoken')}
        onToggle={() => onToggleMastered('spoken')}
      />
    </article>
  );
}

/* ==================== KANJI GRAPH VIEW ==================== */
export function KanjiGraphView({
  data,
  initialChar,
  showRomaji,
  recallMode,
  mastered,
  onToggleMastered,
}: {
  data: MergedDocsData;
  initialChar?: string;
  showRomaji: boolean;
  recallMode: boolean;
  mastered: string[];
  onToggleMastered: (key: string) => void;
}) {
  const [level, setLevel] = useState<'ALL' | JLPTLevel>('ALL');
  const [comp, setComp] = useState('ALL');
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);
  const [visibleLimit, setVisibleLimit] = useState(72);
  const [selectedChar, setSelectedChar] = useState(initialChar ?? data.kanji[0]?.char ?? '日');
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const counts = useMemo(() => {
    let n5 = 0;
    let n4 = 0;
    let n3 = 0;
    for (const k of data.kanji) {
      if (k.level === 'N5') n5++;
      else if (k.level === 'N4') n4++;
      else n3++;
    }
    return { ALL: data.kanji.length, N5: n5, N4: n4, N3: n3 };
  }, [data.kanji]);

  const indexedKanji = useMemo(
    () =>
      data.kanji.map((k) => ({
        k,
        compSet: new Set(k.components),
        hay: [
          k.char,
          k.meaningId,
          ...k.onyomi,
          ...k.kunyomi,
          ...k.components,
          ...k.compounds.map((c) => `${c.word} ${c.reading} ${c.meaning}`),
        ]
          .join(' ')
          .toLowerCase(),
      })),
    [data.kanji]
  );

  const visible = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    const kanaQ = q ? romajiToHiragana(q) : '';
    const kataQ = kanaQ
      ? kanaQ.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60))
      : '';
    const kataLower = kataQ.toLowerCase();
    const out: typeof data.kanji = [];
    for (const entry of indexedKanji) {
      const { k, compSet, hay } = entry;
      if (level !== 'ALL' && k.level !== level) continue;
      if (comp !== 'ALL' && !compSet.has(comp)) continue;
      if (q) {
        const ok =
          hay.includes(q) ||
          (kanaQ.length >= 1 && hay.includes(kanaQ)) ||
          (kataLower.length >= 1 && hay.includes(kataLower));
        if (!ok) continue;
      }
      out.push(k);
    }
    return out;
  }, [indexedKanji, level, comp, deferredSearch]);

  const activeIdx = visible.findIndex((k) => k.char === selectedChar);
  const active =
    (activeIdx >= 0 ? visible[activeIdx] : undefined) ??
    data.kanji.find((k) => k.char === selectedChar) ??
    visible[0] ??
    data.kanji[0];

  const siblings = useMemo(
    () =>
      active
        ? data.kanji.filter(
            (k) =>
              k.char !== active.char &&
              k.components.some((c) => active.components.includes(c))
          )
        : [],
    [active, data.kanji]
  );

  const hasKlcRef = Boolean(active?.klcSlot && active.klcSlot !== 'awaiting-klc');
  const shownList = visible.slice(0, visibleLimit);

  const stepActive = (delta: number) => {
    if (visible.length === 0) return;
    const base = activeIdx >= 0 ? activeIdx : 0;
    const next = (base + delta + visible.length) % visible.length;
    setSelectedChar(visible[next].char);
  };

  const renderDetailContent = (isMobileSheet: boolean) => {
    if (!active) return null;
    return (
      <>
        <div className="kanji-detail-nav">
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className="text-action"
              onClick={() => stepActive(-1)}
              aria-label="Kanji sebelumnya"
            >
              <ArrowLeft size={13} />
            </button>
            <button
              type="button"
              className="text-action"
              onClick={() => stepActive(1)}
              aria-label="Kanji berikutnya"
            >
              <ArrowRight size={13} />
            </button>
          </div>
          <span className="nav-level">
            {activeIdx >= 0 ? `${activeIdx + 1} / ${visible.length}` : active.level}
          </span>
          {isMobileSheet && (
            <button
              type="button"
              className="text-action"
              onClick={() => setMobileSheetOpen(false)}
              aria-label="Tutup detail kanji"
            >
              <X size={13} /> tutup
            </button>
          )}
        </div>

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

        <div style={{ fontSize: 15.5, fontWeight: 800, marginTop: 10 }}>
          <RecallText key={`${active.char}-m-${recallMode}`} text={active.meaningId} recallMode={recallMode} />
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: '6px 0 12px', lineHeight: 1.55 }}>
          {active.structureNote}
        </p>

        <div className="meta-row">
          <span className="meta-key">On (音)</span>
          <div className="kanji-reading-list">
            {active.onyomi.length > 0 ? (
              active.onyomi.map((r) => (
                <button
                  key={`on-${r}`}
                  type="button"
                  className="kanji-reading-pill jp"
                  onClick={() => speakJapanese(r.replace(/[.-]/g, ''), 0.9)}
                  title={`Klik untuk dengar bacaan On "${r}"`}
                >
                  <Volume2 size={11} />
                  <span>{r}</span>
                  {showRomaji && <span className="kanji-reading-rom">{kanaToRomaji(r)}</span>}
                </button>
              ))
            ) : (
              <span className="meta-val">-</span>
            )}
          </div>
        </div>
        <div className="meta-row">
          <span className="meta-key">Kun (訓)</span>
          <div className="kanji-reading-list">
            {active.kunyomi.length > 0 ? (
              active.kunyomi.map((r) => (
                <button
                  key={`kun-${r}`}
                  type="button"
                  className="kanji-reading-pill jp"
                  onClick={() => speakJapanese(r.replace(/[.-]/g, ''), 0.9)}
                  title={`Klik untuk dengar bacaan Kun "${r}"`}
                >
                  <Volume2 size={11} />
                  <span>{r}</span>
                  {showRomaji && <span className="kanji-reading-rom">{kanaToRomaji(r)}</span>}
                </button>
              ))
            ) : (
              <span className="meta-val">-</span>
            )}
          </div>
        </div>
        <div className="meta-row">
          <span className="meta-key">Komponen</span>
          <span style={{ display: 'flex', flexWrap: 'wrap', gap: 5, justifyContent: 'flex-end' }}>
            {active.components.map((c) => (
              <button
                key={c}
                type="button"
                className="kanji-comp-btn jp"
                onClick={() => {
                  setComp(c);
                  setVisibleLimit(72);
                  setMobileSheetOpen(false);
                }}
                title={`Filter semua kanji dengan komponen ${c}`}
              >
                {c}
              </button>
            ))}
          </span>
        </div>

        {active.compounds.length > 0 && (
          <>
            <div className="compare-subhead" style={{ marginTop: 14 }}>Kata majemuk</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 6 }}>
              {active.compounds.map((c) => (
                <div
                  key={c.word}
                  style={{
                    borderTop: '1.5px solid var(--border-subtle)',
                    paddingTop: 6,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {isSpeechSupported() && (
                      <button
                        type="button"
                        className="text-action"
                        style={{ padding: '2px 6px' }}
                        onClick={() => speakJapanese(c.reading || c.word)}
                        aria-label={`Dengar ${c.word}`}
                        title={`Dengar ${c.word}`}
                      >
                        <Volume2 size={12} />
                      </button>
                    )}
                    <span className="jp" style={{ fontWeight: 700, fontSize: 14 }}>{c.word}</span>
                    <span className="jp" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                      {c.reading}
                      {showRomaji && ` · ${kanaToRomaji(c.reading)}`}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', textAlign: 'right' }}>
                    <RecallText key={`${active.char}-${c.word}-${recallMode}`} text={c.meaning} recallMode={recallMode} />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {siblings.length > 0 && (
          <>
            <div className="compare-subhead" style={{ marginTop: 14 }}>
              Komponen sama ({siblings.length})
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 6 }}>
              {siblings.slice(0, 12).map((s) => (
                <button
                  key={s.char}
                  type="button"
                  className="chip-btn jp"
                  style={{ padding: '3px 8px', fontSize: 15 }}
                  onClick={() => setSelectedChar(s.char)}
                  title={s.meaningId}
                >
                  {s.char}
                </button>
              ))}
            </div>
          </>
        )}
      </>
    );
  };

  return (
    <article className="article-wide">
      <div className="breadcrumb">kanji / jlpt n5–n3</div>
      <header className="doc-header">
        <h1 className="doc-title">Kanji JLPT N5–N3 ({data.kanji.length} Huruf)</h1>
        <p className="doc-subtitle">
          Database kanji N5 ({counts.N5}), N4 ({counts.N4}), dan N3 ({counts.N3}) berbasis <strong>KANJIDIC2 & CJKVI IDS</strong>, diurutkan per level & frekuensi pemakaian. Cari lewat kanji, bacaan (kana/romaji), atau filter komponen radikal.
        </p>
      </header>

      <div className="kanji-controls">
        <input
          type="text"
          className="kanji-search-input"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setVisibleLimit(72);
          }}
          placeholder="Cari kanji, bacaan (mis. nichi, kaku, 日), atau arti..."
          aria-label="Cari kanji"
        />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {(['ALL', 'N5', 'N4', 'N3'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              className={`chip-btn${level === lvl ? ' is-active' : ''}`}
              onClick={() => {
                setLevel(lvl);
                setVisibleLimit(72);
              }}
            >
              {lvl === 'ALL' ? `Semua (${counts.ALL})` : `${lvl} (${counts[lvl]})`}
            </button>
          ))}
        </div>
      </div>

      <div className="kanji-rad-strip" role="group" aria-label="Filter komponen radikal">
        {KANJI_COMPONENTS.map((c) => (
          <button
            key={c.key}
            type="button"
            className={`chip-btn jp${comp === c.key ? ' is-active' : ''}`}
            onClick={() => {
              setComp(c.key);
              setVisibleLimit(72);
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="kanji-layout">
        <div>
          {shownList.length === 0 ? (
            <div className="callout">
              Tidak ada kanji yang cocok untuk filter saat ini. Coba reset komponen ke <strong>Semua</strong>.
            </div>
          ) : (
            <div className="kanji-grid">
              {shownList.map((k) => (
                <button
                  key={k.char}
                  type="button"
                  className={`kanji-tile${active?.char === k.char ? ' is-selected' : ''}`}
                  onClick={() => {
                    setSelectedChar(k.char);
                    setMobileSheetOpen(true);
                  }}
                >
                  <span className="kanji-tile-char">{k.char}</span>
                  {!recallMode && (
                    <span className="kanji-tile-meaning">{k.meaningId.split(',')[0]}</span>
                  )}
                </button>
              ))}
            </div>
          )}

          {visible.length > shownList.length && (
            <div className="kanji-load-more">
              <span className="nav-level">
                Menampilkan {shownList.length} dari {visible.length} kanji
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setVisibleLimit((n) => n + 72)}
                >
                  Tampilkan +72 lagi
                </button>
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => setVisibleLimit(visible.length)}
                >
                  Semua ({visible.length})
                </button>
              </div>
            </div>
          )}
        </div>

        {active && (
          <div className="kanji-detail-card kanji-detail-desktop">
            {renderDetailContent(false)}
          </div>
        )}
      </div>

      {/* Mobile / Tablet Slide-Up Kanji Detail Sheet */}
      <div
        className={`kanji-mobile-sheet-backdrop${mobileSheetOpen && active ? ' is-open' : ''}`}
        onClick={() => setMobileSheetOpen(false)}
      >
        <div
          className="kanji-mobile-sheet"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Detail kanji"
        >
          {renderDetailContent(true)}
        </div>
      </div>

      <MasteryToggle
        mastered={mastered.includes('kanji')}
        onToggle={() => onToggleMastered('kanji')}
      />
    </article>
  );
}

/* ==================== VOCAB CLUSTERS VIEW ==================== */
const VOCAB_DOMAINS: Array<{ id: 'ALL' | VocabDomain; label: string }> = [
  { id: 'foundation', label: 'Fondasi Ujian (N5–N4)' },
  { id: 'workplace', label: 'Kerja & Hidup di Jepang' },
  { id: 'sectors', label: 'Sektor Teknis SSW' },
  { id: 'n3-lexicon', label: 'Wacana & Leksikon N3' },
  { id: 'ALL', label: 'Semua' },
];

export function VocabView({
  data,
  furiganaMode,
  showRomaji,
  recallMode,
  initialClusterId,
  mastered,
  onToggleMastered,
}: {
  data: MergedDocsData;
  furiganaMode: FuriganaMode;
  showRomaji: boolean;
  recallMode: boolean;
  initialClusterId?: string;
  mastered: string[];
  onToggleMastered: (key: string) => void;
}) {
  const initialCluster = data.vocabClusters.find((c) => c.id === initialClusterId);
  const [domain, setDomain] = useState<'ALL' | VocabDomain>(
    initialCluster?.domain ?? 'foundation'
  );
  const [selectedId, setSelectedId] = useState<string>(
    initialClusterId ?? 'ALL_IN_DOMAIN'
  );
  const [level, setLevel] = useState<'ALL' | JLPTLevel>('ALL');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [visibleLimit, setVisibleLimit] = useState(25);

  const indexedVocab = useMemo(() => {
    const map = new Map<string, Array<{ item: (typeof data.vocabClusters)[0]['items'][0]; hay: string }>>();
    for (const cl of data.vocabClusters) {
      map.set(
        cl.id,
        cl.items.map((item) => ({
          item,
          hay: [stripRuby(item.wordJp), item.reading, item.meaningId, item.pos, cl.title]
            .join(' ')
            .toLowerCase(),
        }))
      );
    }
    return map;
  }, [data.vocabClusters]);

  const clustersInDomain = useMemo(
    () =>
      data.vocabClusters.filter((c) => {
        const d = c.domain ?? 'foundation';
        return domain === 'ALL' || d === domain;
      }),
    [data.vocabClusters, domain]
  );

  const activeCluster =
    selectedId === 'ALL_IN_DOMAIN'
      ? null
      : clustersInDomain.find((c) => c.id === selectedId) ?? clustersInDomain[0] ?? null;

  const filteredItems = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    const kanaQ = q ? romajiToHiragana(q) : '';
    const sourceClusters = q || selectedId === 'ALL_IN_DOMAIN'
      ? clustersInDomain
      : activeCluster
        ? [activeCluster]
        : clustersInDomain;

    const list = [];
    for (const cl of sourceClusters) {
      const entries = indexedVocab.get(cl.id) ?? [];
      for (const { item, hay } of entries) {
        if (level !== 'ALL' && item.level !== level) continue;
        if (q && !hay.includes(q) && (!kanaQ || !hay.includes(kanaQ))) continue;
        list.push({ item, clusterTitle: cl.title });
      }
    }
    return list;
  }, [clustersInDomain, activeCluster, selectedId, level, deferredQuery, indexedVocab]);

  const totalVocabCount = useMemo(
    () => data.vocabClusters.reduce((acc, c) => acc + c.items.length, 0),
    [data.vocabClusters]
  );

  const domainVocabCount = useMemo(
    () => clustersInDomain.reduce((acc, c) => acc + c.items.length, 0),
    [clustersInDomain]
  );

  const shownItems = filteredItems.slice(0, visibleLimit);

  return (
    <article className="article-wide">
      <div className="breadcrumb">kosakata</div>
      <header className="doc-header">
        <h1 className="doc-title">Kosakata Pareto Ujian & Kerja ({totalVocabCount} Entri)</h1>
        <p className="doc-subtitle">
          Terkurasi penuh setara <strong>Minna no Nihongo 1–2, JFT-Basic A2, SSW, hingga JLPT N3</strong>, dipisahkan rapi ke dalam 4 domain terfokus lengkap dengan kolokasi partikel dan audio.
        </p>
      </header>

      <div className="domain-tabs" role="tablist" aria-label="Domain kosakata">
        {VOCAB_DOMAINS.map((tab) => {
          const count = data.vocabClusters
            .filter((c) => tab.id === 'ALL' || (c.domain ?? 'foundation') === tab.id)
            .reduce((acc, c) => acc + c.items.length, 0);
          if (tab.id !== 'ALL' && count === 0) return null;
          return (
            <button
              key={tab.id}
              type="button"
              className={`domain-tab-btn${domain === tab.id ? ' is-active' : ''}`}
              onClick={() => {
                setDomain(tab.id);
                setSelectedId('ALL_IN_DOMAIN');
                setVisibleLimit(25);
              }}
            >
              <span>{tab.label}</span>
              <span className="mono" style={{ fontSize: 11, opacity: 0.85 }}>({count})</span>
            </button>
          );
        })}
      </div>

      <div className="vocab-filter-bar">
        <input
          type="text"
          className="kanji-search-input"
          style={{ flex: '1 1 220px' }}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleLimit(25);
          }}
          placeholder="Cari kata Jepang, kana/romaji, atau arti Indonesia..."
          aria-label="Cari kosakata"
        />
        {clustersInDomain.length > 1 && (
          <select
            className="lab-select"
            style={{
              flex: '1 1 230px',
              maxWidth: 360,
              padding: '0 12px',
              fontSize: 13,
              color: 'var(--text)',
              cursor: 'pointer',
            }}
            aria-label="Filter topik kosakata"
            value={selectedId === 'ALL_IN_DOMAIN' ? 'ALL_IN_DOMAIN' : (activeCluster?.id ?? 'ALL_IN_DOMAIN')}
            onChange={(e) => {
              setSelectedId(e.target.value);
              setVisibleLimit(25);
            }}
          >
            <option value="ALL_IN_DOMAIN">
              Semua topik di tab ini ({clustersInDomain.length} topik · {domainVocabCount} entri)
            </option>
            {clustersInDomain.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title} ({c.items.length})
              </option>
            ))}
          </select>
        )}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {(['ALL', 'N5', 'N4', 'N3'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              className={`chip-btn${level === lvl ? ' is-active' : ''}`}
              onClick={() => {
                setLevel(lvl);
                setVisibleLimit(25);
              }}
            >
              {lvl === 'ALL' ? 'Semua Level' : lvl}
            </button>
          ))}
        </div>
      </div>

      <section className="section-block">
        {activeCluster && !query.trim() && selectedId !== 'ALL_IN_DOMAIN' && (
          <p className="prose-p">{activeCluster.description}</p>
        )}

        {shownItems.length === 0 ? (
          <div className="callout">
            Tidak ada kosakata yang cocok dengan pencarian atau filter level saat ini.
          </div>
        ) : (
          <div className="table-wrap table-wrap-stack">
            <table className="docs-table docs-table-stack">
              <thead>
                <tr>
                  <th>Kata</th>
                  <th>Arti & Bacaan</th>
                  <th>Contoh Kontekstual</th>
                </tr>
              </thead>
              <tbody>
                {shownItems.map(({ item, clusterTitle }) => (
                  <tr key={item.id}>
                    <td data-label="Kata">
                      <div className="jp" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>
                        <RubyText text={item.wordJp} mode={furiganaMode} />
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, flexWrap: 'wrap' }}>
                        <span className={`level-pill is-${item.level.toLowerCase()}`}>{item.level}</span>
                        <span className="nav-level">{item.pos}</span>
                      </div>
                    </td>
                    <td data-label="Arti">
                      <div style={{ color: 'var(--text)', fontWeight: 600 }}>
                        <RecallText key={`${item.id}-m-${recallMode}`} text={item.meaningId} recallMode={recallMode} />
                      </div>
                      <div className="jp" style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                        {stripRuby(item.reading)}
                        {showRomaji && (
                          <span className="mono" style={{ marginLeft: 6 }}>
                            · {kanaToRomaji(stripRuby(item.reading))}
                          </span>
                        )}
                      </div>
                      {item.note && (
                        <div style={{ fontSize: 11.5, color: 'var(--indigo)', marginTop: 3 }}>
                          {item.note}
                        </div>
                      )}
                      {(query.trim() || selectedId === 'ALL_IN_DOMAIN') && (
                        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                          {clusterTitle}
                        </div>
                      )}
                    </td>
                    <td data-label="Contoh">
                      <div className="jp" style={{ fontSize: 15.5, color: 'var(--text)', lineHeight: 1.95, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <RubyText text={item.exampleJp} mode={furiganaMode} />
                        {isSpeechSupported() && (
                          <button
                            type="button"
                            className="text-action"
                            onClick={() => speakJapanese(item.exampleJp)}
                            title="Dengarkan contoh (ja-JP)"
                          >
                            <Volume2 size={12} /> dengar
                          </button>
                        )}
                      </div>
                      {showRomaji && (
                        <div className="example-romaji" style={{ marginTop: 2 }}>
                          {kanaToRomaji(toReadingText(item.exampleJp))}
                        </div>
                      )}
                      <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>
                        <RecallText key={`${item.id}-e-${recallMode}`} text={item.exampleId} recallMode={recallMode} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filteredItems.length > shownItems.length && (
          <div className="kanji-load-more" style={{ marginTop: 14 }}>
            <span className="nav-level">
              Menampilkan {shownItems.length} dari {filteredItems.length} kosakata
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setVisibleLimit((n) => n + 25)}
              >
                Tampilkan +25 lagi
              </button>
              <button
                type="button"
                className="chip-btn"
                onClick={() => setVisibleLimit(filteredItems.length)}
              >
                Semua ({filteredItems.length})
              </button>
            </div>
          </div>
        )}
      </section>

      <MasteryToggle
        mastered={mastered.includes(activeCluster ? `vocab:${activeCluster.id}` : 'vocab')}
        onToggle={() => onToggleMastered(activeCluster ? `vocab:${activeCluster.id}` : 'vocab')}
      />
    </article>
  );
}

/* ==================== RIGHT RAIL ==================== */
export const RightRail = memo(function RightRail({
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
});
