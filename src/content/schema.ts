export type JLPTLevel = 'N5' | 'N4' | 'N3';
export type ExtendedLevel = JLPTLevel | 'N2' | 'N1';
export type ParetoTier = 'core' | 'high-yield' | 'reference';
export type FuriganaMode = 'all' | 'above-n5' | 'above-n4' | 'hover' | 'off';
export type Register = 'plain' | 'polite' | 'casual' | 'formal' | 'written';

export type DocSection =
  | 'overview'
  | 'kana'
  | 'guides'
  | 'grammar'
  | 'pitfalls'
  | 'reading'
  | 'spoken'
  | 'kanji'
  | 'vocab'
  | 'sources';

export type SourceSlotId =
  | 'original-docs'
  | 'jmdict-open'
  | 'kanjidic-open'
  | 'tatoeba-open'
  | 'dbjg'
  | 'dijg'
  | 'skm-n3-grammar'
  | 'skm-n3-reading'
  | 'klc';

export interface SourceBinding {
  slotId: SourceSlotId;
  /** Expected topic/entry key inside the external source (e.g., "wa-vs-ga", "ch03-wake-da"). */
  expectedKey?: string;
  /** Optional chapter/page reference once user provides the source file. */
  ref?: string;
  /** Whether the binding is already populated with file-derived notes or still awaiting source. */
  status: 'active' | 'slot-ready';
}

export interface GlossToken {
  surface: string;
  reading?: string;
  gloss: string;
  role?: string;
}

export interface ExampleSentence {
  id: string;
  /** Inline ruby syntax: 漢字[かんじ|N5], optional |level controls progressive furigana hiding. */
  jp: string;
  /** Optional romaji, hidden by default across the entire UI unless user explicitly toggles Romaji ON. */
  romaji?: string;
  idTranslation: string;
  register: Register;
  note?: string;
  breakdown?: GlossToken[];
  /** Which pack/source contributed this example (e.g. "original-docs", "overlay:skm-n3-ch1"). */
  source?: string;
}

export interface NuancePoint {
  title: string;
  body: string;
  /** Optional inline Japanese example using ruby syntax. */
  exampleJp?: string;
  exampleId?: string;
}

export type GrammarCategory =
  | 'particles'
  | 'aspect-time'
  | 'deontic-ability'
  | 'logic-clauses'
  | 'epistemic-quote'
  | 'voice-keigo';

export interface FormationRow {
  type: string;
  rule: string;
}

export interface IllegalTrap {
  wrong: string;
  right: string;
  why: string;
}

export interface MiniDiffItem {
  pattern: string;
  targetId?: string;
  targetKind?: 'grammar' | 'pitfall';
  diff: string;
}

export interface GrammarEntry {
  id: string;
  pattern: string;
  /** Display pattern with ruby syntax for headings/cards. */
  patternRuby: string;
  /** Optional compact sidebar label so long patterns never truncate. */
  sidebarLabel?: string;
  romaji: string;
  titleId: string;
  level: JLPTLevel;
  pareto: ParetoTier;
  category: GrammarCategory;
  /** Usage restriction from DBJG/DIJG: <s> spoken-only, <w> written/formal-only. */
  registerScope?: 'neutral' | 'spoken' | 'written';
  summary: string;
  /** Mono code-like syntax signature, e.g. "[Verb辞書形 / Nounの] + わけだ" */
  signature: string[];
  /** Compact 4-predicate attachment table (V / い-Adj / な-Adj / N) milked from DBJG/DIJG. */
  formationTable?: FormationRow[];
  coreLogic: string[];
  /** High-retention ✗ wrong vs ✓ right grammatical boundaries from DBJG/DIJG/SKM. */
  illegalTraps?: IllegalTrap[];
  /** Inline 1-line comparison vs near-synonyms ([Related Expressions]). */
  miniDiff?: MiniDiffItem[];
  /** Prerequisite-based curriculum order (1..N from zero to N3). */
  studyOrder?: number;
  /** Optional zero-guilt diagnostic & audio-first checks (collapsed by default on grammar pages). */
  quickChecks?: ContrastCheck[];
  nuances: NuancePoint[];
  compareWith?: Array<{ targetId: string; kind: 'pitfall' | 'grammar'; reason: string }>;
  examples: ExampleSentence[];
  tags: string[];
  sourceBindings: SourceBinding[];
  /** Filled dynamically when an overlay pack enriches this entry. */
  overlayNotes?: OverlayAnnotation[];
}

export interface PitfallComparisonColumn {
  label: string;
  patternJp: string;
  level: JLPTLevel;
  coreQuestion: string;
  useWhen: string[];
  avoidWhen: string[];
  quickExampleJp: string;
  quickExampleId: string;
}

export interface ContrastCheck {
  promptJp: string;
  promptId: string;
  /** Optional spoken Japanese audio prompt; when present, hides transcript until answered/peeked (Choukai mode). */
  audioJp?: string;
  options: string[];
  answerIndex: number;
  why: string;
}

export interface PitfallEntry {
  id: string;
  title: string;
  shortTitle?: string;
  subtitle: string;
  level: JLPTLevel;
  pareto: ParetoTier;
  summary: string;
  mentalRule: string;
  columns: PitfallComparisonColumn[];
  decisionMatrix: {
    headers: string[];
    rows: string[][];
  };
  /** Optional zero-guilt diagnostic minimal-pair checks (no score/streak). */
  quickChecks?: ContrastCheck[];
  examples: ExampleSentence[];
  relatedGrammarIds: string[];
  sourceBindings: SourceBinding[];
  overlayNotes?: OverlayAnnotation[];
}

export interface GuideBlock {
  type: 'paragraph' | 'callout' | 'list' | 'table' | 'code-pattern' | 'conjugation-lab';
  heading?: string;
  tone?: 'info' | 'warn' | 'tip' | 'slot';
  text?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
  codeLines?: Array<{ label: string; jp: string; note?: string }>;
}

export interface GuideSection {
  id: string;
  heading: string;
  blocks: GuideBlock[];
}

export interface GuideEntry {
  id: string;
  title: string;
  subtitle: string;
  order: number;
  levelScope: string;
  category?: 'core' | 'workplace';
  summary: string;
  sections: GuideSection[];
  sourceBindings: SourceBinding[];
  overlayNotes?: OverlayAnnotation[];
}

export interface SpokenContraction {
  id: string;
  spoken: string;
  formal: string;
  level: JLPTLevel;
  category: 'contraction' | 'ending-particle' | 'omission' | 'strategy' | 'dialect';
  nuance: string;
  exampleJp: string;
  exampleFormalJp: string;
  exampleId: string;
  registerNote: string;
  sourceSlot: SourceSlotId;
}

export interface KanjiCompound {
  word: string;
  reading: string;
  meaning: string;
  level: JLPTLevel;
}

export interface KanjiEntry {
  char: string;
  level: JLPTLevel;
  pareto: ParetoTier;
  meaningId: string;
  onyomi: string[];
  kunyomi: string[];
  strokes: number;
  components: string[];
  /** Structural mnemonic focused on logic, not story fluff. */
  structureNote: string;
  compounds: KanjiCompound[];
  /** Placeholder order for future Kodansha Kanji Learner's Course overlay. */
  klcSlot?: string;
  sourceBindings: SourceBinding[];
}

export interface VocabItem {
  id: string;
  wordJp: string;
  reading: string;
  meaningId: string;
  pos: string;
  level: JLPTLevel;
  pareto: ParetoTier;
  exampleJp: string;
  exampleId: string;
  note?: string;
  tangoSlot?: string;
}

export type VocabDomain = 'foundation' | 'workplace' | 'sectors' | 'n3-lexicon';

export interface VocabCluster {
  id: string;
  title: string;
  description: string;
  levelScope: string;
  domain?: VocabDomain;
  items: VocabItem[];
  sourceBindings: SourceBinding[];
}

export interface SourceSlotDefinition {
  id: SourceSlotId;
  name: string;
  authorOrOrg: string;
  kind: 'built-in' | 'open-data' | 'commercial-book';
  licenseNote: string;
  status: 'active' | 'awaiting-file';
  levels: string;
  role: string;
  expectedFormats: string[];
  plugsInto: string[];
  sampleOverlayPatch: string;
}

export interface OverlayAnnotation {
  packId: string;
  packName: string;
  slotId: SourceSlotId;
  ref?: string;
  note: string;
  addedAt?: string;
}

export interface OverlayEntryPatch {
  targetId: string;
  targetType: 'grammar' | 'pitfall' | 'guide';
  ref?: string;
  note?: string;
  additionalExamples?: ExampleSentence[];
}

export interface OverlayKanjiPatch {
  char: string;
  klcOrder?: string;
  structureNote?: string;
  extraCompounds?: KanjiCompound[];
}

export interface OverlayPack {
  /** Unique pack identifier, e.g. "skm-n3-personal-v1". */
  packId: string;
  name: string;
  slotId: SourceSlotId;
  version: string;
  license: 'personal-study' | 'cc-by-sa' | 'original';
  description?: string;
  /** Optional chapter/checklist titles imported from the book's table of contents. */
  syllabusChecklist?: Array<{ id: string; title: string; mappedToId?: string }>;
  /** Patch existing docs pages with refs, nuance annotations, and extra examples. */
  patches?: OverlayEntryPatch[];
  /** Enrich kanji ordering/notes from KLC or custom list. */
  kanjiPatches?: OverlayKanjiPatch[];
  /** Add brand-new grammar entries seamlessly into sidebar & search. */
  newGrammarEntries?: GrammarEntry[];
  /** Add brand-new vocab clusters seamlessly into sidebar & search. */
  newVocabClusters?: VocabCluster[];
}

export interface ReadingGloss {
  word: string;
  reading: string;
  meaning: string;
}

export interface ReadingSentence {
  id: string;
  /** Optional speaker label for situational Kaiwa / Mensetsu dialogs. */
  speaker?: string;
  /** Natural continuous Japanese with inline ruby syntax. */
  jp: string;
  /** Optional clause-chunked version marking relative clauses / main breaks with `[...]` and `／`. */
  chunkedJp?: string;
  romaji?: string;
  idTranslation: string;
  note?: string;
  grammarRefs?: string[];
  /** Clickable per-word glosses so learners don't have to reveal the full sentence translation. */
  vocabGloss?: ReadingGloss[];
}

export type ReadingGenre = 'daily' | 'workplace-doc' | 'kaiwa' | 'essay-n3';

export interface ReadingPassage {
  id: string;
  title: string;
  titleJp: string;
  level: JLPTLevel;
  genre?: ReadingGenre;
  topic: string;
  summary: string;
  readingFocus: string[];
  sentences: ReadingSentence[];
  /** Optional CBT-style reading comprehension checks (JFT-Basic / JLPT format). */
  questions?: ContrastCheck[];
  sourceBindings: SourceBinding[];
}

export type ActiveRoute =
  | { section: 'overview' }
  | { section: 'kana' }
  | { section: 'guides'; id: string }
  | { section: 'grammar'; id: string }
  | { section: 'pitfalls'; id: string }
  | { section: 'reading'; id?: string }
  | { section: 'spoken' }
  | { section: 'kanji'; char?: string }
  | { section: 'vocab'; clusterId?: string }
  | { section: 'sources' };

export interface SearchDocument {
  id: string;
  section: DocSection;
  route: ActiveRoute;
  title: string;
  jp?: string;
  reading?: string;
  subtitle: string;
  level?: string;
  keywords: string[];
  badge?: string;
  /** Precomputed lowercased search string for O(1) per-keystroke filtering. */
  haystack?: string;
}
