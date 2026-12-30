import { ChevronDown, ChevronRight, X } from 'lucide-react';
import { useState } from 'react';
import { GRAMMAR_CATEGORIES, type MergedDocsData } from '../content';
import type { ActiveRoute, JLPTLevel } from '../content/schema';

interface SidebarProps {
  data: MergedDocsData;
  route: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  levelFilter: 'ALL' | JLPTLevel;
  onLevelFilterChange: (lvl: 'ALL' | JLPTLevel) => void;
  bookmarks: string[];
  isOpen: boolean;
  onCloseMobile: () => void;
}

function compactSidebarPattern(pattern: string): string {
  return pattern
    .replace('〜てあげる / 〜てくれる / 〜てもらう', '〜てあげる・くれる・もらう')
    .replace('〜について / 〜にとって / 〜として / 〜によって', '〜について・にとって・として')
    .replace('〜に対して / 〜一方で / 〜反面', '〜に対して・一方で・反面')
    .replace('〜たところだ vs 〜たばかりだ', '〜たところ / 〜たばかり')
    .replace('〜ようにする vs 〜ようになる', '〜ようにする / なる')
    .replace('〜ことにする vs 〜ことになる', '〜ことにする / なる')
    .replace('〜につれて / 〜にしたがって', '〜につれて / にしたがって')
    .replace('〜おかげで / 〜せいで', '〜おかげで / せいで')
    .replace('Pasif (〜れる / 〜られる)', 'Pasif 〜れる・られる')
    .replace('Kausatif (〜せる / 〜させる)', 'Kausatif 〜せる・させる');
}

export function Sidebar({
  data,
  route,
  onNavigate,
  levelFilter,
  onLevelFilterChange,
  bookmarks,
  isOpen,
  onCloseMobile,
}: SidebarProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    guides: true,
    pitfalls: true,
    grammar: true,
    reference: true,
  });
  const [openCats, setOpenCats] = useState<Record<string, boolean>>({
    particles: true,
  });

  const toggle = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleCat = (catId: string) =>
    setOpenCats((prev) => ({ ...prev, [catId]: !prev[catId] }));

  const activeGrammarCat =
    route.section === 'grammar'
      ? data.grammar.find((g) => g.id === route.id)?.category
      : undefined;

  const go = (next: ActiveRoute) => {
    onNavigate(next);
    onCloseMobile();
  };

  const matchLevel = (lvl: JLPTLevel) =>
    levelFilter === 'ALL' || lvl === levelFilter;

  const filteredGrammar = data.grammar.filter((g) => matchLevel(g.level));
  const filteredPitfalls = data.pitfalls.filter((p) => matchLevel(p.level));

  const bookmarkedGrammar = data.grammar.filter((g) => bookmarks.includes(`grammar:${g.id}`));
  const bookmarkedPitfalls = data.pitfalls.filter((p) => bookmarks.includes(`pitfall:${p.id}`));

  return (
    <>
      <div
        className={`sidebar-scrim${isOpen ? ' is-open' : ''}`}
        onClick={onCloseMobile}
      />
      <aside className={`sidebar${isOpen ? ' is-open' : ''}`} aria-label="Navigasi dokumen">
        <div className="sidebar-mobile-head">
          <span className="sidebar-mobile-brand">nihongo.docs</span>
          <button
            type="button"
            className="topbar-icon-btn"
            onClick={onCloseMobile}
            aria-label="Tutup navigasi"
          >
            <X size={17} />
          </button>
        </div>

        <div className="sidebar-filter" role="group" aria-label="Filter level JLPT">
          {(['ALL', 'N5', 'N4', 'N3'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              className={`filter-pill${lvl !== 'ALL' ? ` is-${lvl.toLowerCase()}` : ''}${levelFilter === lvl ? ' is-active' : ''}`}
              onClick={() => onLevelFilterChange(lvl)}
            >
              {lvl}
            </button>
          ))}
        </div>

        {(bookmarkedGrammar.length > 0 || bookmarkedPitfalls.length > 0) && (
          <div className="nav-section">
            <div className="nav-section-header" style={{ cursor: 'default' }}>
              <span>Tersimpan</span>
            </div>
            {bookmarkedGrammar.map((g) => (
              <button
                key={`bm-${g.id}`}
                type="button"
                className={`nav-item${route.section === 'grammar' && route.id === g.id ? ' is-active' : ''}`}
                onClick={() => go({ section: 'grammar', id: g.id })}
              >
                <span className="nav-item-label jp">{g.pattern}</span>
                <span className={`nav-level is-${g.level.toLowerCase()}`}>{g.level}</span>
              </button>
            ))}
            {bookmarkedPitfalls.map((p) => (
              <button
                key={`bm-p-${p.id}`}
                type="button"
                className={`nav-item${route.section === 'pitfalls' && route.id === p.id ? ' is-active' : ''}`}
                onClick={() => go({ section: 'pitfalls', id: p.id })}
              >
                <span className="nav-item-label jp">{p.shortTitle ?? p.title}</span>
                <span className={`nav-level is-${p.level.toLowerCase()}`}>{p.level}</span>
              </button>
            ))}
          </div>
        )}

        <div className="nav-section">
          <button type="button" className="nav-section-header" onClick={() => toggle('guides')}>
            <span>Panduan</span>
            {openSections.guides ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          </button>
          {openSections.guides && (
            <div>
              <button
                type="button"
                className={`nav-item${route.section === 'overview' ? ' is-active' : ''}`}
                onClick={() => go({ section: 'overview' })}
              >
                <span className="nav-item-label">Indeks</span>
              </button>
              <button
                type="button"
                className={`nav-item${route.section === 'kana' ? ' is-active' : ''}`}
                onClick={() => go({ section: 'kana' })}
              >
                <span className="nav-item-label">Hiragana & Katakana</span>
                <span className="nav-level">あ/ア</span>
              </button>
              {data.guides.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={`nav-item${route.section === 'guides' && route.id === g.id ? ' is-active' : ''}`}
                  onClick={() => go({ section: 'guides', id: g.id })}
                >
                  <span className="nav-item-label">{g.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="nav-section">
          <button type="button" className="nav-section-header" onClick={() => toggle('pitfalls')}>
            <span>Perbandingan</span>
            {openSections.pitfalls ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          </button>
          {openSections.pitfalls &&
            filteredPitfalls.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`nav-item${route.section === 'pitfalls' && route.id === p.id ? ' is-active' : ''}`}
                onClick={() => go({ section: 'pitfalls', id: p.id })}
              >
                <span className="nav-item-label jp">{p.shortTitle ?? p.title}</span>
                <span className={`nav-level is-${p.level.toLowerCase()}`}>{p.level}</span>
              </button>
            ))}
        </div>

        <div className="nav-section">
          <button type="button" className="nav-section-header" onClick={() => toggle('grammar')}>
            <span>Grammar</span>
            {openSections.grammar ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          </button>
          {openSections.grammar &&
            GRAMMAR_CATEGORIES.map((cat) => {
              const items = filteredGrammar.filter((g) => g.category === cat.id);
              if (items.length === 0) return null;
              const isCatOpen =
                levelFilter !== 'ALL' ||
                activeGrammarCat === cat.id ||
                Boolean(openCats[cat.id]);
              return (
                <div key={cat.id} className="nav-cat-group">
                  <button
                    type="button"
                    className="nav-cat-btn"
                    onClick={() => toggleCat(cat.id)}
                  >
                    <span>{cat.label}</span>
                    <span className="nav-cat-meta">
                      <span className="nav-level">{items.length}</span>
                      {isCatOpen ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
                    </span>
                  </button>
                  {isCatOpen &&
                    items.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        className={`nav-item${route.section === 'grammar' && route.id === g.id ? ' is-active' : ''}`}
                        onClick={() => go({ section: 'grammar', id: g.id })}
                      >
                        <span className="nav-item-label jp">{g.sidebarLabel ?? compactSidebarPattern(g.pattern)}</span>
                        <span className={`nav-level is-${g.level.toLowerCase()}`}>{g.level}</span>
                      </button>
                    ))}
                </div>
              );
            })}
        </div>

        <div className="nav-section">
          <button type="button" className="nav-section-header" onClick={() => toggle('reference')}>
            <span>Membaca, Lisan & Data</span>
            {openSections.reference ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          </button>
          {openSections.reference && (
            <div>
              <button
                type="button"
                className={`nav-item${route.section === 'reading' ? ' is-active' : ''}`}
                onClick={() => go({ section: 'reading' })}
              >
                <span className="nav-item-label">Bacaan (Dokkai)</span>
                <span className="nav-level is-n3">{data.readings.length}</span>
              </button>
              <button
                type="button"
                className={`nav-item${route.section === 'spoken' ? ' is-active' : ''}`}
                onClick={() => go({ section: 'spoken' })}
              >
                <span className="nav-item-label">Bahasa Lisan</span>
              </button>
              <button
                type="button"
                className={`nav-item${route.section === 'kanji' ? ' is-active' : ''}`}
                onClick={() => go({ section: 'kanji' })}
              >
                <span className="nav-item-label">Kanji</span>
                <span className="nav-level is-n5">{data.kanji.length}</span>
              </button>
              <button
                type="button"
                className={`nav-item${route.section === 'vocab' ? ' is-active' : ''}`}
                onClick={() => go({ section: 'vocab' })}
              >
                <span className="nav-item-label">Kosakata</span>
              </button>
              <button
                type="button"
                className={`nav-item${route.section === 'sources' ? ' is-active' : ''}`}
                onClick={() => go({ section: 'sources' })}
              >
                <span className="nav-item-label">Sources & Overlay</span>
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
