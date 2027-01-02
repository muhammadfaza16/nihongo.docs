import { GRAMMAR_CATEGORIES, GRAMMAR_ENTRIES } from './grammar';
import { GUIDES } from './guides';
import { KANJI_COMPONENTS, KANJI_ENTRIES } from './kanji';
import { PITFALLS } from './pitfalls';
import { READING_PASSAGES } from './reading';
import { stripRuby } from './rubyParser';
import type {
  GrammarEntry,
  GuideEntry,
  KanjiEntry,
  OverlayAnnotation,
  OverlayPack,
  PitfallEntry,
  ReadingPassage,
  SearchDocument,
  SourceSlotId,
  VocabCluster,
} from './schema';
import { SOURCE_SLOTS } from './sourceSlots';
import { SPOKEN_CONTRACTIONS } from './spoken';
import { VOCAB_CLUSTERS } from './vocab';

export interface MergedDocsData {
  guides: GuideEntry[];
  grammar: GrammarEntry[];
  pitfalls: PitfallEntry[];
  readings: ReadingPassage[];
  spoken: typeof SPOKEN_CONTRACTIONS;
  kanji: KanjiEntry[];
  vocabClusters: VocabCluster[];
  searchIndex: SearchDocument[];
  slotStats: Array<{
    slotId: SourceSlotId;
    mappedCount: number;
    patchedCount: number;
    checklistCount: number;
  }>;
}

/**
 * Pure merge pipeline: combines built-in content with zero or more OverlayPacks
 * without mutating source constants.
 */
export function buildDocsData(overlays: OverlayPack[]): MergedDocsData {
  const guides: GuideEntry[] = GUIDES.map((g) => ({
    ...g,
    sourceBindings: [...g.sourceBindings],
    overlayNotes: [],
  }));

  const grammar: GrammarEntry[] = GRAMMAR_ENTRIES.map((g) => ({
    ...g,
    examples: [...g.examples],
    sourceBindings: [...g.sourceBindings],
    overlayNotes: [],
  }));

  const pitfalls: PitfallEntry[] = PITFALLS.map((p) => ({
    ...p,
    examples: [...p.examples],
    sourceBindings: [...p.sourceBindings],
    overlayNotes: [],
  }));

  const kanji: KanjiEntry[] = KANJI_ENTRIES.map((k) => ({
    ...k,
    compounds: [...k.compounds],
    sourceBindings: [...k.sourceBindings],
  }));

  const vocabClusters: VocabCluster[] = VOCAB_CLUSTERS.map((c) => ({
    ...c,
    items: [...c.items],
    sourceBindings: [...c.sourceBindings],
  }));

  const slotPatchedCounts = new Map<SourceSlotId, number>();
  const slotChecklistCounts = new Map<SourceSlotId, number>();

  // Pass 1: register checklists and add all new entries/clusters across packs first
  for (const pack of overlays) {
    if (pack.syllabusChecklist?.length) {
      slotChecklistCounts.set(
        pack.slotId,
        (slotChecklistCounts.get(pack.slotId) ?? 0) + pack.syllabusChecklist.length
      );
    }

    if (pack.newGrammarEntries?.length) {
      for (const entry of pack.newGrammarEntries) {
        if (!grammar.some((existing) => existing.id === entry.id)) {
          grammar.push({
            ...entry,
            examples: [...entry.examples],
            sourceBindings: [...entry.sourceBindings],
            overlayNotes: [],
          });
          slotPatchedCounts.set(pack.slotId, (slotPatchedCounts.get(pack.slotId) ?? 0) + 1);
        }
      }
    }

    if (pack.newVocabClusters?.length) {
      for (const cluster of pack.newVocabClusters) {
        if (!vocabClusters.some((existing) => existing.id === cluster.id)) {
          vocabClusters.push({
            ...cluster,
            items: [...cluster.items],
            sourceBindings: [...cluster.sourceBindings],
          });
          slotPatchedCounts.set(pack.slotId, (slotPatchedCounts.get(pack.slotId) ?? 0) + 1);
        }
      }
    }
  }

  // Pass 2: apply cross-pack patches (so DBJG/DIJG can patch entries added by SKM N3, regardless of filename order)
  for (const pack of overlays) {
    if (pack.kanjiPatches?.length) {
      for (const kPatch of pack.kanjiPatches) {
        const target = kanji.find((k) => k.char === kPatch.char);
        if (!target) continue;
        if (kPatch.klcOrder) target.klcSlot = kPatch.klcOrder;
        if (kPatch.structureNote) target.structureNote = kPatch.structureNote;
        if (kPatch.extraCompounds?.length) target.compounds.push(...kPatch.extraCompounds);
        slotPatchedCounts.set(pack.slotId, (slotPatchedCounts.get(pack.slotId) ?? 0) + 1);
      }
    }

    if (pack.patches?.length) {
      for (const patch of pack.patches) {
        const annotation: OverlayAnnotation | null = patch.note
          ? {
              packId: pack.packId,
              packName: pack.name,
              slotId: pack.slotId,
              ref: patch.ref,
              note: patch.note,
            }
          : null;

        if (patch.targetType === 'grammar') {
          const entry = grammar.find((g) => g.id === patch.targetId);
          if (!entry) continue;
          if (annotation) entry.overlayNotes?.push(annotation);
          if (patch.ref) {
            const binding = entry.sourceBindings.find((b) => b.slotId === pack.slotId);
            if (binding) {
              binding.ref = patch.ref;
              binding.status = 'active';
            } else {
              entry.sourceBindings.push({ slotId: pack.slotId, ref: patch.ref, status: 'active' });
            }
          }
          if (patch.additionalExamples?.length) {
            for (const ex of patch.additionalExamples) {
              entry.examples.push({ ...ex, source: ex.source ?? `overlay:${pack.packId}` });
            }
          }
          slotPatchedCounts.set(pack.slotId, (slotPatchedCounts.get(pack.slotId) ?? 0) + 1);
        } else if (patch.targetType === 'pitfall') {
          const entry = pitfalls.find((p) => p.id === patch.targetId);
          if (!entry) continue;
          if (annotation) entry.overlayNotes?.push(annotation);
          if (patch.ref) {
            const binding = entry.sourceBindings.find((b) => b.slotId === pack.slotId);
            if (binding) {
              binding.ref = patch.ref;
              binding.status = 'active';
            } else {
              entry.sourceBindings.push({ slotId: pack.slotId, ref: patch.ref, status: 'active' });
            }
          }
          if (patch.additionalExamples?.length) {
            for (const ex of patch.additionalExamples) {
              entry.examples.push({ ...ex, source: ex.source ?? `overlay:${pack.packId}` });
            }
          }
          slotPatchedCounts.set(pack.slotId, (slotPatchedCounts.get(pack.slotId) ?? 0) + 1);
        } else if (patch.targetType === 'guide') {
          const entry = guides.find((g) => g.id === patch.targetId);
          if (!entry) continue;
          if (annotation) entry.overlayNotes?.push(annotation);
          if (patch.ref) {
            const binding = entry.sourceBindings.find((b) => b.slotId === pack.slotId);
            if (binding) {
              binding.ref = patch.ref;
              binding.status = 'active';
            } else {
              entry.sourceBindings.push({ slotId: pack.slotId, ref: patch.ref, status: 'active' });
            }
          }
          slotPatchedCounts.set(pack.slotId, (slotPatchedCounts.get(pack.slotId) ?? 0) + 1);
        }
      }
    }
  }

  // Count how many entries carry each source slot mapping
  const slotMappedCounts = new Map<SourceSlotId, number>();
  const bump = (slotId: SourceSlotId) => {
    slotMappedCounts.set(slotId, (slotMappedCounts.get(slotId) ?? 0) + 1);
  };
  for (const g of guides) g.sourceBindings.forEach((b) => bump(b.slotId));
  for (const g of grammar) g.sourceBindings.forEach((b) => bump(b.slotId));
  for (const p of pitfalls) p.sourceBindings.forEach((b) => bump(b.slotId));
  for (const r of READING_PASSAGES) r.sourceBindings.forEach((b) => bump(b.slotId));
  for (const k of kanji) k.sourceBindings.forEach((b) => bump(b.slotId));
  for (const v of vocabClusters) v.sourceBindings.forEach((b) => bump(b.slotId));
  for (const s of SPOKEN_CONTRACTIONS) bump(s.sourceSlot);

  const slotStats = SOURCE_SLOTS.map((slot) => ({
    slotId: slot.id,
    mappedCount: slotMappedCounts.get(slot.id) ?? 0,
    patchedCount: slotPatchedCounts.get(slot.id) ?? 0,
    checklistCount: slotChecklistCounts.get(slot.id) ?? 0,
  }));

  // Build search index across every document type
  const searchIndex: SearchDocument[] = [];

  searchIndex.push({
    id: 'kana:index',
    section: 'kana',
    route: { section: 'kana' },
    title: 'Hiragana & Katakana',
    jp: 'あ・ア',
    reading: 'hiragana katakana kana gojuon',
    subtitle: 'Tabel 46 huruf dasar, dakuten, youon, aturan bunyi (っ/ー), dan huruf yang sering tertukar.',
    level: 'N5',
    badge: 'Guide',
    keywords: ['kana', 'hiragana', 'katakana', 'gojuon', 'dakuten', 'handakuten', 'youon', 'sokuon', 'シ', 'ツ', 'ソ', 'ン'],
  });

  for (const g of guides) {
    searchIndex.push({
      id: `guide:${g.id}`,
      section: 'guides',
      route: { section: 'guides', id: g.id },
      title: g.title,
      subtitle: g.summary,
      level: g.levelScope,
      badge: 'Guide',
      keywords: [
        g.id,
        ...g.sourceBindings.map((b) => b.slotId),
        ...g.sections.map((s) => s.heading),
        ...(g.id === 'core-tables'
          ? ['こそあど', 'kosoado', 'counter', 'いっぽん', 'ついたち', '万', 'いちまん', 'uchi', 'soto', '父', 'お父さん', '日付', '曜日', 'なに', 'なん']
          : []),
      ],
    });
  }

  for (const g of grammar) {
    searchIndex.push({
      id: `grammar:${g.id}`,
      section: 'grammar',
      route: { section: 'grammar', id: g.id },
      title: g.titleId,
      jp: g.pattern,
      reading: g.romaji,
      subtitle: g.summary,
      level: g.level,
      badge: g.pareto === 'core' ? 'Core' : 'Grammar',
      keywords: [
        g.id,
        g.pattern,
        g.romaji,
        g.category,
        ...g.tags,
        ...g.sourceBindings.map((b) => b.slotId),
      ],
    });
  }

  for (const p of pitfalls) {
    searchIndex.push({
      id: `pitfall:${p.id}`,
      section: 'pitfalls',
      route: { section: 'pitfalls', id: p.id },
      title: p.title,
      jp: p.title,
      subtitle: p.subtitle,
      level: p.level,
      badge: 'Diff',
      keywords: [p.id, p.mentalRule, ...p.sourceBindings.map((b) => b.slotId)],
    });
  }

  for (const r of READING_PASSAGES) {
    searchIndex.push({
      id: `reading:${r.id}`,
      section: 'reading',
      route: { section: 'reading', id: r.id },
      title: r.title,
      jp: stripRuby(r.titleJp),
      subtitle: r.summary,
      level: r.level,
      badge: 'Bacaan',
      keywords: [r.id, r.topic, 'dokkai', 'bacaan', 'reading'],
    });
  }

  for (const s of SPOKEN_CONTRACTIONS) {
    searchIndex.push({
      id: `spoken:${s.id}`,
      section: 'spoken',
      route: { section: 'spoken' },
      title: `${s.spoken} (← ${s.formal})`,
      jp: s.spoken,
      reading: s.formal,
      subtitle: s.nuance,
      level: s.level,
      badge: 'Lisan',
      keywords: ['spoken', 'casual', 'lisan', s.id, s.spoken, s.formal, stripRuby(s.exampleJp)],
    });
  }

  for (const k of kanji) {
    searchIndex.push({
      id: `kanji:${k.char}`,
      section: 'kanji',
      route: { section: 'kanji', char: k.char },
      title: `${k.char}, ${k.meaningId}`,
      jp: k.char,
      reading: [...k.onyomi, ...k.kunyomi].join(' '),
      subtitle: `Komponen: ${k.components.join(' · ')} · ${k.compounds.map((c) => c.word).join(', ')}`,
      level: k.level,
      badge: 'Kanji',
      keywords: [k.char, k.meaningId, ...k.components, ...k.onyomi, ...k.kunyomi, 'klc', k.klcSlot ?? ''],
    });
  }

  for (const c of vocabClusters) {
    for (const item of c.items) {
      searchIndex.push({
        id: `vocab:${item.id}`,
        section: 'vocab',
        route: { section: 'vocab', clusterId: c.id },
        title: `${stripRuby(item.wordJp)}, ${item.meaningId}`,
        jp: stripRuby(item.wordJp),
        reading: item.reading,
        subtitle: c.title,
        level: item.level,
        badge: 'Vocab',
        keywords: [stripRuby(item.wordJp), item.reading, item.meaningId, c.id, 'jmdict'],
      });
    }
  }

  searchIndex.push({
    id: 'sources:index',
    section: 'sources',
    route: { section: 'sources' },
    title: 'Sources & Overlay Slots',
    subtitle: 'Status open-data, slot buku komersial (DBJG, DIJG, SKM N3, KLC, Tango), dan sandbox JSON overlay.',
    badge: 'System',
    keywords: ['sources', 'overlay', 'dbjg', 'dijg', 'skm', 'klc', 'tango', 'jmdict', 'kanjidic', 'tatoeba'],
  });

  for (const doc of searchIndex) {
    doc.haystack = [doc.title, doc.jp ?? '', doc.reading ?? '', doc.subtitle, doc.level ?? '', ...doc.keywords]
      .join(' ')
      .toLowerCase();
  }

  return {
    guides,
    grammar,
    pitfalls,
    readings: READING_PASSAGES,
    spoken: SPOKEN_CONTRACTIONS,
    kanji,
    vocabClusters,
    searchIndex,
    slotStats,
  };
}

export { GRAMMAR_CATEGORIES, KANJI_COMPONENTS, SOURCE_SLOTS };
