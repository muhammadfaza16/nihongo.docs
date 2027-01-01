import { Check, Copy, Eye, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { stripRuby } from '../content/rubyParser';
import type { ExampleSentence, FuriganaMode, Register } from '../content/schema';
import { isSpeechSupported, speakJapanese } from '../lib/speech';
import { RubyText } from './RubyText';

const REGISTER_META: Record<Register, { label: string; hint: string }> = {
  plain: {
    label: 'Gaya biasa (〜る/〜だ)',
    hint: 'Bentuk kamus/netral — dipakai di tulisan, esai, catatan, dan anak kalimat.',
  },
  polite: {
    label: 'Gaya sopan (〜です/〜ます)',
    hint: 'Bentuk sopan standar — aman untuk rekan kerja, senior, dan percakapan harian.',
  },
  casual: {
    label: 'Gaya akrab / lisan',
    hint: 'Bahasa santai untuk teman dekat atau keluarga (hindari ke atasan).',
  },
  formal: {
    label: 'Gaya resmi / Keigo',
    hint: 'Bahasa hormat untuk atasan, klien, dokumen resmi, dan wawancara Mensetsu.',
  },
  written: {
    label: 'Gaya tertulis baku',
    hint: 'Gaya artikel, laporan, esai, atau papan aturan tertulis.',
  },
};

interface ExampleCardProps {
  example: ExampleSentence;
  furiganaMode: FuriganaMode;
  showRomaji: boolean;
  recallMode?: boolean;
}

export function ExampleCard({
  example,
  furiganaMode,
  showRomaji,
  recallMode = false,
}: ExampleCardProps) {
  const [localNoFurigana, setLocalNoFurigana] = useState(false);
  const [peeked, setPeeked] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [copied, setCopied] = useState(false);

  const effectiveMode: FuriganaMode = localNoFurigana ? 'off' : furiganaMode;
  const isOverlay = example.source?.startsWith('overlay:');
  const translationVisible = !recallMode || peeked;
  const regMeta = REGISTER_META[example.register];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(stripRuby(example.jp));
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // Clipboard may be unavailable outside HTTPS
    }
  };

  return (
    <div className="example-block">
      <div className="example-head">
        <span className="example-meta">
          <span title={regMeta.hint}>{regMeta.label}</span>
          {isOverlay && <span className="status-tag is-ok">{example.source}</span>}
        </span>
        <div className="example-head-actions">
          {furiganaMode !== 'off' && (
            <button
              type="button"
              className={`text-action${localNoFurigana ? ' is-active' : ''}`}
              onClick={() => setLocalNoFurigana((v) => !v)}
            >
              {localNoFurigana ? 'furigana on' : 'tanpa furigana'}
            </button>
          )}
          {example.breakdown && example.breakdown.length > 0 && (
            <button
              type="button"
              className={`text-action${showBreakdown ? ' is-active' : ''}`}
              onClick={() => setShowBreakdown((v) => !v)}
            >
              {showBreakdown ? 'tutup rincian' : 'rincian kata'}
            </button>
          )}
          {isSpeechSupported() && (
            <button
              type="button"
              className="text-action"
              onClick={() => speakJapanese(example.jp)}
              title="Dengarkan pelafalan (ja-JP)"
            >
              <Volume2 size={12} />
              dengar
            </button>
          )}
          <button
            type="button"
            className="text-action"
            onClick={handleCopy}
            title="Salin kalimat tanpa furigana"
          >
            {copied ? <Check size={11} /> : <Copy size={11} />}
            {copied ? 'disalin' : 'salin'}
          </button>
        </div>
      </div>

      <p className="example-jp">
        <RubyText text={example.jp} mode={effectiveMode} />
      </p>

      {showRomaji && example.romaji && (
        <p className="example-romaji">{example.romaji}</p>
      )}

      {translationVisible ? (
        <p
          className={`example-translation${recallMode ? ' is-peekable' : ''}`}
          onClick={recallMode ? () => setPeeked(false) : undefined}
          title={recallMode ? 'Klik untuk sembunyikan lagi' : undefined}
        >
          {example.idTranslation}
        </p>
      ) : (
        <button
          type="button"
          className="recall-bar"
          onClick={() => setPeeked(true)}
        >
          <Eye size={13} />
          <span>Klik untuk cek arti</span>
        </button>
      )}

      {example.note && translationVisible && (
        <p className="example-note">{example.note}</p>
      )}

      {showBreakdown && example.breakdown && (
        <div className="breakdown-row">
          {example.breakdown.map((tok, i) => (
            <div key={i} className="gloss-item">
              <div className="gloss-surface">{tok.surface}</div>
              {tok.reading && <div className="gloss-reading">{tok.reading}</div>}
              <div className="gloss-meaning">{tok.gloss}</div>
              {tok.role && <div className="gloss-role">{tok.role}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
