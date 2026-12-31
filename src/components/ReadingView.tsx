import { Volume2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { MergedDocsData } from '../content';
import type { ActiveRoute, FuriganaMode, JLPTLevel, ReadingGenre } from '../content/schema';
import { isSpeechSupported, speakJapanese } from '../lib/speech';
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

const GENRE_TABS: Array<{ id: 'ALL' | ReadingGenre; label: string }> = [
  { id: 'ALL', label: 'Semua' },
  { id: 'daily', label: 'Teks Harian' },
  { id: 'workplace-doc', label: 'Dokumen Kerja & Kota' },
  { id: 'kaiwa', label: 'Dialog Kaiwa & Mensetsu' },
  { id: 'essay-n3', label: 'Esai & Memo N3' },
];

function inferPassageGenre(id: string, explicit?: ReadingGenre): ReadingGenre {
  if (explicit) return explicit;
  if (id.startsWith('n3-')) return 'essay-n3';
  if (id.includes('email') || id.includes('notice') || id.includes('work')) return 'workplace-doc';
  return 'daily';
}

export function ReadingView({
  data,
  furiganaMode,
  showRomaji,
  recallMode,
  initialId,
  onNavigate,
  onPeek,
  mastered,
  onToggleMastered,
  notes,
  onSaveNote,
  prev,
  next,
}: {
  data: MergedDocsData;
  furiganaMode: FuriganaMode;
  showRomaji: boolean;
  recallMode: boolean;
  initialId?: string;
  onNavigate: (route: ActiveRoute) => void;
  onPeek: (target: PeekTarget) => void;
  mastered: string[];
  onToggleMastered: (key: string) => void;
  notes: Record<string, string>;
  onSaveNote: (key: string, val: string) => void;
  prev?: PagerLink;
  next?: PagerLink;
}) {
  const [genreFilter, setGenreFilter] = useState<'ALL' | ReadingGenre>('ALL');
  const [levelFilter, setLevelFilter] = useState<'ALL' | JLPTLevel>('ALL');
  const [showChunks, setShowChunks] = useState(false);
  const [openGlossKey, setOpenGlossKey] = useState<string | null>(null);

  const masteredSet = useMemo(() => new Set(mastered), [mastered]);

  const visibleReadings = useMemo(
    () =>
      data.readings.filter((r) => {
        const g = inferPassageGenre(r.id, r.genre);
        const okGenre = genreFilter === 'ALL' || g === genreFilter;
        const okLvl = levelFilter === 'ALL' || r.level === levelFilter;
        return okGenre && okLvl;
      }),
    [data.readings, genreFilter, levelFilter]
  );

  const passage =
    data.readings.find((r) => r.id === initialId) ??
    visibleReadings[0] ??
    data.readings[0];

  if (!passage) return null;

  const noteKey = `reading:${passage.id}`;
  const isMastered = masteredSet.has(noteKey);

  return (
    <article className="article-wide">
      <div className="breadcrumb">bacaan / {passage.id}</div>
      <header className="doc-header">
        <h1 className="doc-title">Bacaan, Dokumen Kerja & Dialog (Dokkai)</h1>
        <p className="doc-subtitle">
          {data.readings.length} teks fungsional N5 → N3: rutinitas harian, dokumen nyata kehidupan & kerja di Jepang (gaya JFT-Basic), dialog situasional (*Kaiwa*), hingga esai opini N3.
        </p>
      </header>

      <div className="domain-tabs" role="tablist" aria-label="Kategori bacaan">
        {GENRE_TABS.map((tab) => {
          const count =
            tab.id === 'ALL'
              ? data.readings.length
              : data.readings.filter((r) => inferPassageGenre(r.id, r.genre) === tab.id).length;
          if (tab.id !== 'ALL' && count === 0) return null;
          return (
            <button
              key={tab.id}
              type="button"
              className={`domain-tab-btn${genreFilter === tab.id ? ' is-active' : ''}`}
              onClick={() => {
                setGenreFilter(tab.id);
                const nextList = data.readings.filter(
                  (r) =>
                    (tab.id === 'ALL' || inferPassageGenre(r.id, r.genre) === tab.id) &&
                    (levelFilter === 'ALL' || r.level === levelFilter)
                );
                if (nextList.length > 0 && !nextList.some((r) => r.id === passage.id)) {
                  onNavigate({ section: 'reading', id: nextList[0].id });
                }
              }}
            >
              <span>{tab.label}</span>
              <span className="mono" style={{ fontSize: 11, opacity: 0.85 }}>({count})</span>
            </button>
          );
        })}
      </div>

      <div className="kana-toolbar">
        <div className="pill-bar" style={{ marginBottom: 0 }}>
          {(['ALL', 'N5', 'N4', 'N3'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              className={`chip-btn${levelFilter === lvl ? ' is-active' : ''}`}
              onClick={() => {
                setLevelFilter(lvl);
                if (lvl !== 'ALL' && passage.level !== lvl) {
                  const first = data.readings.find(
                    (r) =>
                      r.level === lvl &&
                      (genreFilter === 'ALL' || inferPassageGenre(r.id, r.genre) === genreFilter)
                  );
                  if (first) onNavigate({ section: 'reading', id: first.id });
                }
              }}
            >
              {lvl === 'ALL' ? 'Semua Level' : lvl}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`topbar-link${showChunks ? ' is-active' : ''}`}
          onClick={() => setShowChunks((v) => !v)}
          title="Tandai batas klausa relatif [modifier] dan jeda utama ／"
        >
          Tandai klausa {showChunks ? 'on' : 'off'}
        </button>
      </div>

      <div className="reading-selector-grid">
        {visibleReadings.map((p) => {
          const done = masteredSet.has(`reading:${p.id}`);
          return (
            <button
              key={p.id}
              type="button"
              className={`reading-card-btn${passage.id === p.id ? ' is-active' : ''}`}
              onClick={() => onNavigate({ section: 'reading', id: p.id })}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                <span className={`level-pill is-${p.level.toLowerCase()}`}>{p.level}</span>
                <span className="nav-level">
                  {done && <span className="nav-mastered-check">✓ </span>}
                  {p.topic}
                </span>
              </div>
              <span className="reading-card-title">{p.title}</span>
            </button>
          );
        })}
      </div>

      <section className="reading-header-block">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className={`level-pill is-${passage.level.toLowerCase()}`}>{passage.level}</span>
          <span className="nav-level">{passage.topic}</span>
        </div>
        <h2 className="reading-title jp">
          <RubyText text={passage.titleJp} mode={furiganaMode} />
        </h2>
        <p className="prose-p" style={{ marginBottom: 10 }}>{passage.summary}</p>
        <ul className="prose-list" style={{ marginBottom: 0 }}>
          {passage.readingFocus.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      </section>

      <section className="section-block" id="sentences">
        {passage.sentences.map((s, idx) => (
          <div key={s.id} className="reading-sentence">
            <div className="reading-num">{String(idx + 1).padStart(2, '0')}</div>
            <div className="reading-sentence-body">
              {s.speaker && (
                <div>
                  <span className="speaker-pill jp">{s.speaker}</span>
                </div>
              )}
              <p className="example-jp">
                <RubyText
                  text={showChunks && s.chunkedJp ? s.chunkedJp : s.jp}
                  mode={furiganaMode}
                />
              </p>

              {showRomaji && s.romaji && (
                <p className="example-romaji">{s.romaji}</p>
              )}

              <div className="example-translation">
                <RecallText
                  key={`${s.id}-${recallMode}`}
                  text={s.idTranslation}
                  recallMode={recallMode}
                />
              </div>

              {s.note && <p className="example-note">{s.note}</p>}

              {s.vocabGloss && s.vocabGloss.length > 0 && (
                <div className="gloss-row">
                  <span className="gloss-label">kata:</span>
                  {s.vocabGloss.map((g, gi) => {
                    const gKey = `${s.id}:${gi}`;
                    const isOpen = openGlossKey === gKey;
                    return (
                      <button
                        key={gKey}
                        type="button"
                        className={`gloss-chip jp${isOpen ? ' is-open' : ''}`}
                        onClick={() => setOpenGlossKey(isOpen ? null : gKey)}
                        title="Klik untuk lihat arti kata ini saja"
                      >
                        <span>{g.word}</span>
                        {isOpen && (
                          <span className="gloss-def">
                            ({g.reading}) · {g.meaning}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="reading-refs">
                {isSpeechSupported() && (
                  <button
                    type="button"
                    className="text-action"
                    onClick={() => speakJapanese(s.jp)}
                    title="Dengarkan kalimat ini (ja-JP)"
                    style={{ marginRight: 6 }}
                  >
                    <Volume2 size={12} /> dengar
                  </button>
                )}
                {s.grammarRefs?.map((refId) => {
                  const g = data.grammar.find((x) => x.id === refId);
                  if (!g) return null;
                  return (
                    <button
                      key={refId}
                      type="button"
                      className="reading-ref-chip jp"
                      onClick={() => onPeek({ kind: 'grammar', id: refId })}
                      title={`Intip ${g.titleId} (tanpa keluar dari bacaan)`}
                    >
                      {g.sidebarLabel ?? g.pattern}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </section>

      {passage.questions && passage.questions.length > 0 && (
        <ContrastCheckSection
          key={`rq-${passage.id}`}
          checks={passage.questions}
          furiganaMode={furiganaMode}
          showRomaji={showRomaji}
          title="Soal Pemahaman Bacaan (Gaya CBT JFT-Basic / JLPT)"
          collapsible
          defaultOpen={false}
        />
      )}

      <MasteryToggle
        mastered={isMastered}
        onToggle={() => onToggleMastered(noteKey)}
      />
      <PersonalNote
        key={noteKey}
        note={notes[noteKey] ?? ''}
        onSave={(val) => onSaveNote(noteKey, val)}
      />
      <DocPager prev={prev} next={next} onNavigate={onNavigate} />
    </article>
  );
}
