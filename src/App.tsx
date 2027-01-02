import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import {
  GrammarView,
  GuideView,
  KanjiGraphView,
  OverviewView,
  PitfallView,
  RightRail,
  SpokenView,
  VocabView,
  type RecentPage,
} from './components/DocsViews';
import { PeekDrawer, type PeekTarget } from './components/PeekDrawer';
import { Sidebar } from './components/Sidebar';
import type { PagerLink } from './components/StudyTools';
import { Topbar } from './components/Topbar';

const KanaView = lazy(() => import('./components/KanaView').then((m) => ({ default: m.KanaView })));
const ReadingView = lazy(() => import('./components/ReadingView').then((m) => ({ default: m.ReadingView })));
const SearchModal = lazy(() => import('./components/SearchModal').then((m) => ({ default: m.SearchModal })));
const SourceInspector = lazy(() => import('./components/SourceInspector').then((m) => ({ default: m.SourceInspector })));
import { buildDocsData } from './content';
import { loadBundledOverlays, loadSandboxOverlays, saveSandboxOverlays } from './content/overlayLoader';
import type {
  ActiveRoute,
  FuriganaMode,
  JLPTLevel,
  OverlayPack,
  SourceBinding,
} from './content/schema';
import { MICRO_TUNNELS, sameRoute } from './core/tunnels';
import type { UserBackupPayload } from './state/userStore';

const PREFS_KEY = 'nihongo-docs:prefs:v1';
const BOOKMARKS_KEY = 'nihongo-docs:bookmarks:v1';
const MASTERED_KEY = 'nihongo-docs:mastered:v1';
const RECENT_KEY = 'nihongo-docs:recent:v1';
const NOTES_KEY = 'nihongo-docs:notes:v1';

function routeToHash(route: ActiveRoute): string {
  switch (route.section) {
    case 'overview':
      return '#overview';
    case 'kana':
      return '#kana';
    case 'guides':
      return `#guides/${route.id}`;
    case 'grammar':
      return `#grammar/${route.id}`;
    case 'pitfalls':
      return `#pitfalls/${route.id}`;
    case 'reading':
      return route.id ? `#reading/${route.id}` : '#reading';
    case 'spoken':
      return '#spoken';
    case 'kanji':
      return route.char ? `#kanji/${encodeURIComponent(route.char)}` : '#kanji';
    case 'vocab':
      return route.clusterId ? `#vocab/${route.clusterId}` : '#vocab';
    case 'sources':
      return '#sources';
  }
}

function hashToRoute(hash: string): ActiveRoute | null {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean || clean === 'overview') return { section: 'overview' };
  const [section, arg] = clean.split('/');
  if (section === 'kana') return { section: 'kana' };
  if (section === 'guides' && arg) return { section: 'guides', id: arg };
  if (section === 'grammar' && arg) return { section: 'grammar', id: arg };
  if (section === 'pitfalls' && arg) return { section: 'pitfalls', id: arg };
  if (section === 'reading') return { section: 'reading', id: arg };
  if (section === 'spoken') return { section: 'spoken' };
  if (section === 'kanji') return { section: 'kanji', char: arg ? decodeURIComponent(arg) : undefined };
  if (section === 'vocab') return { section: 'vocab', clusterId: arg };
  if (section === 'sources') return { section: 'sources' };
  return null;
}

function readPrefs() {
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY) ?? '{}');
  } catch {
    return {};
  }
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(
    () => hashToRoute(window.location.hash) ?? { section: 'overview' }
  );
  const [activeTunnelId, setActiveTunnelId] = useState<string | null>(null);
  const [peekTarget, setPeekTarget] = useState<PeekTarget | null>(null);
  const [levelFilter, setLevelFilter] = useState<'ALL' | JLPTLevel>('ALL');
  const [furiganaMode, setFuriganaMode] = useState<FuriganaMode>(
    () => readPrefs().furiganaMode ?? 'above-n5'
  );
  const [showRomaji, setShowRomaji] = useState<boolean>(() => Boolean(readPrefs().showRomaji ?? false));
  const [recallMode, setRecallMode] = useState<boolean>(() => Boolean(readPrefs().recallMode ?? false));
  const [focusMode, setFocusMode] = useState<boolean>(() => Boolean(readPrefs().focusMode ?? false));
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    readPrefs().theme === 'dark' ? 'dark' : 'light'
  );
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) ?? '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [mastered, setMastered] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(MASTERED_KEY) ?? '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [recentPages, setRecentPages] = useState<RecentPage[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [notes, setNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(NOTES_KEY) ?? '{}');
      return saved && typeof saved === 'object' ? saved : {};
    } catch {
      return {};
    }
  });

  const [sandboxOverlays, setSandboxOverlays] = useState<OverlayPack[]>(() => loadSandboxOverlays());
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const bundledOverlays = loadBundledOverlays();

  const allOverlays = useMemo(() => {
    const seen = new Set<string>();
    const merged: OverlayPack[] = [];
    for (const p of [...bundledOverlays, ...sandboxOverlays]) {
      if (!seen.has(p.packId)) {
        seen.add(p.packId);
        merged.push(p);
      }
    }
    return merged;
  }, [bundledOverlays, sandboxOverlays]);

  const data = useMemo(() => buildDocsData(allOverlays), [allOverlays]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(
      PREFS_KEY,
      JSON.stringify({ furiganaMode, showRomaji, recallMode, focusMode, theme })
    );
  }, [furiganaMode, showRomaji, recallMode, focusMode, theme]);

  useEffect(() => {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem(MASTERED_KEY, JSON.stringify(mastered));
  }, [mastered]);

  useEffect(() => {
    localStorage.setItem(RECENT_KEY, JSON.stringify(recentPages));
  }, [recentPages]);

  useEffect(() => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    const onHashChange = () => {
      const next = hashToRoute(window.location.hash);
      if (next) setRoute(next);
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
        return;
      }
      if (inInput || searchOpen || peekTarget || e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === '/') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        setRecallMode((v) => !v);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setFocusMode((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, mobileMenuOpen, peekTarget]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  const recordRecent = useCallback(
    (next: ActiveRoute) => {
      let item: RecentPage | null = null;
      if (next.section === 'kana') {
        item = { key: 'kana', label: 'Hiragana & Katakana', sublabel: 'Tabel aksara dasar', route: next };
      } else if (next.section === 'guides') {
        const g = data.guides.find((x) => x.id === next.id);
        if (g) item = { key: `guide:${g.id}`, label: g.title, sublabel: 'Panduan', route: next };
      } else if (next.section === 'grammar') {
        const g = data.grammar.find((x) => x.id === next.id);
        if (g) item = { key: `grammar:${g.id}`, label: g.pattern, sublabel: g.titleId, route: next };
      } else if (next.section === 'pitfalls') {
        const p = data.pitfalls.find((x) => x.id === next.id);
        if (p) item = { key: `pitfall:${p.id}`, label: p.shortTitle ?? p.title, sublabel: 'Perbandingan', route: next };
      } else if (next.section === 'reading') {
        const r = data.readings.find((x) => x.id === next.id) ?? data.readings[0];
        item = { key: 'reading', label: r ? r.title : 'Bacaan (Dokkai)', sublabel: 'Bacaan N5–N3', route: next };
      } else if (next.section === 'spoken') {
        item = { key: 'spoken', label: 'Bahasa Lisan', sublabel: 'Kontraksi & partikel akhir', route: next };
      } else if (next.section === 'kanji') {
        item = { key: 'kanji', label: 'Kanji per Komponen', sublabel: 'Graf radikal', route: next };
      } else if (next.section === 'vocab') {
        item = { key: 'vocab', label: 'Kosakata', sublabel: 'Kelompok makna', route: next };
      }

      if (!item) return;
      setRecentPages((prev) => [item!, ...prev.filter((x) => x.key !== item!.key)].slice(0, 5));
    },
    [data]
  );

  const navigate = useCallback(
    (next: ActiveRoute, keepTunnel = false) => {
      setRoute(next);
      if (!keepTunnel) {
        setActiveTunnelId((cur) => {
          if (!cur) return null;
          const tunnel = MICRO_TUNNELS.find((t) => t.id === cur);
          return tunnel?.steps.some((s) => sameRoute(s.route, next)) ? cur : null;
        });
      }
      const targetHash = routeToHash(next);
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      recordRecent(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [recordRecent]
  );

  const startTunnel = useCallback(
    (tunnelId: string) => {
      const tunnel = MICRO_TUNNELS.find((t) => t.id === tunnelId);
      if (!tunnel || tunnel.steps.length === 0) return;
      setActiveTunnelId(tunnelId);
      navigate(tunnel.steps[0].route, true);
    },
    [navigate]
  );

  const toggleBookmark = (key: string) => {
    setBookmarks((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const toggleMastered = (key: string) => {
    setMastered((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const saveNote = (key: string, value: string) => {
    setNotes((prev) => {
      const next = { ...prev };
      if (value) next[key] = value;
      else delete next[key];
      return next;
    });
  };

  const addSandboxOverlay = (pack: OverlayPack) => {
    const next = [...sandboxOverlays.filter((p) => p.packId !== pack.packId), pack];
    setSandboxOverlays(next);
    saveSandboxOverlays(next);
  };

  const removeSandboxOverlay = (packId: string) => {
    const next = sandboxOverlays.filter((p) => p.packId !== packId);
    setSandboxOverlays(next);
    saveSandboxOverlays(next);
  };

  const restoreBackup = (payload: UserBackupPayload) => {
    setBookmarks(payload.bookmarks);
    if (payload.mastered) setMastered(payload.mastered);
    setNotes(payload.notes);
    setSandboxOverlays(payload.sandboxOverlays);
    saveSandboxOverlays(payload.sandboxOverlays);
  };

  // Active tunnel state & override prev/next pager when inside a tunnel
  const activeTunnel = activeTunnelId
    ? MICRO_TUNNELS.find((t) => t.id === activeTunnelId) ?? null
    : null;
  const tunnelStepIdx = activeTunnel
    ? activeTunnel.steps.findIndex((s) => sameRoute(s.route, route))
    : -1;
  const tunnelPrev: PagerLink | undefined =
    activeTunnel && tunnelStepIdx > 0
      ? {
          label: activeTunnel.steps[tunnelStepIdx - 1].label,
          route: activeTunnel.steps[tunnelStepIdx - 1].route,
        }
      : undefined;
  const tunnelNext: PagerLink | undefined =
    activeTunnel && tunnelStepIdx >= 0 && tunnelStepIdx < activeTunnel.steps.length - 1
      ? {
          label: activeTunnel.steps[tunnelStepIdx + 1].label,
          route: activeTunnel.steps[tunnelStepIdx + 1].route,
        }
      : undefined;

  const shared = {
    data,
    furiganaMode,
    showRomaji,
    recallMode,
    onNavigate: navigate,
    onStartTunnel: startTunnel,
    bookmarks,
    onToggleBookmark: toggleBookmark,
    mastered,
    onToggleMastered: toggleMastered,
    recentPages,
  };

  let mainNode = <OverviewView {...shared} />;
  let tocItems: Array<{ id: string; label: string }> = [];
  let metaLevel: string | undefined;
  let metaPareto: string | undefined;
  let metaBindings: SourceBinding[] | undefined;

  if (route.section === 'kana') {
    const firstGuide = data.guides[0];
    mainNode = (
      <KanaView
        recallMode={recallMode}
        isMastered={mastered.includes('kana')}
        onToggleMastered={() => toggleMastered('kana')}
        note={notes['kana'] ?? ''}
        onSaveNote={(val) => saveNote('kana', val)}
        next={
          activeTunnel
            ? tunnelNext
            : firstGuide
              ? { label: firstGuide.title, route: { section: 'guides', id: firstGuide.id } }
              : undefined
        }
        onNavigate={navigate}
      />
    );
    tocItems = [
      { id: 'gojuon', label: '1. Tabel Dasar (Gojuon)' },
      { id: 'dakuten', label: '2. Dakuten & Handakuten' },
      { id: 'youon', label: '3. Kombinasi Youon' },
      { id: 'sound-rules', label: '4. Aturan Bunyi Penting' },
      { id: 'confusables', label: '5. Huruf Sering Tertukar' },
      { id: 'extended-katakana', label: '6. Katakana Serapan Asing' },
      { id: 'mora-pitch', label: '7. Ritme Mora & Pitch' },
      { id: 'quick-check', label: '8. Cek Huruf Mirip' },
    ];
    metaLevel = 'N5';
  } else if (route.section === 'guides') {
    const idx = Math.max(0, data.guides.findIndex((g) => g.id === route.id));
    const entry = data.guides[idx] ?? data.guides[0];
    const defaultPrev: PagerLink | undefined = idx > 0
      ? { label: data.guides[idx - 1].title, route: { section: 'guides', id: data.guides[idx - 1].id } }
      : { label: 'Hiragana & Katakana', route: { section: 'kana' } };
    const defaultNext: PagerLink | undefined = idx < data.guides.length - 1
      ? { label: data.guides[idx + 1].title, route: { section: 'guides', id: data.guides[idx + 1].id } }
      : data.pitfalls[0]
        ? { label: data.pitfalls[0].shortTitle ?? data.pitfalls[0].title, route: { section: 'pitfalls', id: data.pitfalls[0].id } }
        : undefined;
    const noteKey = `guide:${entry.id}`;
    mainNode = (
      <GuideView
        entry={entry}
        furiganaMode={furiganaMode}
        showRomaji={showRomaji}
        isMastered={mastered.includes(noteKey)}
        onToggleMastered={() => toggleMastered(noteKey)}
        note={notes[noteKey] ?? ''}
        onSaveNote={(val) => saveNote(noteKey, val)}
        prev={activeTunnel ? tunnelPrev : defaultPrev}
        next={activeTunnel ? tunnelNext : defaultNext}
        onNavigate={navigate}
      />
    );
    tocItems = entry.sections.map((s) => ({ id: s.id, label: s.heading }));
    metaLevel = entry.levelScope;
    metaBindings = entry.sourceBindings;
  } else if (route.section === 'grammar') {
    const idx = Math.max(0, data.grammar.findIndex((g) => g.id === route.id));
    const entry = data.grammar[idx] ?? data.grammar[0];
    const bmKey = `grammar:${entry.id}`;
    const defaultPrev: PagerLink | undefined = idx > 0
      ? { label: data.grammar[idx - 1].sidebarLabel ?? data.grammar[idx - 1].pattern, route: { section: 'grammar', id: data.grammar[idx - 1].id } }
      : undefined;
    const defaultNext: PagerLink | undefined = idx < data.grammar.length - 1
      ? { label: data.grammar[idx + 1].sidebarLabel ?? data.grammar[idx + 1].pattern, route: { section: 'grammar', id: data.grammar[idx + 1].id } }
      : undefined;
    mainNode = (
      <GrammarView
        entry={entry}
        data={data}
        furiganaMode={furiganaMode}
        showRomaji={showRomaji}
        recallMode={recallMode}
        onNavigate={navigate}
        onPeek={setPeekTarget}
        isBookmarked={bookmarks.includes(bmKey)}
        onToggleBookmark={() => toggleBookmark(bmKey)}
        isMastered={mastered.includes(bmKey)}
        onToggleMastered={() => toggleMastered(bmKey)}
        note={notes[bmKey] ?? ''}
        onSaveNote={(val) => saveNote(bmKey, val)}
        prev={activeTunnel ? tunnelPrev : defaultPrev}
        next={activeTunnel ? tunnelNext : defaultNext}
      />
    );
    tocItems = [
      { id: 'syntax', label: 'Bentuk' },
      { id: 'core-logic', label: 'Aturan Pemakaian' },
      { id: 'examples', label: 'Contoh' },
      ...(entry.illegalTraps?.length ? [{ id: 'traps', label: 'Batas (✗ vs ✓)' }] : []),
      ...(entry.miniDiff?.length ? [{ id: 'minidiff', label: 'Beda Cepat' }] : []),
      ...(entry.nuances.length > 0 ? [{ id: 'nuances', label: 'Catatan & Pengecualian' }] : []),
      ...(entry.quickChecks?.length ? [{ id: 'quick-check', label: 'Latihan Insting' }] : []),
      ...(entry.compareWith?.length ? [{ id: 'compare', label: 'Terkait' }] : []),
    ];
    metaLevel = entry.level;
    metaPareto = entry.pareto;
    metaBindings = entry.sourceBindings;
  } else if (route.section === 'pitfalls') {
    const idx = Math.max(0, data.pitfalls.findIndex((p) => p.id === route.id));
    const entry = data.pitfalls[idx] ?? data.pitfalls[0];
    const bmKey = `pitfall:${entry.id}`;
    const defaultPrev: PagerLink | undefined = idx > 0
      ? {
          label: data.pitfalls[idx - 1].shortTitle ?? data.pitfalls[idx - 1].title,
          route: { section: 'pitfalls', id: data.pitfalls[idx - 1].id },
        }
      : undefined;
    const defaultNext: PagerLink | undefined = idx < data.pitfalls.length - 1
      ? {
          label: data.pitfalls[idx + 1].shortTitle ?? data.pitfalls[idx + 1].title,
          route: { section: 'pitfalls', id: data.pitfalls[idx + 1].id },
        }
      : undefined;
    mainNode = (
      <PitfallView
        entry={entry}
        data={data}
        furiganaMode={furiganaMode}
        showRomaji={showRomaji}
        recallMode={recallMode}
        onNavigate={navigate}
        isBookmarked={bookmarks.includes(bmKey)}
        onToggleBookmark={() => toggleBookmark(bmKey)}
        isMastered={mastered.includes(bmKey)}
        onToggleMastered={() => toggleMastered(bmKey)}
        note={notes[bmKey] ?? ''}
        onSaveNote={(val) => saveNote(bmKey, val)}
        prev={activeTunnel ? tunnelPrev : defaultPrev}
        next={activeTunnel ? tunnelNext : defaultNext}
      />
    );
    tocItems = [
      { id: 'comparison', label: 'Perbandingan' },
      { id: 'matrix', label: 'Tabel Keputusan' },
      ...(entry.quickChecks?.length ? [{ id: 'quick-check', label: 'Cek Insting Cepat' }] : []),
      { id: 'examples', label: 'Contoh' },
    ];
    metaLevel = entry.level;
    metaPareto = entry.pareto;
    metaBindings = entry.sourceBindings;
  } else if (route.section === 'reading') {
    const rIdx = Math.max(
      0,
      route.id ? data.readings.findIndex((r) => r.id === route.id) : 0
    );
    const defaultReadingPrev: PagerLink | undefined =
      rIdx > 0
        ? { label: data.readings[rIdx - 1].title, route: { section: 'reading', id: data.readings[rIdx - 1].id } }
        : undefined;
    const defaultReadingNext: PagerLink | undefined =
      rIdx < data.readings.length - 1
        ? { label: data.readings[rIdx + 1].title, route: { section: 'reading', id: data.readings[rIdx + 1].id } }
        : undefined;
    mainNode = (
      <ReadingView
        key={route.id ?? 'reading-default'}
        data={data}
        furiganaMode={furiganaMode}
        showRomaji={showRomaji}
        recallMode={recallMode}
        initialId={route.id}
        onNavigate={navigate}
        onPeek={setPeekTarget}
        mastered={mastered}
        onToggleMastered={toggleMastered}
        notes={notes}
        onSaveNote={saveNote}
        prev={activeTunnel ? tunnelPrev : defaultReadingPrev}
        next={activeTunnel ? tunnelNext : defaultReadingNext}
      />
    );
    metaLevel = 'N5–N3';
    metaBindings = [
      { slotId: 'original-docs', status: 'active' as const },
      { slotId: 'dijg', ref: 'DIJG · [30], [55], p. 349', status: 'active' as const },
      { slotId: 'skm-n3-reading', status: 'slot-ready' as const },
    ];
  } else if (route.section === 'spoken') {
    mainNode = <SpokenView {...shared} />;
    metaLevel = 'N5–N3';
    metaBindings = [
      { slotId: 'original-docs', status: 'active' as const },
      { slotId: 'dijg', ref: 'DIJG · [46] Conversational Strategies', status: 'active' as const },
    ];
  } else if (route.section === 'kanji') {
    mainNode = (
      <KanjiGraphView
        data={data}
        initialChar={route.char}
        showRomaji={showRomaji}
        recallMode={recallMode}
        mastered={mastered}
        onToggleMastered={toggleMastered}
      />
    );
    metaLevel = 'N5–N3';
    metaBindings = [
      { slotId: 'kanjidic-open', status: 'active' as const },
      { slotId: 'klc', status: 'slot-ready' as const },
    ];
  } else if (route.section === 'vocab') {
    mainNode = (
      <VocabView
        data={data}
        furiganaMode={furiganaMode}
        showRomaji={showRomaji}
        recallMode={recallMode}
        initialClusterId={route.clusterId}
        mastered={mastered}
        onToggleMastered={toggleMastered}
      />
    );
    metaLevel = 'N5–N3';
    metaBindings = [{ slotId: 'jmdict-open', status: 'active' as const }];
  } else if (route.section === 'sources') {
    mainNode = (
      <SourceInspector
        data={data}
        bundledOverlays={bundledOverlays}
        sandboxOverlays={sandboxOverlays}
        onAddSandboxOverlay={addSandboxOverlay}
        onRemoveSandboxOverlay={removeSandboxOverlay}
        onNavigate={navigate}
        bookmarks={bookmarks}
        mastered={mastered}
        notes={notes}
        onRestoreBackup={restoreBackup}
      />
    );
  }

  const hasRightRail =
    tocItems.length > 0 ||
    Boolean(metaLevel) ||
    Boolean(metaBindings?.some((b) => b.slotId !== 'original-docs'));

  return (
    <div className="app-shell">
      <Topbar
        furiganaMode={furiganaMode}
        onFuriganaChange={setFuriganaMode}
        showRomaji={showRomaji}
        onToggleRomaji={() => setShowRomaji((v) => !v)}
        recallMode={recallMode}
        onToggleRecall={() => setRecallMode((v) => !v)}
        focusMode={focusMode}
        onToggleFocus={() => setFocusMode((v) => !v)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onOpenSearch={() => setSearchOpen(true)}
        onGoHome={() => navigate({ section: 'overview' })}
        onOpenMenu={() => setMobileMenuOpen((v) => !v)}
      />

      <div className={`docs-body${focusMode ? ' is-focus' : ''}${!hasRightRail ? ' has-no-rail' : ''}`}>
        <Sidebar
          data={data}
          route={route}
          onNavigate={navigate}
          levelFilter={levelFilter}
          onLevelFilterChange={setLevelFilter}
          bookmarks={bookmarks}
          mastered={mastered}
          isOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="docs-main">
          {activeTunnel && tunnelStepIdx >= 0 && (
            <div className="tunnel-bar" role="region" aria-label="Jalur baca aktif">
              <div className="tunnel-bar-left">
                <span className="tunnel-bar-title">{activeTunnel.title}</span>
                <span className="mono tunnel-bar-step">
                  Langkah {tunnelStepIdx + 1}/{activeTunnel.steps.length}
                </span>
              </div>
              <button
                type="button"
                className="text-action"
                onClick={() => setActiveTunnelId(null)}
              >
                keluar jalur
              </button>
            </div>
          )}
          <Suspense fallback={null}>{mainNode}</Suspense>
        </main>

        {hasRightRail && (
          <RightRail
            tocItems={tocItems}
            level={metaLevel}
            pareto={metaPareto}
            bindings={metaBindings}
            onOpenSources={() => navigate({ section: 'sources' })}
          />
        )}
      </div>

      {searchOpen && (
        <Suspense fallback={null}>
          <SearchModal
            isOpen
            onClose={() => setSearchOpen(false)}
            index={data.searchIndex}
            onNavigate={navigate}
          />
        </Suspense>
      )}

      <PeekDrawer
        target={peekTarget}
        data={data}
        furiganaMode={furiganaMode}
        onClose={() => setPeekTarget(null)}
        onOpenFull={(nextRoute) => navigate(nextRoute)}
      />
    </div>
  );
}
