export type WordKind = 'godan' | 'ichidan' | 'suru' | 'kuru' | 'i-adj' | 'na-adj';

export interface ConjugationRow {
  name: string;
  jp: string;
  usage: string;
}

export interface ConjugationResult {
  dict: string;
  kind: WordKind;
  kindLabel: string;
  forms: ConjugationRow[];
}

export interface DeconjugationCandidate {
  base: string;
  kindHint: string;
  steps: string[];
}

const GODAN_ROWS: Record<string, { a: string; i: string; e: string; o: string; te: string; ta: string }> = {
  う: { a: 'わ', i: 'い', e: 'え', o: 'お', te: 'って', ta: 'った' },
  つ: { a: 'た', i: 'ち', e: 'て', o: 'と', te: 'って', ta: 'った' },
  る: { a: 'ら', i: 'り', e: 'れ', o: 'ろ', te: 'って', ta: 'った' },
  む: { a: 'ま', i: 'み', e: 'め', o: 'も', te: 'んで', ta: 'んだ' },
  ぶ: { a: 'ば', i: 'び', e: 'べ', o: 'ぼ', te: 'んで', ta: 'んだ' },
  ぬ: { a: 'な', i: 'に', e: 'ね', o: 'の', te: 'んで', ta: 'んだ' },
  く: { a: 'か', i: 'き', e: 'け', o: 'こ', te: 'いて', ta: 'いた' },
  ぐ: { a: 'が', i: 'ぎ', e: 'げ', o: 'ご', te: 'いで', ta: 'いだ' },
  す: { a: 'さ', i: 'し', e: 'せ', o: 'そ', te: 'して', ta: 'した' },
};

const KNOWN_GODAN_IRU_ERU = new Set([
  '帰る', 'かえる', '走る', 'はしる', '入る', 'はいる', '知る', 'しる',
  '切る', 'きる', '要る', 'いる', '減る', 'へる', '喋る', 'しゃべる',
  '滑る', 'すべる', '焦る', 'あせる', '限る', 'かぎる', '握る', 'にぎる',
  '蹴る', 'ける', '参る', 'まいる', '返る', '変える',
]);

const KNOWN_NA_ADJ_I = new Set(['きれい', '綺麗', '嫌い', 'きらい', '有名', 'ゆうめい', '元気', 'げんき', '静か', 'しずか', '便利', 'べんり', '簡単', 'かんたん', '大切', 'たいせつ', '好き', 'すき', '上手', 'じょうず', '下手', 'へた', '大丈夫', 'だいじょうぶ', '暇', 'ひま']);

const E_I_KANA = new Set('いきしちにひみりぎじぢびぴえけせてねへめれげぜでべぺ'.split(''));

export function detectWordKind(raw: string): WordKind {
  const w = raw.trim();
  if (!w) return 'godan';
  if (w === '来る' || w === 'くる') return 'kuru';
  if (w === 'する' || w.endsWith('する')) return 'suru';
  if (KNOWN_NA_ADJ_I.has(w) || w.endsWith('な')) return 'na-adj';
  if (w === 'いい' || w === 'よい' || w === '良い') return 'i-adj';
  if (w.endsWith('い')) return 'i-adj';
  if (KNOWN_GODAN_IRU_ERU.has(w) && w !== '変える') return 'godan';
  const last = w.slice(-1);
  if (last === 'る' && w.length >= 2) {
    const prev = w.slice(-2, -1);
    if (E_I_KANA.has(prev) || ['見る', '寝る', '出る', '着る', '居る', '似る'].includes(w)) {
      return 'ichidan';
    }
    return 'godan';
  }
  if (last in GODAN_ROWS) return 'godan';
  return 'na-adj';
}

export function conjugateWord(raw: string, forcedKind?: WordKind): ConjugationResult | null {
  const clean = raw.trim().replace(/な$/, '');
  if (!clean) return null;
  const kind = forcedKind ?? detectWordKind(raw);

  if (kind === 'kuru') {
    const useKanji = clean === '来る';
    const k = (kanjiForm: string, kana: string) => (useKanji ? `${kanjiForm} (${kana})` : kana);
    return {
      dict: clean,
      kind,
      kindLabel: 'Irregular (カ変)',
      forms: [
        { name: 'Dictionary (Plain)', jp: k('来る', 'くる'), usage: 'Klausa dasar, modifikasi noun' },
        { name: 'Polite (ます)', jp: k('来ます', 'きます'), usage: 'Output sopan akhir kalimat' },
        { name: 'Negative (ない)', jp: k('来ない', 'こない'), usage: 'Bacaan ko-; 〜なければならない' },
        { name: 'Past (た)', jp: k('来た', 'きた'), usage: 'Bacaan ki-; 〜たら, 〜たことがある' },
        { name: 'Te-form (て)', jp: k('来て', 'きて'), usage: 'Bacaan ki-; 〜ている, 〜てください' },
        { name: 'Potential (bisa)', jp: k('来られる', 'こられる'), usage: 'Bacaan ko-' },
        { name: 'Passive (受身)', jp: k('来られる', 'こられる'), usage: 'Bacaan ko-' },
        { name: 'Causative (使役)', jp: k('来させる', 'こさせる'), usage: 'Menyuruh / mengizinkan datang' },
        { name: 'Causative-Passive', jp: k('来させられる', 'こさせられる'), usage: 'Dipaksa / diminta datang' },
        { name: 'Conditional (〜ば)', jp: k('来れば', 'くれば'), usage: 'Syarat logis' },
        { name: 'Volitional', jp: k('来よう', 'こよう'), usage: 'Ajakan / niat (〜ようと思う)' },
        { name: 'Imperative (命令)', jp: k('来い', 'こい'), usage: 'Perintah langsung (kasar/darurat)' },
      ],
    };
  }

  if (kind === 'suru') {
    const prefix = clean.endsWith('する') ? clean.slice(0, -2) : clean;
    return {
      dict: `${prefix}する`,
      kind,
      kindLabel: 'Irregular (サ変 / する)',
      forms: [
        { name: 'Dictionary (Plain)', jp: `${prefix}する`, usage: 'Klausa dasar, modifikasi noun' },
        { name: 'Polite (ます)', jp: `${prefix}します`, usage: 'Output sopan akhir kalimat' },
        { name: 'Negative (ない)', jp: `${prefix}しない`, usage: '〜なければならない, 〜ないで' },
        { name: 'Past (た)', jp: `${prefix}した`, usage: '〜たら, 〜たことがある' },
        { name: 'Te-form (て)', jp: `${prefix}して`, usage: '〜ている, 〜ておく, 〜てしまう' },
        { name: 'Potential (bisa)', jp: `${prefix}できる`, usage: 'Berubah total ke できる' },
        { name: 'Passive (受身)', jp: `${prefix}される`, usage: 'Sangat sering di tulisan formal/teknis' },
        { name: 'Causative (使役)', jp: `${prefix}させる`, usage: '〜させていただけますか' },
        { name: 'Causative-Passive', jp: `${prefix}させられる`, usage: 'Dipaksa melakukan' },
        { name: 'Conditional (〜ば)', jp: `${prefix}すれば`, usage: 'Syarat logis' },
        { name: 'Volitional', jp: `${prefix}しよう`, usage: 'Ajakan / niat' },
        { name: 'Imperative (命令)', jp: `${prefix}しろ / ${prefix}せよ`, usage: 'Perintah langsung / formal tertulis' },
      ],
    };
  }

  if (kind === 'ichidan') {
    const stem = clean.endsWith('る') ? clean.slice(0, -1) : clean;
    return {
      dict: `${stem}る`,
      kind,
      kindLabel: 'Ichidan (一段)',
      forms: [
        { name: 'Dictionary (Plain)', jp: `${stem}る`, usage: 'Klausa dasar, modifikasi noun' },
        { name: 'Polite (ます)', jp: `${stem}ます`, usage: 'Buang る + ます' },
        { name: 'Negative (ない)', jp: `${stem}ない`, usage: 'Buang る + ない' },
        { name: 'Past (た)', jp: `${stem}た`, usage: 'Buang る + た' },
        { name: 'Te-form (て)', jp: `${stem}て`, usage: 'Buang る + て' },
        { name: 'Potential (bisa)', jp: `${stem}られる`, usage: 'Sama bentuk dengan pasif (lisan: ${stem}れる)'.replace('${stem}', stem) },
        { name: 'Passive (受身)', jp: `${stem}られる`, usage: 'Buang る + られる' },
        { name: 'Causative (使役)', jp: `${stem}させる`, usage: 'Buang る + させる' },
        { name: 'Causative-Passive', jp: `${stem}させられる`, usage: 'Dipaksa / disuruh melakukan' },
        { name: 'Conditional (〜ば)', jp: `${stem}れば`, usage: 'Buang る + れば' },
        { name: 'Volitional', jp: `${stem}よう`, usage: 'Buang る + よう' },
        { name: 'Imperative (命令)', jp: `${stem}ろ`, usage: 'Perintah langsung (kasar/darurat)' },
      ],
    };
  }

  if (kind === 'godan') {
    const last = clean.slice(-1);
    const row = GODAN_ROWS[last];
    if (!row) return null;
    const stem = clean.slice(0, -1);
    const isIku = clean === '行く' || clean === 'いく' || clean.endsWith('行く');
    const teForm = isIku ? `${stem}って` : `${stem}${row.te}`;
    const taForm = isIku ? `${stem}った` : `${stem}${row.ta}`;
    const isAru = clean === 'ある' || clean === '有る';
    const negForm = isAru ? 'ない' : `${stem}${row.a}ない`;
    const causPassShort = last === 'す' ? `${stem}させられる` : `${stem}${row.a}される / ${stem}${row.a}せられる`;
    return {
      dict: clean,
      kind,
      kindLabel: isIku ? 'Godan (五段 · pengecualian て/た)' : 'Godan (五段)',
      forms: [
        { name: 'Dictionary (Plain)', jp: clean, usage: 'Klausa dasar, modifikasi noun' },
        { name: 'Polite (ます)', jp: `${stem}${row.i}ます`, usage: `Geser ${last} → ${row.i} + ます` },
        { name: 'Negative (ない)', jp: negForm, usage: isAru ? 'Pengecualian wajib: ある → ない' : `Geser ${last} → ${row.a} + ない` },
        { name: 'Past (た)', jp: taForm, usage: isIku ? 'Pengecualian wajib: 行く → 行った' : `Perubahan bunyi ${last} → ${row.ta}` },
        { name: 'Te-form (て)', jp: teForm, usage: isIku ? 'Pengecualian wajib: 行く → 行って' : `Perubahan bunyi ${last} → ${row.te}` },
        { name: 'Potential (bisa)', jp: `${stem}${row.e}る`, usage: `Geser ${last} → ${row.e} + る` },
        { name: 'Passive (受身)', jp: `${stem}${row.a}れる`, usage: `Geser ${last} → ${row.a} + れる` },
        { name: 'Causative (使役)', jp: `${stem}${row.a}せる`, usage: `Geser ${last} → ${row.a} + せる` },
        { name: 'Causative-Passive', jp: causPassShort, usage: last === 'す' ? 'Berakhir す tidak disingkat' : 'Versi singkat 〜される paling umum' },
        { name: 'Conditional (〜ば)', jp: `${stem}${row.e}ば`, usage: `Geser ${last} → ${row.e} + ば` },
        { name: 'Volitional', jp: `${stem}${row.o}う`, usage: `Geser ${last} → ${row.o} + う` },
        { name: 'Imperative (命令)', jp: `${stem}${row.e}`, usage: `Geser ${last} → ${row.e} (perintah langsung)` },
      ],
    };
  }

  if (kind === 'i-adj') {
    const isIi = clean === 'いい' || clean === 'よい' || clean === '良い';
    const stem = isIi ? 'よ' : clean.endsWith('い') ? clean.slice(0, -1) : clean;
    const base = isIi ? 'いい' : `${stem}い`;
    return {
      dict: base,
      kind,
      kindLabel: isIi ? 'い-Adjective (Irregular · akar よい)' : 'い-Adjective (い形容詞)',
      forms: [
        { name: 'Plain / Modifikasi Noun', jp: `${base} (+ N)`, usage: 'Langsung tempel di kiri noun tanpa な/の' },
        { name: 'Polite', jp: `${base}です`, usage: 'Cukup tambah です' },
        { name: 'Negative', jp: `${stem}くない`, usage: 'Buang い + くない' },
        { name: 'Past', jp: `${stem}かった`, usage: 'Buang い + かった' },
        { name: 'Past Negative', jp: `${stem}くなかった`, usage: 'Buang い + くなかった' },
        { name: 'Sambung (〜て)', jp: `${stem}くて`, usage: 'Menyambung sifat atau sebab ringan' },
        { name: 'Adverbia / Perubahan', jp: `${stem}く (なる・する)`, usage: 'Menjadi / membuat jadi...' },
        { name: 'Conditional (〜ば)', jp: `${stem}ければ`, usage: 'Buang い + ければ' },
        { name: 'Kesan (〜そうだ)', jp: isIi ? 'よさそうだ' : `${stem}そうだ`, usage: isIi ? 'Pengecualian wajib: sisipkan さ' : 'Buang い + そうだ' },
      ],
    };
  }

  // na-adj
  return {
    dict: clean,
    kind: 'na-adj',
    kindLabel: clean.endsWith('い') ? 'な-Adjective (Jebakan berakhiran -い!)' : 'な-Adjective (な形容詞)',
    forms: [
      { name: 'Modifikasi Noun', jp: `${clean}な (+ N)`, usage: 'Wajib sisipkan な sebelum kata benda' },
      { name: 'Plain / Polite', jp: `${clean}だ / ${clean}です`, usage: 'Sama pola dengan Noun' },
      { name: 'Negative', jp: `${clean}じゃない / ではない`, usage: 'Sopan: じゃありません' },
      { name: 'Past', jp: `${clean}だった`, usage: 'Sopan: でした' },
      { name: 'Past Negative', jp: `${clean}じゃなかった`, usage: 'Lampau negatif' },
      { name: 'Sambung (〜て)', jp: `${clean}で`, usage: 'Pakai で (bukan *くて)' },
      { name: 'Adverbia / Perubahan', jp: `${clean}に (なる・する)`, usage: 'Menjadi / membuat jadi...' },
      { name: 'Sebelum ので / のに', jp: `${clean}なので / ${clean}なのに`, usage: 'Wajib sisipkan な' },
    ],
  };
}

interface DeconjRule {
  suffix: string;
  replace: string;
  label: string;
  kindHint?: string;
  terminal?: boolean;
}

const DECONJ_RULES: DeconjRule[] = [
  // Multi-layer compound endings first
  { suffix: 'なければなりません', replace: 'ない', label: 'Kewajiban sopan (〜なければならない)' },
  { suffix: 'なければならない', replace: 'ない', label: 'Kewajiban (〜なければならない)' },
  { suffix: 'なくてはいけない', replace: 'ない', label: 'Kewajiban (〜なくてはいけない)' },
  { suffix: 'なくてもいい', replace: 'ない', label: 'Tidak perlu (〜なくてもいい)' },
  { suffix: 'てはいけません', replace: 'て', label: 'Larangan sopan (〜てはいけない)' },
  { suffix: 'てはいけない', replace: 'て', label: 'Larangan (〜てはいけない)' },
  { suffix: 'てもいい', replace: 'て', label: 'Izin (〜てもいい)' },
  { suffix: 'てしまいました', replace: 'て', label: 'Tuntas / sesal sopan (〜てしまう)' },
  { suffix: 'てしまった', replace: 'て', label: 'Tuntas / sesal (〜てしまう)' },
  { suffix: 'てしまう', replace: 'て', label: 'Tuntas / sesal (〜てしまう)' },
  { suffix: 'ちゃった', replace: 'て', label: 'Kontraksi lisan (〜てしまった)' },
  { suffix: 'じゃった', replace: 'で', label: 'Kontraksi lisan (〜でしまった)' },
  { suffix: 'ちゃう', replace: 'て', label: 'Kontraksi lisan (〜てしまう)' },
  { suffix: 'じゃう', replace: 'で', label: 'Kontraksi lisan (〜でしまう)' },
  { suffix: 'ていた', replace: 'て', label: 'Aspek lampau (〜ていた)' },
  { suffix: 'ている', replace: 'て', label: 'Aspek sedang/keadaan (〜ている)' },
  { suffix: 'てた', replace: 'て', label: 'Kontraksi lisan (〜ていた)' },
  { suffix: 'てる', replace: 'て', label: 'Kontraksi lisan (〜ている)' },
  { suffix: 'ておく', replace: 'て', label: 'Persiapan (〜ておく)' },
  { suffix: 'とく', replace: 'て', label: 'Kontraksi lisan (〜ておく)' },
  { suffix: 'ませんでした', replace: 'ます', label: 'Polite Lampau Negatif (〜ませんでした)' },
  { suffix: 'ません', replace: 'ます', label: 'Polite Negatif (〜ません)' },
  { suffix: 'ました', replace: 'ます', label: 'Polite Lampau (〜ました)' },
  { suffix: 'くなかった', replace: 'い', label: 'い-Adj Lampau Negatif', kindHint: 'い-Adjective', terminal: true },
  { suffix: 'じゃなかった', replace: '', label: 'な-Adj / N Lampau Negatif', kindHint: 'な-Adjective / Noun', terminal: true },
  { suffix: 'ではなかった', replace: '', label: 'な-Adj / N Lampau Negatif (formal)', kindHint: 'な-Adjective / Noun', terminal: true },
  { suffix: 'たくない', replace: 'ます', label: 'Keinginan Negatif (〜たくない)' },
  { suffix: 'たかった', replace: 'ます', label: 'Keinginan Lampau (〜たかった)' },
  { suffix: 'たい', replace: 'ます', label: 'Keinginan (〜たい)' },
  { suffix: 'なかった', replace: 'ない', label: 'Lampau Negatif (〜なかった)' },
  { suffix: 'くない', replace: 'い', label: 'い-Adj Negatif', kindHint: 'い-Adjective', terminal: true },
  { suffix: 'かった', replace: 'い', label: 'い-Adj Lampau', kindHint: 'い-Adjective', terminal: true },
  { suffix: 'くて', replace: 'い', label: 'い-Adj Bentuk て', kindHint: 'い-Adjective', terminal: true },
  { suffix: 'ければ', replace: 'い', label: 'い-Adj Kondisional ば', kindHint: 'い-Adjective', terminal: true },
  { suffix: 'じゃない', replace: '', label: 'な-Adj / N Negatif', kindHint: 'な-Adjective / Noun', terminal: true },
  { suffix: 'だった', replace: '', label: 'な-Adj / N Lampau', kindHint: 'な-Adjective / Noun', terminal: true },
  // Voice & causative layers (Ichidan output)
  { suffix: 'させられた', replace: 'させられる', label: 'Lampau (〜た)' },
  { suffix: 'させられて', replace: 'させられる', label: 'Bentuk て' },
  { suffix: 'させられない', replace: 'させられる', label: 'Negatif (〜ない)' },
  { suffix: 'させられる', replace: 'る', label: 'Kausatif-Pasif (〜させられる)', kindHint: 'Ichidan / する' },
  { suffix: 'された', replace: 'される', label: 'Lampau (〜た)' },
  { suffix: 'されて', replace: 'される', label: 'Bentuk て' },
  { suffix: 'されない', replace: 'される', label: 'Negatif (〜ない)' },
  { suffix: 'させた', replace: 'させる', label: 'Lampau (〜た)' },
  { suffix: 'させて', replace: 'させる', label: 'Bentuk て' },
  { suffix: 'させない', replace: 'させる', label: 'Negatif (〜ない)' },
  { suffix: 'させる', replace: 'る', label: 'Kausatif (〜させる)', kindHint: 'Ichidan / する' },
  { suffix: 'られた', replace: 'られる', label: 'Lampau (〜た)' },
  { suffix: 'られて', replace: 'られる', label: 'Bentuk て' },
  { suffix: 'られない', replace: 'られる', label: 'Negatif (〜ない)' },
  { suffix: 'られる', replace: 'る', label: 'Pasif / Potensial (〜られる)', kindHint: 'Ichidan' },
  { suffix: 'れた', replace: 'れる', label: 'Lampau (〜た)' },
  { suffix: 'れて', replace: 'れる', label: 'Bentuk て' },
  { suffix: 'れない', replace: 'れる', label: 'Negatif (〜ない)' },
  { suffix: 'せた', replace: 'せる', label: 'Lampau (〜た)' },
  { suffix: 'せて', replace: 'せる', label: 'Bentuk て' },
  { suffix: 'せない', replace: 'せる', label: 'Negatif (〜ない)' },
  { suffix: 'たら', replace: 'た', label: 'Kondisional (〜たら)' },
  { suffix: 'だら', replace: 'だ', label: 'Kondisional (〜たら)' },
];

const A_TO_U: Record<string, string> = { わ: 'う', た: 'つ', ら: 'る', ま: 'む', ば: 'ぶ', な: 'ぬ', か: 'く', が: 'ぐ', さ: 'す' };
const I_TO_U: Record<string, string> = { い: 'う', ち: 'つ', り: 'る', み: 'む', び: 'ぶ', に: 'ぬ', き: 'く', ぎ: 'ぐ', し: 'す' };
const E_TO_U: Record<string, string> = { え: 'う', て: 'つ', れ: 'る', め: 'む', べ: 'ぶ', ね: 'ぬ', け: 'く', げ: 'ぐ', せ: 'す' };

/**
 * Deterministic Japanese de-conjugator: peels inflection suffixes step-by-step
 * back to likely dictionary stems so learners can decode unfamiliar reading forms.
 */
export function deconjugateWord(rawInput: string): DeconjugationCandidate[] {
  const input = rawInput.trim().replace(/[。、！？!?.]/g, '');
  if (!input) return [];

  const results: DeconjugationCandidate[] = [];
  const seen = new Set<string>();

  const push = (base: string, kindHint: string, steps: string[]) => {
    const key = `${base}|${steps.join('>')}`;
    if (!base || seen.has(key)) return;
    seen.add(key);
    results.push({ base, kindHint, steps });
  };

  const queue: Array<{ form: string; steps: string[]; depth: number }> = [{ form: input, steps: [], depth: 0 }];

  while (queue.length > 0 && results.length < 10) {
    const curr = queue.shift()!;
    if (curr.depth > 5) continue;
    const f = curr.form;

    // Special irregular roots
    if (f === '行って' || f === '行った') {
      push('行く', 'Godan (pengecualian)', [...curr.steps, f.endsWith('て') ? 'Bentuk て' : 'Lampau (〜た)']);
    }
    if (f === '来て' || f === '来た' || f === '来ます' || f === '来ない') {
      push('来る', 'Irregular (カ変)', [...curr.steps, `Bentuk ${f}`]);
    }
    if (f.endsWith('して') || f.endsWith('した') || f.endsWith('します') || f.endsWith('しない')) {
      const pref = f.replace(/(して|した|します|しない)$/, '');
      if (pref.length >= 1 || f.length <= 3) {
        const tag = f.endsWith('して') ? 'Bentuk て' : f.endsWith('した') ? 'Lampau (〜た)' : f.endsWith('します') ? 'Polite (〜ます)' : 'Negatif (〜ない)';
        push(`${pref}する`, 'Irregular (する)', [...curr.steps, tag]);
      }
    }

    // Apply multi-layer rules
    for (const r of DECONJ_RULES) {
      if (f.length > r.suffix.length && f.endsWith(r.suffix)) {
        const nextForm = f.slice(0, -r.suffix.length) + r.replace;
        const nextSteps = [...curr.steps, r.label];
        if (r.terminal) {
          push(nextForm, r.kindHint ?? 'Adjektiva', nextSteps);
        } else {
          queue.push({ form: nextForm, steps: nextSteps, depth: curr.depth + 1 });
        }
      }
    }

    // Godan causative-passive short (~される) & passive (~れる) & causative (~せる)
    if (f.length >= 3 && f.endsWith('される')) {
      const pre = f.slice(0, -3);
      const aChar = pre.slice(-1);
      if (aChar in A_TO_U) {
        push(pre.slice(0, -1) + A_TO_U[aChar], 'Godan', [...curr.steps, 'Kausatif-Pasif singkat (〜される)']);
      } else {
        push(`${pre}する`, 'Irregular (する)', [...curr.steps, 'Pasif (〜される)']);
      }
    }
    if (f.length >= 3 && f.endsWith('れる') && !f.endsWith('られる') && !f.endsWith('される')) {
      const pre = f.slice(0, -2);
      const c = pre.slice(-1);
      if (c in A_TO_U) push(pre.slice(0, -1) + A_TO_U[c], 'Godan', [...curr.steps, 'Pasif (〜れる)']);
    }
    if (f.length >= 3 && f.endsWith('せる') && !f.endsWith('させる')) {
      const pre = f.slice(0, -2);
      const c = pre.slice(-1);
      if (c in A_TO_U) push(pre.slice(0, -1) + A_TO_U[c], 'Godan', [...curr.steps, 'Kausatif (〜せる)']);
    }

    // Terminal verb inflections (ない, ます, て/た, ば)
    if (f.length >= 3 && f.endsWith('ない')) {
      const pre = f.slice(0, -2);
      const c = pre.slice(-1);
      if (c in A_TO_U) push(pre.slice(0, -1) + A_TO_U[c], 'Godan', [...curr.steps, 'Negatif (〜ない)']);
      push(`${pre}る`, 'Ichidan', [...curr.steps, 'Negatif (〜ない)']);
    }
    if (f.length >= 3 && f.endsWith('ます')) {
      const pre = f.slice(0, -2);
      const c = pre.slice(-1);
      if (c in I_TO_U) push(pre.slice(0, -1) + I_TO_U[c], 'Godan', [...curr.steps, 'Polite (〜ます)']);
      push(`${pre}る`, 'Ichidan', [...curr.steps, 'Polite (〜ます)']);
    }
    if (f.length >= 3 && (f.endsWith('って') || f.endsWith('った'))) {
      const pre = f.slice(0, -2);
      const lbl = f.endsWith('って') ? 'Bentuk て (〜って)' : 'Lampau (〜った)';
      push(`${pre}う / ${pre}つ / ${pre}る`, 'Godan (う・つ・る)', [...curr.steps, lbl]);
    }
    if (f.length >= 3 && (f.endsWith('んで') || f.endsWith('んだ'))) {
      const pre = f.slice(0, -2);
      const lbl = f.endsWith('んで') ? 'Bentuk て (〜んで)' : 'Lampau (〜んだ)';
      push(`${pre}む / ${pre}ぶ / ${pre}ぬ`, 'Godan (む・ぶ・ぬ)', [...curr.steps, lbl]);
    }
    if (f.length >= 3 && (f.endsWith('いて') || f.endsWith('いた'))) {
      const pre = f.slice(0, -2);
      push(`${pre}く`, 'Godan (く)', [...curr.steps, f.endsWith('いて') ? 'Bentuk て' : 'Lampau (〜た)']);
    }
    if (f.length >= 3 && (f.endsWith('いで') || f.endsWith('いだ'))) {
      const pre = f.slice(0, -2);
      push(`${pre}ぐ`, 'Godan (ぐ)', [...curr.steps, f.endsWith('いで') ? 'Bentuk て' : 'Lampau (〜た)']);
    }
    if (f.length >= 2 && (f.endsWith('て') || f.endsWith('た')) && !/(って|った|んで|んだ|いて|いた|いで|いだ)$/.test(f)) {
      const pre = f.slice(0, -1);
      if (pre.endsWith('し')) push(`${pre.slice(0, -1)}す`, 'Godan (す)', [...curr.steps, f.endsWith('て') ? 'Bentuk て' : 'Lampau (〜た)']);
      push(`${pre}る`, 'Ichidan', [...curr.steps, f.endsWith('て') ? 'Bentuk て' : 'Lampau (〜た)']);
    }
    if (f.length >= 3 && f.endsWith('ば')) {
      const pre = f.slice(0, -1);
      if (pre.endsWith('れ')) push(`${pre.slice(0, -1)}る`, 'Ichidan / Godan る', [...curr.steps, 'Kondisional (〜ば)']);
      const c = pre.slice(-1);
      if (c in E_TO_U) push(pre.slice(0, -1) + E_TO_U[c], 'Godan', [...curr.steps, 'Kondisional (〜ば)']);
    }
  }

  return results;
}
