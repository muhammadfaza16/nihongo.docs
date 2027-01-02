import type { ActiveRoute, OverlayPack } from '../content/schema';

export interface UserBackupPayload {
  schema: 'nihongo-docs-backup-v1';
  exportedAt: string;
  bookmarks: string[];
  mastered?: string[];
  notes: Record<string, string>;
  sandboxOverlays: OverlayPack[];
}

/**
 * Canonical mastery key for any learnable route so Overview tunnels,
 * Sidebar dots, and individual page footers share one deterministic ID.
 */
export function routeToMasteryKey(route: ActiveRoute): string | null {
  switch (route.section) {
    case 'kana':
      return 'kana';
    case 'guides':
      return `guide:${route.id}`;
    case 'grammar':
      return `grammar:${route.id}`;
    case 'pitfalls':
      return `pitfall:${route.id}`;
    case 'reading':
      return route.id ? `reading:${route.id}` : null;
    case 'spoken':
      return 'spoken';
    case 'kanji':
      return route.char ? `kanji:${route.char}` : 'kanji';
    case 'vocab':
      return route.clusterId ? `vocab:${route.clusterId}` : 'vocab';
    default:
      return null;
  }
}

export function exportUserBackup(data: {
  bookmarks: string[];
  mastered: string[];
  notes: Record<string, string>;
  sandboxOverlays: OverlayPack[];
}): void {
  const payload: UserBackupPayload = {
    schema: 'nihongo-docs-backup-v1',
    exportedAt: new Date().toISOString(),
    bookmarks: data.bookmarks,
    mastered: data.mastered,
    notes: data.notes,
    sandboxOverlays: data.sandboxOverlays,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `nihongo-docs-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function parseUserBackup(raw: string):
  | { ok: true; data: UserBackupPayload }
  | { ok: false; error: string } {
  try {
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== 'object' || obj.schema !== 'nihongo-docs-backup-v1') {
      return { ok: false, error: 'Format file backup tidak dikenali (harus nihongo-docs-backup-v1).' };
    }
    return {
      ok: true,
      data: {
        schema: 'nihongo-docs-backup-v1',
        exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : '',
        bookmarks: Array.isArray(obj.bookmarks) ? obj.bookmarks.filter((x: unknown) => typeof x === 'string') : [],
        mastered: Array.isArray(obj.mastered) ? obj.mastered.filter((x: unknown) => typeof x === 'string') : [],
        notes: obj.notes && typeof obj.notes === 'object' ? obj.notes : {},
        sandboxOverlays: Array.isArray(obj.sandboxOverlays) ? obj.sandboxOverlays : [],
      },
    };
  } catch (err) {
    return { ok: false, error: `JSON tidak valid: ${err instanceof Error ? err.message : 'syntax error'}` };
  }
}
