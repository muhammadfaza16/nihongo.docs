import { Search, X } from 'lucide-react';
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import type { ActiveRoute, SearchDocument } from '../content/schema';
import { romajiToHiragana } from '../lib/romajiToKana';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  index: SearchDocument[];
  onNavigate: (route: ActiveRoute) => void;
}

export function SearchModal({ isOpen, onClose, index, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const id = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(id);
    }
  }, [isOpen]);

  const deferredQuery = useDeferredValue(query);

  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!q) {
      return index.filter((item) => item.section === 'grammar' || item.section === 'pitfalls').slice(0, 12);
    }
    const tokens = q.split(/\s+/);
    const kanaQuery = romajiToHiragana(q);
    const kanaTokens = tokens.map((t) => romajiToHiragana(t));
    const scored: Array<{ doc: SearchDocument; score: number }> = [];

    for (const doc of index) {
      const hay =
        doc.haystack ??
        [doc.title, doc.jp ?? '', doc.reading ?? '', doc.subtitle, doc.level ?? '', ...doc.keywords]
          .join(' ')
          .toLowerCase();
      const matchesAll = tokens.every(
        (t, i) => hay.includes(t) || (kanaTokens[i].length >= 2 && hay.includes(kanaTokens[i]))
      );
      if (!matchesAll) continue;

      let score = 0;
      if (doc.jp?.toLowerCase().includes(q) || (kanaQuery.length >= 2 && doc.jp?.includes(kanaQuery))) score += 12;
      if (doc.title.toLowerCase().includes(q)) score += 8;
      if (doc.reading?.toLowerCase().includes(q) || (kanaQuery.length >= 2 && doc.reading?.includes(kanaQuery))) score += 7;
      if (doc.badge === 'Core') score += 3;
      if (doc.section === 'pitfalls') score += 2;
      scored.push({ doc, score });
    }

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 20)
      .map((s) => s.doc);
  }, [index, deferredQuery]);

  if (!isOpen) return null;

  const commit = (doc: SearchDocument) => {
    onNavigate(doc.route);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="search-input-row">
          <Search size={15} style={{ color: 'var(--text-muted)' }} />
          <input
            ref={inputRef}
            className="search-input"
            placeholder="Cari pola (わけだ, たら, は), kanji, atau source ID..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIdx((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
              }
              if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIdx((i) => Math.max(i - 1, 0));
              }
              if (e.key === 'Enter' && results[activeIdx]) {
                e.preventDefault();
                commit(results[activeIdx]);
              }
            }}
          />
          <button
            type="button"
            className="topbar-link"
            onClick={onClose}
            aria-label="Tutup pencarian"
          >
            <X size={14} />
          </button>
        </div>

        <div className="search-results">
          {results.length === 0 ? (
            <div style={{ padding: '24px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
              Tidak ada hasil untuk &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((doc, idx) => (
              <button
                key={doc.id}
                type="button"
                className={`search-result-item${idx === activeIdx ? ' is-selected' : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => commit(doc)}
              >
                <div className="search-result-main">
                  <div className="search-result-title">
                    {doc.jp && <span className="jp" style={{ color: 'var(--accent)' }}>{doc.jp}</span>}
                    <span>{doc.title}</span>
                  </div>
                  <div className="search-result-sub">{doc.subtitle}</div>
                </div>
                {doc.level && ['N5', 'N4', 'N3'].includes(doc.level) ? (
                  <span className={`level-pill is-${doc.level.toLowerCase()}`}>{doc.level}</span>
                ) : (
                  <span className="nav-level">{doc.level ?? doc.badge}</span>
                )}
              </button>
            ))
          )}
        </div>

        <div className="search-footer">
          <span>↑↓ pindah · enter buka · esc tutup</span>
          <span>{results.length}</span>
        </div>
      </div>
    </div>
  );
}
