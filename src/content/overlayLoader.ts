import type { OverlayPack } from './schema';

const OVERLAY_STORAGE_KEY = 'nihongo-docs:sandbox-overlays:v1';

/**
 * Automatically loads every drop-in `*.overlay.json` placed in `src/content/overlays/`,
 * ignoring files starting with `_` (such as `_template.overlay.json`).
 */
const fileModules = import.meta.glob<{ default: OverlayPack }>(
  ['./overlays/*.overlay.json', '!./overlays/_*.overlay.json'],
  { eager: true }
);

const BUNDLED_OVERLAYS: OverlayPack[] = (() => {
  const packs: OverlayPack[] = [];
  for (const mod of Object.values(fileModules)) {
    const candidate = mod?.default ?? (mod as unknown as OverlayPack);
    if (isValidOverlayPack(candidate)) {
      packs.push(candidate);
    }
  }
  return packs;
})();

export function loadBundledOverlays(): OverlayPack[] {
  return BUNDLED_OVERLAYS;
}

export function loadSandboxOverlays(): OverlayPack[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(OVERLAY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidOverlayPack);
  } catch {
    return [];
  }
}

export function saveSandboxOverlays(packs: OverlayPack[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(OVERLAY_STORAGE_KEY, JSON.stringify(packs));
}

export function loadAllOverlays(): { bundled: OverlayPack[]; sandbox: OverlayPack[]; all: OverlayPack[] } {
  const bundled = loadBundledOverlays();
  const sandbox = loadSandboxOverlays();
  const seen = new Set<string>();
  const all: OverlayPack[] = [];
  for (const pack of [...bundled, ...sandbox]) {
    if (!seen.has(pack.packId)) {
      seen.add(pack.packId);
      all.push(pack);
    }
  }
  return { bundled, sandbox, all };
}

export function validateOverlayShape(raw: unknown): { ok: true; pack: OverlayPack } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'JSON harus berupa objek OverlayPack.' };
  }
  const obj = raw as Record<string, unknown>;
  if (typeof obj.packId !== 'string' || !obj.packId.trim()) {
    return { ok: false, error: 'Field "packId" (string) wajib diisi.' };
  }
  if (typeof obj.name !== 'string' || !obj.name.trim()) {
    return { ok: false, error: 'Field "name" (string) wajib diisi.' };
  }
  if (typeof obj.slotId !== 'string' || !obj.slotId.trim()) {
    return { ok: false, error: 'Field "slotId" (string) wajib diisi.' };
  }
  if (typeof obj.version !== 'string' || !obj.version.trim()) {
    return { ok: false, error: 'Field "version" (string) wajib diisi.' };
  }
  if (obj.patches !== undefined && !Array.isArray(obj.patches)) {
    return { ok: false, error: 'Field "patches" harus berupa array jika disediakan.' };
  }
  if (obj.kanjiPatches !== undefined && !Array.isArray(obj.kanjiPatches)) {
    return { ok: false, error: 'Field "kanjiPatches" harus berupa array jika disediakan.' };
  }
  if (obj.newGrammarEntries !== undefined && !Array.isArray(obj.newGrammarEntries)) {
    return { ok: false, error: 'Field "newGrammarEntries" harus berupa array jika disediakan.' };
  }
  return { ok: true, pack: raw as OverlayPack };
}

export function isValidOverlayPack(raw: unknown): raw is OverlayPack {
  return validateOverlayShape(raw).ok;
}
