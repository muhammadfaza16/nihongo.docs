import { Download, Plus, Trash2, Upload } from 'lucide-react';
import { useState, type ChangeEvent } from 'react';
import { SOURCE_SLOTS, type MergedDocsData } from '../content';
import { validateOverlayShape } from '../content/overlayLoader';
import type { OverlayPack } from '../content/schema';
import { exportUserBackup, parseUserBackup, type UserBackupPayload } from '../state/userStore';

interface SourceInspectorProps {
  data: MergedDocsData;
  bundledOverlays: OverlayPack[];
  sandboxOverlays: OverlayPack[];
  onAddSandboxOverlay: (pack: OverlayPack) => void;
  onRemoveSandboxOverlay: (packId: string) => void;
  onNavigate: (route: import('../content/schema').ActiveRoute) => void;
  bookmarks: string[];
  mastered: string[];
  notes: Record<string, string>;
  onRestoreBackup: (payload: UserBackupPayload) => void;
}

const SAMPLE_OVERLAY = `{
  "packId": "skm-n3-demo-overlay",
  "name": "SKM N3 Demo Overlay (Sandbox)",
  "slotId": "skm-n3-grammar",
  "version": "1.0.0",
  "license": "personal-study",
  "syllabusChecklist": [
    { "id": "u1-1", "title": "〜わけだ", "mappedToId": "wake-da" },
    { "id": "u1-2", "title": "〜べきだ", "mappedToId": "beki-da" }
  ],
  "patches": [
    {
      "targetId": "wake-da",
      "targetType": "grammar",
      "ref": "SKM N3 · Bab 1",
      "note": "Contoh catatan tambahan dari file buku pribadi.",
      "additionalExamples": [
        {
          "id": "demo-wake-ex",
          "jp": "毎日[まいにち|N5]コードを読[よ|N5]んでいるから、修正[しゅうせい|N3]が速[はや|N5]いわけだ。",
          "romaji": "Mainichi koodo o yonde iru kara, shuusei ga hayai wake da.",
          "idTranslation": "Karena setiap hari membaca kode, wajar saja perbaikannya cepat.",
          "register": "plain"
        }
      ]
    }
  ],
  "kanjiPatches": [
    { "char": "言", "klcOrder": "KLC #0064" }
  ]
}`;

export function SourceInspector({
  data,
  bundledOverlays,
  sandboxOverlays,
  onAddSandboxOverlay,
  onRemoveSandboxOverlay,
  onNavigate,
  bookmarks,
  mastered,
  notes,
  onRestoreBackup,
}: SourceInspectorProps) {
  const [draft, setDraft] = useState(SAMPLE_OVERLAY);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [backupMsg, setBackupMsg] = useState<{ ok: boolean; msg: string } | null>(null);
  const [expandedSlot, setExpandedSlot] = useState<string | null>(null);
  const [openChecklistId, setOpenChecklistId] = useState<string | null>(null);

  const handleImportBackup = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const res = parseUserBackup(reader.result);
      if (!res.ok) {
        setBackupMsg({ ok: false, msg: res.error });
        return;
      }
      onRestoreBackup(res.data);
      setBackupMsg({
        ok: true,
        msg: `Dipulihkan: ${(res.data.mastered ?? []).length} materi dipahami, ${Object.keys(res.data.notes).length} catatan pribadi, ${res.data.bookmarks.length} tersimpan, ${res.data.sandboxOverlays.length} sandbox overlay.`,
      });
    };
    reader.readAsText(file);
  };

  const statMap = new Map(data.slotStats.map((s) => [s.slotId, s]));

  const applyDraft = () => {
    try {
      const parsed = JSON.parse(draft);
      const checked = validateOverlayShape(parsed);
      if (!checked.ok) {
        setFeedback({ ok: false, msg: checked.error });
        return;
      }
      onAddSandboxOverlay(checked.pack);
      setFeedback({
        ok: true,
        msg: `Overlay "${checked.pack.name}" aktif. Buka halaman target (mis. 〜わけだ) untuk melihat catatan dan contoh yang digabung.`,
      });
    } catch (err) {
      setFeedback({
        ok: false,
        msg: `JSON tidak valid: ${err instanceof Error ? err.message : 'syntax error'}`,
      });
    }
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft(reader.result);
        setFeedback({ ok: true, msg: `File "${file.name}" dimuat. Klik "Pasang Overlay" untuk mengaktifkan.` });
      }
    };
    reader.readAsText(file);
  };

  const expandedDef = SOURCE_SLOTS.find((s) => s.id === expandedSlot);

  return (
    <div className="article-wide">
      <div className="breadcrumb">sources</div>
      <div className="doc-header">
        <h1 className="doc-title">Sources & Overlay</h1>
        <p className="doc-subtitle">
          Daftar slot referensi yang dipetakan ke halaman konten. Taruh file <code>*.overlay.json</code> di <code>src/content/overlays/</code> untuk menggabungkan referensi halaman, catatan, atau contoh tambahan dari buku pribadi tanpa mengubah kode UI.
        </p>
      </div>

      <section className="section-block">
        <h2 className="section-heading">Registry Slot</h2>
        <div className="table-wrap table-wrap-stack">
          <table className="docs-table docs-table-stack">
            <thead>
              <tr>
                <th>ID</th>
                <th>Sumber</th>
                <th>Level</th>
                <th>Link</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {SOURCE_SLOTS.map((slot) => {
                const stats = statMap.get(slot.id);
                const patched = stats?.patchedCount ?? 0;
                const isActive = slot.status === 'active' || patched > 0;
                return (
                  <tr key={slot.id}>
                    <td data-label="ID" className="mono" style={{ fontSize: 11.5, whiteSpace: 'nowrap' }}>{slot.id}</td>
                    <td data-label="Sumber">
                      <strong style={{ fontSize: 13.5 }}>{slot.name}</strong>
                      <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{slot.role}</div>
                    </td>
                    <td data-label="Level" className="mono" style={{ fontSize: 11.5, whiteSpace: 'nowrap' }}>{slot.levels}</td>
                    <td data-label="Link" className="mono" style={{ fontSize: 11.5 }}>{stats?.mappedCount ?? 0}</td>
                    <td data-label="Status">
                      <span className={`status-tag ${isActive ? 'is-ok' : 'is-warn'}`}>
                        {patched > 0 ? `patched (${patched})` : slot.status === 'active' ? 'aktif' : 'menunggu file'}
                      </span>
                    </td>
                    <td data-label="Skema">
                      {slot.kind === 'commercial-book' && (
                        <button
                          type="button"
                          className="text-action"
                          onClick={() => setExpandedSlot((cur) => (cur === slot.id ? null : slot.id))}
                        >
                          {expandedSlot === slot.id ? 'tutup' : 'skema'}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {expandedDef && (
          <div style={{ marginTop: 10 }}>
            <div className="compare-subhead">Contoh JSON untuk {expandedDef.id}</div>
            <pre className="code-pre">{expandedDef.sampleOverlayPatch}</pre>
          </div>
        )}
      </section>

      <section className="section-block">
        <h2 className="section-heading">Sandbox Overlay (localStorage)</h2>
        <p className="prose-p">
          Uji format JSON overlay langsung di browser sebelum menyimpannya ke folder <code>src/content/overlays/</code>.
        </p>

        <textarea
          className="overlay-textarea"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          spellCheck={false}
        />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          <button type="button" className="primary-btn" onClick={applyDraft}>
            <Plus size={13} /> Pasang Overlay
          </button>

          <label className="secondary-btn" style={{ cursor: 'pointer' }}>
            <Upload size={13} /> Muat .overlay.json
            <input type="file" accept=".json" hidden onChange={handleFileUpload} />
          </label>

          <button type="button" className="secondary-btn" onClick={() => setDraft(SAMPLE_OVERLAY)}>
            Reset contoh
          </button>
        </div>

        {feedback && (
          <div className={`callout ${feedback.ok ? 'tone-overlay' : 'tone-slot'}`} style={{ marginTop: 12 }}>
            <div className="callout-body">{feedback.msg}</div>
          </div>
        )}

        {(bundledOverlays.length > 0 || sandboxOverlays.length > 0) && (() => {
          const activePacks = [
            ...bundledOverlays.map((p) => ({ pack: p, origin: 'file' as const })),
            ...sandboxOverlays.map((p) => ({ pack: p, origin: 'sandbox' as const })),
          ];
          const resolveRoute = (targetId?: string) => {
            if (!targetId) return null;
            if (data.grammar.some((g) => g.id === targetId)) return { section: 'grammar' as const, id: targetId };
            if (data.pitfalls.some((p) => p.id === targetId)) return { section: 'pitfalls' as const, id: targetId };
            if (data.guides.some((g) => g.id === targetId)) return { section: 'guides' as const, id: targetId };
            return null;
          };
          const selectedChecklistPack = activePacks.find((x) => x.pack.packId === openChecklistId)?.pack;

          return (
            <>
              <div className="table-wrap table-wrap-stack" style={{ marginTop: 14 }}>
                <table className="docs-table docs-table-stack">
                  <thead>
                    <tr>
                      <th>Overlay Aktif</th>
                      <th>Slot</th>
                      <th>Asal</th>
                      <th>Isi</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {activePacks.map(({ pack, origin }) => (
                      <tr key={pack.packId}>
                        <td data-label="Overlay"><strong>{pack.name}</strong></td>
                        <td data-label="Slot" className="mono" style={{ fontSize: 11.5 }}>{pack.slotId}</td>
                        <td data-label="Asal" className="mono" style={{ fontSize: 11.5 }}>{origin}</td>
                        <td data-label="Isi" className="mono" style={{ fontSize: 11.5 }}>
                          {pack.patches?.length ?? 0} patch · {pack.newGrammarEntries?.length ?? 0} grammar · {pack.syllabusChecklist?.length ?? 0} silabus
                        </td>
                        <td data-label="Aksi">
                          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                            {(pack.syllabusChecklist?.length ?? 0) > 0 && (
                              <button
                                type="button"
                                className={`text-action${openChecklistId === pack.packId ? ' is-active' : ''}`}
                                onClick={() =>
                                  setOpenChecklistId((cur) => (cur === pack.packId ? null : pack.packId))
                                }
                              >
                                {openChecklistId === pack.packId ? 'tutup silabus' : 'silabus'}
                              </button>
                            )}
                            {origin === 'sandbox' && (
                              <button
                                type="button"
                                className="text-action"
                                onClick={() => onRemoveSandboxOverlay(pack.packId)}
                              >
                                <Trash2 size={12} /> hapus
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {selectedChecklistPack?.syllabusChecklist && (
                <div style={{ marginTop: 16 }}>
                  <div className="compare-subhead" style={{ marginBottom: 8 }}>
                    Daftar Isi · {selectedChecklistPack.name} ({selectedChecklistPack.syllabusChecklist.length} item)
                  </div>
                  <div className="table-wrap table-wrap-stack">
                    <table className="docs-table docs-table-stack">
                      <thead>
                        <tr>
                          <th>Topik / Referensi Buku</th>
                          <th>Status di Platform</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedChecklistPack.syllabusChecklist.map((item) => {
                          const targetRoute = resolveRoute(item.mappedToId);
                          return (
                            <tr key={item.id}>
                              <td data-label="Topik" className="jp">{item.title}</td>
                              <td data-label="Status">
                                {targetRoute ? (
                                  <button
                                    type="button"
                                    className="text-action"
                                    onClick={() => onNavigate(targetRoute)}
                                  >
                                    buka {item.mappedToId} →
                                  </button>
                                ) : (
                                  <span className="nav-level">belum dibuat</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          );
        })()}
      </section>
      <section className="section-block">
        <h2 className="section-heading">Backup Data Lokal</h2>
        <p className="prose-p">
          Ekspor atau pulihkan <code>Progres paham</code> ({mastered.length}), <code>Catatan pribadi</code> ({Object.keys(notes).length}), <code>Tersimpan</code> ({bookmarks.length}), dan sandbox overlay agar aman saat pindah perangkat atau membersihkan cache browser.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => exportUserBackup({ bookmarks, mastered, notes, sandboxOverlays })}
          >
            <Download size={13} /> Export Backup JSON
          </button>
          <label className="secondary-btn" style={{ cursor: 'pointer' }}>
            <Upload size={13} /> Import Backup JSON
            <input type="file" accept=".json" hidden onChange={handleImportBackup} />
          </label>
        </div>
        {backupMsg && (
          <div className={`callout ${backupMsg.ok ? 'tone-overlay' : 'tone-slot'}`} style={{ marginTop: 10 }}>
            <div className="callout-body">{backupMsg.msg}</div>
          </div>
        )}
      </section>
    </div>
  );
}
