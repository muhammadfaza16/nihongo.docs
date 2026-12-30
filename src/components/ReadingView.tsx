import { Volume2 } from 'lucide-react';
import { useState } from 'react';
import type { MergedDocsData } from '../content';
import type { ActiveRoute, FuriganaMode, JLPTLevel } from '../content/schema';
import { isSpeechSupported, speakJapanese } from '../lib/speech';
import type { PeekTarget } from './PeekDrawer';
import { RubyText } from './RubyText';
import { DocPager, PersonalNote, RecallText, type PagerLink } from './StudyTools';

export function ReadingView({
  data,
  furiganaMode,
  showRomaji,
  recallMode,
  initialId,
  onNavigate,
  onPeek,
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
  notes: Record<string, string>;
  onSaveNote: (key: string, val: string) => void;
  prev?: PagerLink;
  next?: PagerLink;
}) {
  const [levelFilter, setLevelFilter] = useState<'ALL' | JLPTLevel>('ALL');
  const [showChunks, setShowChunks] = useState(false);
  const [openGlossKey, setOpenGlossKey] = useState<string | null>(null);

  const visibleReadings =
    levelFilter === 'ALL'
      ? data.readings
      : data.readings.filter((r) => r.level === levelFilter);

  const passage =
    data.readings.find((r) => r.id === initialId) ??
    visibleReadings[0] ??
    data.readings[0];

  if (!passage) return null;

  const noteKey = `reading:${passage.id}`;

  return (
    <article className="article-wide">
      <div className="breadcrumb">bacaan / {passage.id}</div>
      <header className="doc-header">
        <h1 className="doc-title">Bacaan Beranotasi (Dokkai)</h1>
        <p className="doc-subtitle">
          {data.readings.length} teks bertahap N5 → N3 (rutinitas, pengumuman, email kerja, esai opini). Klik tag grammar di bawah kalimat untuk mengintip penjelasannya di panel samping tanpa keluar dari bacaan.
        </p>
      </header>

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
                  const first = data.readings.find((r) => r.level === lvl);
                  if (first) onNavigate({ section: 'reading', id: first.id });
                }
              }}
            >
              {lvl === 'ALL' ? `Semua (${data.readings.length})` : lvl}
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

      <div className="pill-bar" style={{ marginBottom: 18 }}>
        {visibleReadings.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`chip-btn${passage.id === p.id ? ' is-active' : ''}`}
            onClick={() => onNavigate({ section: 'reading', id: p.id })}
          >
            <span className="mono" style={{ fontSize: 11, marginRight: 6 }}>{p.level}</span>
            {p.title}
          </button>
        ))}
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

      <PersonalNote
        key={noteKey}
        note={notes[noteKey] ?? ''}
        onSave={(val) => onSaveNote(noteKey, val)}
      />
      <DocPager prev={prev} next={next} onNavigate={onNavigate} />
    </article>
  );
}
