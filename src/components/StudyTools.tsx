import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Eye,
  Headphones,
  PenLine,
  Volume2,
} from 'lucide-react';
import { useState } from 'react';
import { toReadingText } from '../content/rubyParser';
import type { ActiveRoute, ContrastCheck, FuriganaMode } from '../content/schema';
import { kanaToRomaji } from '../lib/romajiToKana';
import { isSpeechSupported, speakJapanese } from '../lib/speech';
import { RubyText } from './RubyText';

export interface PagerLink {
  label: string;
  sublabel?: string;
  route: ActiveRoute;
}

export function DocPager({
  prev,
  next,
  onNavigate,
}: {
  prev?: PagerLink;
  next?: PagerLink;
  onNavigate: (route: ActiveRoute) => void;
}) {
  if (!prev && !next) return null;
  return (
    <nav className="doc-pager" aria-label="Navigasi halaman">
      {prev ? (
        <button type="button" className="pager-btn" onClick={() => onNavigate(prev.route)}>
          <span className="pager-dir">
            <ArrowLeft size={12} /> Sebelumnya
          </span>
          <span className="pager-title jp">{prev.label}</span>
        </button>
      ) : (
        <span />
      )}

      {next && (
        <button
          type="button"
          className="pager-btn pager-btn-next"
          onClick={() => onNavigate(next.route)}
        >
          <span className="pager-dir">
            Berikutnya <ArrowRight size={12} />
          </span>
          <span className="pager-title jp">{next.label}</span>
        </button>
      )}
    </nav>
  );
}

/**
 * Calm, zero-guilt mastery toggle ("✓ Tandai paham") with no streak/timer pressure.
 */
export function MasteryToggle({
  mastered,
  onToggle,
}: {
  mastered: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="mastery-bar">
      <button
        type="button"
        className={`mastery-btn${mastered ? ' is-mastered' : ''}`}
        onClick={onToggle}
      >
        <Check size={14} strokeWidth={2.75} />
        <span>{mastered ? 'Sudah dipahami' : 'Tandai paham'}</span>
      </button>
      <span className="mastery-hint">
        {mastered
          ? 'Tersimpan di progres tahap belajarmu (klik lagi untuk batal).'
          : 'Penanda tenang pribadi — tanpa timer atau streak.'}
      </span>
    </div>
  );
}

export function PersonalNote({
  note,
  onSave,
}: {
  note: string;
  onSave: (value: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(note);

  const openEditor = () => {
    setDraft(note);
    setEditing(true);
  };

  const commit = () => {
    onSave(draft.trim());
    setEditing(false);
  };

  if (!editing && !note) {
    return (
      <div className="note-slot">
        <button type="button" className="text-action" onClick={openEditor}>
          <PenLine size={12} /> tulis catatan pribadi
        </button>
      </div>
    );
  }

  return (
    <section className="note-box" aria-label="Catatan pribadi">
      <div className="note-head">
        <span className="note-label">Catatan pribadi</span>
        {!editing && (
          <button type="button" className="text-action" onClick={openEditor}>
            ubah
          </button>
        )}
      </div>

      {editing ? (
        <div>
          <textarea
            className="note-textarea"
            rows={2}
            placeholder="Tulis 1 kalimat dengan bahasamu sendiri agar lebih mudah diingat..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            autoFocus
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                commit();
              }
              if (e.key === 'Escape') {
                setEditing(false);
              }
            }}
          />
          <div className="note-actions">
            <button type="button" className="primary-btn" onClick={commit}>
              Simpan
            </button>
            <button type="button" className="secondary-btn" onClick={() => setEditing(false)}>
              Batal
            </button>
            {note && (
              <button
                type="button"
                className="text-action"
                style={{ marginLeft: 'auto' }}
                onClick={() => {
                  onSave('');
                  setEditing(false);
                }}
              >
                hapus catatan
              </button>
            )}
          </div>
        </div>
      ) : (
        <p className="note-body">{note}</p>
      )}
    </section>
  );
}

/**
 * Inline click-to-reveal wrapper used in tables/cards when global Recall Mode (Uji Arti) is active.
 */
export function RecallText({
  text,
  recallMode,
  className,
  style,
}: {
  text: string;
  recallMode: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [peeked, setPeeked] = useState(false);

  if (!recallMode || peeked) {
    return (
      <span
        className={className}
        style={style}
        onClick={recallMode ? () => setPeeked(false) : undefined}
        title={recallMode ? 'Klik untuk sembunyikan lagi' : undefined}
      >
        {text}
      </span>
    );
  }

  return (
    <button
      type="button"
      className="recall-pill"
      onClick={() => setPeeked(true)}
    >
      <Eye size={12} /> lihat arti
    </button>
  );
}

/**
 * Reusable zero-guilt CBT check section (supports collapsible accordion & Audio-First Choukai prompts).
 */
export function ContrastCheckSection({
  checks,
  furiganaMode,
  showRomaji,
  title = 'Cek Insting Cepat',
  collapsible = false,
  defaultOpen = true,
}: {
  checks: ContrastCheck[];
  furiganaMode: FuriganaMode;
  showRomaji: boolean;
  title?: string;
  collapsible?: boolean;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(collapsible ? defaultOpen : true);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [revealedAudio, setRevealedAudio] = useState<Record<number, boolean>>({});

  const hasAudio = checks.some((c) => Boolean(c.audioJp));

  const body = (
    <div className="check-list">
      {checks.map((item, idx) => {
        const choice = picked[idx];
        const answered = choice !== undefined;
        const isCorrect = choice === item.answerIndex;
        const isAudioMode = Boolean(item.audioJp);
        const showTranscript = !isAudioMode || answered || Boolean(revealedAudio[idx]);

        return (
          <div key={idx} className="check-row">
            {isAudioMode && (
              <div className="audio-prompt-box">
                <button
                  type="button"
                  className="secondary-btn audio-play-btn"
                  onClick={() => speakJapanese(item.audioJp!, 0.92)}
                >
                  <Headphones size={14} />
                  <span>Putar Audio Soal (Choukai)</span>
                </button>
                {isSpeechSupported() && (
                  <button
                    type="button"
                    className="text-action"
                    onClick={() => speakJapanese(item.audioJp!, 0.78)}
                    title="Putar lebih pelan (0.78x)"
                  >
                    <Volume2 size={12} /> pelan
                  </button>
                )}
                {!answered && (
                  <button
                    type="button"
                    className="text-action"
                    onClick={() =>
                      setRevealedAudio((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                  >
                    {showTranscript ? 'sembunyikan teks' : 'intip teks'}
                  </button>
                )}
              </div>
            )}

            {showTranscript && (
              <>
                <div className="check-prompt jp">
                  <RubyText text={item.promptJp} mode={furiganaMode} />
                </div>
                {showRomaji && (
                  <div className="example-romaji" style={{ marginTop: 2, marginBottom: 4 }}>
                    {kanaToRomaji(toReadingText(item.promptJp))}
                  </div>
                )}
              </>
            )}

            <div className="check-sub">{item.promptId}</div>
            <div className="check-options">
              {item.options.map((opt, oi) => {
                const isSelected = choice === oi;
                const stateCls = answered
                  ? oi === item.answerIndex
                    ? ' is-right'
                    : isSelected
                      ? ' is-wrong'
                      : ''
                  : '';
                return (
                  <button
                    key={oi}
                    type="button"
                    className={`check-opt-btn jp${stateCls}`}
                    onClick={() => setPicked((prev) => ({ ...prev, [idx]: oi }))}
                  >
                    <RubyText text={opt} mode={furiganaMode} />
                    {showRomaji && (
                      <span className="kanji-reading-rom" style={{ marginLeft: 6 }}>
                        ({kanaToRomaji(toReadingText(opt))})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className={`check-feedback${isCorrect ? ' is-right' : ' is-wrong'}`}>
                <strong>{isCorrect ? '✓ Tepat — ' : '✗ Kurang tepat — '}</strong>
                <RubyText text={item.why} mode={furiganaMode} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  if (collapsible) {
    return (
      <section className="section-block" id="quick-check">
        <div className={`check-accordion${isOpen ? ' is-open' : ''}`}>
          <button
            type="button"
            className="check-accordion-head"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
          >
            <div className="check-accordion-title">
              <span>{title}</span>
              <span className="status-tag">
                {checks.length} soal{hasAudio ? ' · +Audio' : ''}
              </span>
            </div>
            <span className="check-accordion-meta">
              <span className="nav-level">opsional · tanpa skor</span>
              {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
            </span>
          </button>
          {isOpen && <div className="check-accordion-body">{body}</div>}
        </div>
      </section>
    );
  }

  return (
    <section className="section-block" id="quick-check">
      <div className="section-head-inline">
        <h2 className="section-heading" style={{ margin: 0 }}>{title}</h2>
        <span className="nav-level">tanpa skor · pilih untuk cek alasan</span>
      </div>
      {body}
    </section>
  );
}
