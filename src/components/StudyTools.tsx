import { ArrowLeft, ArrowRight, Eye, PenLine } from 'lucide-react';
import { useState } from 'react';
import type { ActiveRoute } from '../content/schema';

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
