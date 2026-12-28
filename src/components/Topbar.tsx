import { Eye, EyeOff, Maximize2, Menu, Minimize2, Moon, Search, Sun } from 'lucide-react';
import { FURIGANA_MODE_META } from '../content/rubyParser';
import type { FuriganaMode } from '../content/schema';

interface TopbarProps {
  furiganaMode: FuriganaMode;
  onFuriganaChange: (mode: FuriganaMode) => void;
  showRomaji: boolean;
  onToggleRomaji: () => void;
  recallMode: boolean;
  onToggleRecall: () => void;
  focusMode: boolean;
  onToggleFocus: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onGoHome: () => void;
  onOpenMenu: () => void;
  overlayCount: number;
  isSourcesActive: boolean;
  onOpenSources: () => void;
}

const MODES: FuriganaMode[] = ['all', 'above-n5', 'above-n4', 'hover', 'off'];

export function Topbar({
  furiganaMode,
  onFuriganaChange,
  showRomaji,
  onToggleRomaji,
  recallMode,
  onToggleRecall,
  focusMode,
  onToggleFocus,
  theme,
  onToggleTheme,
  onOpenSearch,
  onGoHome,
  onOpenMenu,
  overlayCount,
  isSourcesActive,
  onOpenSources,
}: TopbarProps) {
  return (
    <header className="topbar">
      <div className="topbar-primary">
        <div className="topbar-left">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={onOpenMenu}
            aria-label="Buka navigasi"
          >
            <Menu size={17} />
          </button>

          <button type="button" className="brand-btn" onClick={onGoHome}>
            <span className="brand-seal" aria-hidden="true">文</span>
            <span>nihongo.docs</span>
            <span className="brand-scope">N5–N3</span>
          </button>

          <button
            type="button"
            className="search-trigger"
            onClick={onOpenSearch}
            aria-label="Cari pola atau kanji"
          >
            <span className="search-trigger-left">
              <Search size={14} />
              <span className="search-trigger-text">Cari pola atau kanji</span>
            </span>
            <span className="kbd">Ctrl K</span>
          </button>
        </div>

        <div className="topbar-right-desktop">
          <div className="furigana-bar" role="group" aria-label="Mode furigana">
            <span className="furigana-label">Furigana</span>
            {MODES.map((m) => (
              <button
                key={m}
                type="button"
                className={`seg-btn${furiganaMode === m ? ' is-active' : ''}`}
                onClick={() => onFuriganaChange(m)}
                title={FURIGANA_MODE_META[m].description}
              >
                {FURIGANA_MODE_META[m].short}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`topbar-link${recallMode ? ' is-active' : ''}`}
            onClick={onToggleRecall}
            title="Sembunyikan terjemahan untuk latihan baca aktif (pintasan: R)"
          >
            {recallMode ? <EyeOff size={14} /> : <Eye size={14} />}
            <span>Uji arti</span>
          </button>

          <button
            type="button"
            className={`topbar-link${showRomaji ? ' is-accent' : ''}`}
            onClick={onToggleRomaji}
            title="Tampilkan atau sembunyikan romaji"
          >
            Romaji {showRomaji ? 'on' : 'off'}
          </button>

          <span className="topbar-sep" />

          <button
            type="button"
            className={`topbar-link${isSourcesActive ? ' is-active' : ''}`}
            onClick={onOpenSources}
          >
            Sources{overlayCount > 0 ? ` (${overlayCount})` : ''}
          </button>

          <button
            type="button"
            className={`topbar-link topbar-icon-btn${focusMode ? ' is-active' : ''}`}
            onClick={onToggleFocus}
            aria-label="Mode fokus"
            title={focusMode ? 'Keluar mode fokus (F)' : 'Mode fokus — sembunyikan sidebar (F)'}
          >
            {focusMode ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>

          <button
            type="button"
            className="topbar-link topbar-icon-btn"
            onClick={onToggleTheme}
            aria-label="Ganti tema"
            title={theme === 'light' ? 'Mode gelap' : 'Mode terang'}
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>
        </div>

        <div className="topbar-right-mobile">
          <button
            type="button"
            className="topbar-icon-btn"
            onClick={onOpenSearch}
            aria-label="Cari pola atau kanji"
          >
            <Search size={16} />
          </button>
          <button
            type="button"
            className="topbar-icon-btn"
            onClick={onToggleTheme}
            aria-label="Ganti tema"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </div>

      {/* Compact reading bar on tablet/mobile */}
      <div className="topbar-mobile-strip">
        <div className="furigana-bar" role="group" aria-label="Mode furigana">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              className={`seg-btn${furiganaMode === m ? ' is-active' : ''}`}
              onClick={() => onFuriganaChange(m)}
              title={FURIGANA_MODE_META[m].description}
            >
              {FURIGANA_MODE_META[m].short}
            </button>
          ))}
        </div>

        <div className="mobile-strip-actions">
          <button
            type="button"
            className={`mobile-strip-toggle${recallMode ? ' is-active' : ''}`}
            onClick={onToggleRecall}
            title="Sembunyikan terjemahan untuk latihan baca aktif"
          >
            Uji arti
          </button>

          <button
            type="button"
            className={`mobile-strip-toggle mobile-strip-romaji${showRomaji ? ' is-active' : ''}`}
            onClick={onToggleRomaji}
          >
            Romaji
          </button>

          <button
            type="button"
            className={`mobile-strip-toggle mobile-strip-sources${isSourcesActive ? ' is-active' : ''}`}
            onClick={onOpenSources}
          >
            Sources{overlayCount > 0 ? ` (${overlayCount})` : ''}
          </button>
        </div>
      </div>
    </header>
  );
}
