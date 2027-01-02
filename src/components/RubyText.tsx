import { memo, useState } from 'react';
import { parseRuby, shouldShowFurigana } from '../content/rubyParser';
import type { FuriganaMode } from '../content/schema';

interface RubyTextProps {
  text: string;
  mode: FuriganaMode;
  className?: string;
}

export const RubyText = memo(function RubyText({ text, mode, className }: RubyTextProps) {
  const segments = parseRuby(text);
  const [revealedIdx, setRevealedIdx] = useState<number | null>(null);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (!seg.reading) {
          return <span key={idx}>{seg.text}</span>;
        }
        const visibility = shouldShowFurigana(mode, seg.level);
        if (visibility === 'hidden') {
          return <span key={idx}>{seg.text}</span>;
        }
        const isHover = visibility === 'hover';
        return (
          <ruby
            key={idx}
            className={`docs-ruby${isHover ? ' ruby-hover' : ''}${
              isHover && revealedIdx === idx ? ' is-revealed' : ''
            }`}
            tabIndex={isHover ? 0 : undefined}
            onClick={
              isHover
                ? () => setRevealedIdx((prev) => (prev === idx ? null : idx))
                : undefined
            }
          >
            {seg.text}
            <rp>(</rp>
            <rt>{seg.reading}</rt>
            <rp>)</rp>
          </ruby>
        );
      })}
    </span>
  );
});
