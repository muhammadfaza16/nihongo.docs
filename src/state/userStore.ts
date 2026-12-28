import type { OverlayPack } from '../content/schema';

export interface UserBackupPayload {
  schema: 'nihongo-docs-backup-v1';
  exportedAt: string;
  bookmarks: string[];
  notes: Record<string, string>;
  sandboxOverlays: OverlayPack[];
}

export function exportUserBackup(data: {
  bookmarks: string[];
  notes: Record<string, string>;
  sandboxOverlays: OverlayPack[];
}): void {
  const payload: UserBackupPayload = {
    schema: 'nihongo-docs-backup-v1',
    exportedAt: new Date().toISOString(),
    bookmarks: data.bookmarks,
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
        notes: obj.notes && typeof obj.notes === 'object' ? obj.notes : {},
        sandboxOverlays: Array.isArray(obj.sandboxOverlays) ? obj.sandboxOverlays : [],
      },
    };
  } catch (err) {
    return { ok: false, error: `JSON tidak valid: ${err instanceof Error ? err.message : 'syntax error'}` };
  }
}
