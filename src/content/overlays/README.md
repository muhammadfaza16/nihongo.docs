# Drop-In Overlay Packs (`src/content/overlays/`)

Folder ini disiapkan supaya lo bisa menambahkan konten dari buku komersial / catatan pribadi **tanpa menyentuh kode UI** atau menimpa dokumentasi inti.

## Cara pakai
1. Buat file berakhiran `.overlay.json` (contoh: `skm-n3-personal.overlay.json`).
   - File yang diawali `_` (seperti `_template.overlay.json`) otomatis diabaikan oleh loader.
2. Ikuti skema `OverlayPack` (lihat `_template.overlay.json`).
3. Simpan file → Vite akan otomatis mendeteksi dan menggabungkannya ke halaman yang sesuai, sidebar, dan indeks pencarian (`Ctrl+K`).
4. Jalankan `npm run validate:content` untuk memvalidasi ID target, sintaks ruby (`漢字[かんじ|N5]`), dan duplikasi.

## Cara uji cepat tanpa menulis file
Buka halaman **Sources & Slots** di aplikasi, lalu *paste* atau *upload* file `.overlay.json` di panel **Overlay Pack Sandbox**. Data hanya disimpan di `localStorage` browser lo.

## Aturan sintaks Furigana
Gunakan format: `漢字[かんじ|N5]` (level opsional: `N5`, `N4`, `N3`, `N2`, `N1`).
Contoh: `昨日[きのう|N5]の会議[かいぎ|N4]は重要[じゅうよう|N3]だった。`
