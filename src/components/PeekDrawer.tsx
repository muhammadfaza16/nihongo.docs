import { ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { MergedDocsData } from '../content';
import type { ActiveRoute, FuriganaMode } from '../content/schema';
import { RubyText } from './RubyText';

export interface PeekTarget {
  kind: 'grammar' | 'pitfall';
  id: string;
}

export function PeekDrawer({
  target,
  data,
  furiganaMode,
  onClose,
  onOpenFull,
}: {
  target: PeekTarget | null;
  data: MergedDocsData;
  furiganaMode: FuriganaMode;
  onClose: () => void;
  onOpenFull: (route: ActiveRoute) => void;
}) {
  useEffect(() => {
    if (!target) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [target, onClose]);

  if (!target) return null;

  const grammar = target.kind === 'grammar' ? data.grammar.find((g) => g.id === target.id) : undefined;
  const pitfall = target.kind === 'pitfall' ? data.pitfalls.find((p) => p.id === target.id) : undefined;

  if (!grammar && !pitfall) return null;

  return (
    <div className="peek-backdrop" onClick={onClose}>
      <aside
        className="peek-drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Intip referensi"
      >
        <div className="peek-head">
          <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
            QUICK PEEK · {target.kind.toUpperCase()}
          </span>
          <button type="button" className="topbar-icon-btn" onClick={onClose} aria-label="Tutup panel intip">
            <X size={16} />
          </button>
        </div>

        <div className="peek-body">
          {grammar && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span className={`level-pill is-${grammar.level.toLowerCase()}`}>{grammar.level}</span>
                {grammar.registerScope && grammar.registerScope !== 'neutral' && (
                  <span className="status-tag">{grammar.registerScope === 'written' ? 'tertulis' : 'lisan'}</span>
                )}
              </div>
              <h3 className="peek-title jp">
                <RubyText text={grammar.patternRuby} mode={furiganaMode} />
              </h3>
              <div className="peek-sub">{grammar.titleId}</div>
              <p className="prose-p" style={{ fontSize: 14 }}>{grammar.summary}</p>

              <div className="signature-box" style={{ marginBottom: 14 }}>
                <div className="signature-label">Bentuk</div>
                {grammar.signature.map((sig, i) => (
                  <div key={i} className="signature-line" style={{ fontSize: 13.5 }}>
                    <RubyText text={sig} mode={furiganaMode} />
                  </div>
                ))}
              </div>

              {grammar.illegalTraps && grammar.illegalTraps.length > 0 && (
                <div style={{ marginBottom: 14 }}>
                  <div className="compare-subhead" style={{ marginBottom: 6 }}>Batas Pemakaian</div>
                  {grammar.illegalTraps.slice(0, 2).map((t, i) => (
                    <div key={i} className="trap-row" style={{ padding: '8px 0' }}>
                      <div className="trap-pair jp">
                        <span className="trap-wrong">✗ {t.wrong}</span>
                        <span className="trap-right">✓ {t.right}</span>
                      </div>
                      <div className="trap-why">{t.why}</div>
                    </div>
                  ))}
                </div>
              )}

              {grammar.examples[0] && (
                <div className="example-block" style={{ padding: '12px 0' }}>
                  <p className="example-jp" style={{ fontSize: 17 }}>
                    <RubyText text={grammar.examples[0].jp} mode={furiganaMode} />
                  </p>
                  <p className="example-translation" style={{ fontSize: 13.5 }}>
                    {grammar.examples[0].idTranslation}
                  </p>
                </div>
              )}

              <div className="peek-foot">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => {
                    onClose();
                    onOpenFull({ section: 'grammar', id: grammar.id });
                  }}
                >
                  Buka halaman penuh <ArrowUpRight size={14} />
                </button>
              </div>
            </>
          )}

          {pitfall && (
            <>
              <div style={{ marginBottom: 6 }}>
                <span className={`level-pill is-${pitfall.level.toLowerCase()}`}>{pitfall.level}</span>
              </div>
              <h3 className="peek-title jp">{pitfall.title}</h3>
              <p className="prose-p" style={{ fontSize: 14 }}>{pitfall.subtitle}</p>
              <div className="callout tone-tip">
                <div className="callout-title">Ringkasan cepat</div>
                <div className="callout-body">{pitfall.mentalRule}</div>
              </div>
              <div className="peek-foot">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => {
                    onClose();
                    onOpenFull({ section: 'pitfalls', id: pitfall.id });
                  }}
                >
                  Buka tabel penuh <ArrowUpRight size={14} />
                </button>
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
