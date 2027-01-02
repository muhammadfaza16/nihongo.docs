import { ChevronDown, ChevronRight, X } from 'lucide-react';
import { memo, useMemo, useState } from 'react';
import { GRAMMAR_CATEGORIES, type MergedDocsData } from '../content';
import type { ActiveRoute, JLPTLevel } from '../content/schema';

interface SidebarProps {
  data: MergedDocsData;
  route: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  levelFilter: 'ALL' | JLPTLevel;
  onLevelFilterChange: (lvl: 'ALL' | JLPTLevel) => void;
  bookmarks: string[];
  mastered: string[];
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

export const Sidebar = memo(function Sidebar({
  data,
  route,
  onNavigate,
  levelFilter,
  onLevelFilterChange,
  bookmarks,
  mastered,
  isOpen,
  onCloseMobile,
}: SidebarProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    guides: true,
    workplace: true,
    pitfalls: false,
    grammar: true,
    reference: true,
  });
  const [grammarSort, setGrammarSort] = useState<'order' | 'category'>('order');
  const [openCats, setOpenCats] = useState<Record<string, boolean>>({
    particles: true,
    'level-N5': true,
    'level-N4': false,
    'level-N3': false,
  });

  const masteredSet = useMemo(() => new Set(mastered), [mastered]);

  const toggle = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleCat = (catId: string) =>
    setOpenCats((prev) => ({ ...prev, [catId]: !prev[catId] }));

  const activeGrammarEntry =
    route.section === 'grammar'
      ? data.grammar.find((g) => g.id === route.id)
      : undefined;

  const go = (next: ActiveRoute) => {
    onNavigate(next);
    onCloseMobile();
  };

  const matchLevel = (lvl: JLPTLevel) =>
    levelFilter === 'ALL' || lvl === levelFilter;

  const filteredGrammar = useMemo(() => {
    const list = data.grammar.filter(
      (g) => levelFilter === 'ALL' || g.level === levelFilter
    );
    if (grammarSort === 'order') {
      return [...list].sort(
        (a, b) => (a.studyOrder ?? 999) - (b.studyOrder ?? 999)
      );
    }
    return list;
  }, [data.grammar, levelFilter, grammarSort]);

  const filteredPitfalls = data.pitfalls.filter((p) => matchLevel(p.level));

  const coreGuides = data.guides.filter((g) => g.category !== 'workplace');
  const workplaceGuides = data.guides.filter((g) => g.category === 'workplace');

  const bookmarkedGrammar = data.grammar.filter((g) => bookmarks.includes(`grammar:${g.id}`));
  const bookmarkedPitfalls = data.pitfalls.filter((p) => bookmarks.includes(`pitfall:${p.id}`));

  const isPitfallsOpen = openSections.pitfalls || route.section === 'pitfalls';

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
                <span className="nav-item-label jp">{g.sidebarLabel ?? compactSidebarPattern(g.pattern)}</span>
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
            <span>Panduan Inti</span>
            {openSections.guides ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          </button>
          {openSections.guides && (
            <div>
              <button
                type="button"
                className={`nav-item${route.section === 'overview' ? ' is-active' : ''}`}
                onClick={() => go({ section: 'overview' })}
              >
                <span className="nav-item-label">Peta Belajar (4 Tahap)</span>
              </button>
              <button
                type="button"
                className={`nav-item${route.section === 'kana' ? ' is-active' : ''}`}
                onClick={() => go({ section: 'kana' })}
              >
                <span className="nav-item-label">
                  {masteredSet.has('kana') && <span className="nav-mastered-check">✓</span>}
                  Hiragana & Katakana
                </span>
                <span className="nav-level">あ/ア</span>
              </button>
              {coreGuides.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={`nav-item${route.section === 'guides' && route.id === g.id ? ' is-active' : ''}`}
                  onClick={() => go({ section: 'guides', id: g.id })}
                >
                  <span className="nav-item-label">
                    {masteredSet.has(`guide:${g.id}`) && <span className="nav-mastered-check">✓</span>}
                    {g.title}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {workplaceGuides.length > 0 && (
          <div className="nav-section">
            <button type="button" className="nav-section-header" onClick={() => toggle('workplace')}>
              <span>Siap Kerja & Mensetsu</span>
              {openSections.workplace ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
            </button>
            {openSections.workplace && (
              <div>
                {workplaceGuides.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    className={`nav-item${route.section === 'guides' && route.id === g.id ? ' is-active' : ''}`}
                    onClick={() => go({ section: 'guides', id: g.id })}
                  >
                    <span className="nav-item-label">
                      {masteredSet.has(`guide:${g.id}`) && <span className="nav-mastered-check">✓</span>}
                      {g.title}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="nav-section">
          <button type="button" className="nav-section-header" onClick={() => toggle('pitfalls')}>
            <span>Perbandingan ({filteredPitfalls.length})</span>
            {isPitfallsOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          </button>
          {isPitfallsOpen &&
            filteredPitfalls.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`nav-item${route.section === 'pitfalls' && route.id === p.id ? ' is-active' : ''}`}
                onClick={() => go({ section: 'pitfalls', id: p.id })}
              >
                <span className="nav-item-label jp">
                  {masteredSet.has(`pitfall:${p.id}`) && <span className="nav-mastered-check">✓</span>}
                  {p.shortTitle ?? p.title}
                </span>
                <span className={`nav-level is-${p.level.toLowerCase()}`}>{p.level}</span>
              </button>
            ))}
        </div>

        <div className="nav-section">
          <button type="button" className="nav-section-header" onClick={() => toggle('grammar')}>
            <span>Grammar ({filteredGrammar.length})</span>
            {openSections.grammar ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          </button>
          {openSections.grammar && (
            <>
              <div className="sidebar-subbar" role="group" aria-label="Urutan daftar grammar">
                <button
                  type="button"
                  className={`sidebar-mode-btn${grammarSort === 'order' ? ' is-active' : ''}`}
                  onClick={() => setGrammarSort('order')}
                >
                  Urut Belajar
                </button>
                <button
                  type="button"
                  className={`sidebar-mode-btn${grammarSort === 'category' ? ' is-active' : ''}`}
                  onClick={() => setGrammarSort('category')}
                >
                  Per Kategori
                </button>
              </div>

              {grammarSort === 'order'
                ? (['N5', 'N4', 'N3'] as const).map((lvl) => {
                    const items = filteredGrammar.filter((g) => g.level === lvl);
                    if (items.length === 0) return null;
                    const groupKey = `level-${lvl}`;
                    const isOpenGroup =
                      levelFilter === lvl ||
                      activeGrammarEntry?.level === lvl ||
                      Boolean(openCats[groupKey]);
                    const doneInLvl = items.filter((g) => masteredSet.has(`grammar:${g.id}`)).length;
                    return (
                      <div key={groupKey} className="nav-cat-group">
                        <button
                          type="button"
                          className="nav-cat-btn"
                          onClick={() => toggleCat(groupKey)}
                        >
                          <span>
                            {lvl === 'N5'
                              ? 'N5 · Fondasi Dasar'
                              : lvl === 'N4'
                                ? 'N4 · Standar Tes Kerja'
                                : 'N3 · Wacana & Bisnis'}
                          </span>
                          <span className="nav-cat-meta">
                            <span className="nav-level">
                              {doneInLvl > 0 ? `${doneInLvl}/${items.length}` : items.length}
                            </span>
                            {isOpenGroup ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
                          </span>
                        </button>
                        {isOpenGroup &&
                          items.map((g) => (
                            <button
                              key={g.id}
                              type="button"
                              className={`nav-item${route.section === 'grammar' && route.id === g.id ? ' is-active' : ''}`}
                              onClick={() => go({ section: 'grammar', id: g.id })}
                            >
                              <span className="nav-item-label jp">
                                {masteredSet.has(`grammar:${g.id}`) && (
                                  <span className="nav-mastered-check">✓</span>
                                )}
                                {g.sidebarLabel ?? compactSidebarPattern(g.pattern)}
                              </span>
                              <span className={`nav-level is-${g.level.toLowerCase()}`}>{g.level}</span>
                            </button>
                          ))}
                      </div>
                    );
                  })
                : GRAMMAR_CATEGORIES.map((cat) => {
                    const items = filteredGrammar.filter((g) => g.category === cat.id);
                    if (items.length === 0) return null;
                    const isCatOpen =
                      activeGrammarEntry?.category === cat.id || Boolean(openCats[cat.id]);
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
                              <span className="nav-item-label jp">
                                {masteredSet.has(`grammar:${g.id}`) && (
                                  <span className="nav-mastered-check">✓</span>
                                )}
                                {g.sidebarLabel ?? compactSidebarPattern(g.pattern)}
                              </span>
                              <span className={`nav-level is-${g.level.toLowerCase()}`}>{g.level}</span>
                            </button>
                          ))}
                      </div>
                    );
                  })}
            </>
          )}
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
                <span className="nav-item-label">Bacaan & Dokumen Kerja</span>
                <span className="nav-level is-n3">{data.readings.length}</span>
              </button>
              <button
                type="button"
                className={`nav-item${route.section === 'spoken' ? ' is-active' : ''}`}
                onClick={() => go({ section: 'spoken' })}
              >
                <span className="nav-item-label">
                  {masteredSet.has('spoken') && <span className="nav-mastered-check">✓</span>}
                  Bahasa Lisan
                </span>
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
                <span className="nav-level is-n4">
                  {data.vocabClusters.reduce((s, c) => s + c.items.length, 0)}
                </span>
              </button>
              <button
                type="button"
                className={`nav-item${route.section === 'sources' ? ' is-active' : ''}`}
                onClick={() => go({ section: 'sources' })}
              >
                <span className="nav-item-label">Sources & Backup</span>
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
});
