# Progres Website Galaxy Baja

## Status saat ini

- Tahap: B, membangun
- Langkah berikutnya: B2, identitas Galaxy Baja (lihat "Rencana penyesuaian template" di bawah)

## Tahap A: Persiapan teknis

- [x] Template dipilih setelah dicek kesehatannya: AstroWind
- [x] Proyek dibuat dan jalan di localhost
- [x] `CLAUDE.md` dan `PROGRES.md` di-commit sebagai titik awal

## Tahap B: Membangun

- [x] Rencana penyesuaian template disetujui
- [ ] Template dibersihkan dan identitas diganti jadi Galaxy Baja
- [ ] File data outlet, produk, dan kontak (masih data contoh)
- [ ] Beranda
- [ ] Produk
- [ ] Outlet dan halaman per outlet
- [ ] Proyek dan kontraktor
- [ ] Tentang kami
- [ ] Kontak
- [ ] Tombol WhatsApp melayang dan pesan pembuka otomatis
- [ ] SEO dasar dan Open Graph
- [ ] Pengukur pengunjung dan klik WhatsApp

## Tahap C: Isi dan online

- [ ] Logo dan foto asli
- [ ] Data outlet asli
- [ ] Hosting dipilih dan tersambung ke GitHub
- [ ] Domain diarahkan
- [ ] Google Search Console dan Google Business Profile diperbarui

## Rencana penyesuaian template

Disetujui 2026-11-20. Satu langkah per permintaan. Setiap langkah diuji di tampilan HP dan PC, lalu di-commit setelah disetujui.

### Peta file penting

- Halaman: `src/pages/` (satu file = satu alamat). Potongan halaman: `src/components/widgets/`. Kerangka: `src/layouts/PageLayout.astro`.
- Warna: `src/components/CustomStyles.astro`. Huruf: bagian `fonts` di `astro.config.ts`. Gaya umum: `src/assets/styles/tailwind.css`.
- Logo: `src/components/Logo.astro`. Favicon: `src/assets/favicons/`.
- Menu header dan footer: `src/navigation.ts`.
- Pengaturan situs (nama, domain, SEO, bahasa, blog, analytics, tema): `src/config.yaml`.
- Data produk, outlet, kontak: akan dibuat di `src/data/`.

### Langkah

- [x] **B1. Pembersihan.** (selesai 2026-11-25; kebijakan privasi Indonesia dipindah ke B8) Hapus:
  - `src/pages/homes/`, `src/pages/landing/`, `pricing.astro`, `services.astro`
  - Blog: `src/pages/[...blog]/`, `src/pages/rss.xml.ts`, `src/data/post/`, `src/components/blog/`, lalu matikan blog di `config.yaml`
  - `public/decapcms/` (panel admin dengan login)
  - Formulir: `components/ui/Form.astro`, widget `Contact`, `Newsletter`
  - Widget `Pricing`, `Countdown`, `Integrations`, `QuickStart`, gambar app-store dan google-play
  - Pengumuman (`Announcement`), tombol mode gelap, tombol "Download" di header
  - `terms.md` dan `privacy.md` diganti satu halaman kebijakan privasi singkat berbahasa Indonesia
  - File deploy contoh (`Dockerfile`, `netlify.toml`, `vercel.json`, `wrangler.jsonc`) disimpan dulu sampai hosting dipilih
- [ ] **B2. Identitas.** Ubah `config.yaml`: nama, deskripsi, bahasa `id`, dan hapus `googleSiteVerificationId` milik template. Ganti logo dan warna Galaxy Baja. Menu diganti menjadi 6 halaman berbahasa Indonesia.
- [ ] **B3. File data contoh.** Buat `src/data/` untuk kontak, outlet, dan produk. Buat satu fungsi pembuat link `wa.me` supaya nomor hanya ditulis di satu tempat.
- [ ] **B4. Beranda.** Judul yang langsung menyebut produk, tombol WhatsApp, kategori produk, keunggulan, outlet, ajakan minta penawaran.
- [ ] **B5. Produk.** Kategori dengan foto, penjelasan, varian, tombol tanya stok dan harga.
- [ ] **B6. Outlet.** Halaman daftar, lalu halaman per outlet yang dibuat otomatis dari data: alamat, jam buka, peta, petunjuk arah, area kirim, WhatsApp outlet.
- [ ] **B7. Proyek dan kontraktor.**
- [ ] **B8. Tentang kami, lalu Kontak** (menggantikan halaman contoh template), ditambah halaman kebijakan privasi singkat berbahasa Indonesia.
- [ ] **B9. Fitur pendukung.** Tombol WhatsApp melayang, SEO dan Open Graph, pengukur klik WhatsApp.

### Catatan terbuka

- Sisa dari B1 yang belum dirapikan (tidak merusak): paket npm blog/embed di `package.json`, tipe Form/Contact di `src/types.d.ts`, koleksi `post` di `src/content.config.ts` (memunculkan peringatan "src/data/post does not exist" saat build), dan `src/layouts/MarkdownLayout.astro` (disimpan untuk halaman privasi di B8).
- Ada `CLAUDE.md` lain di folder induk `C:\WEBSITE PROJECT\` yang masih berisi `[ISI NAMA TEMPLATE]`. Perlu diputuskan: dihapus atau disamakan.

## Catatan sesi

Format: tanggal, apa yang dikerjakan, keputusan, langkah berikutnya.

- 2026-11-20: Brief selesai disusun. Diputuskan website custom statis, HP dulu, dikerjakan dengan Claude Code lewat aplikasi desktop.
- 2026-11-20: Struktur template AstroWind dipelajari. Rencana penyesuaian 9 langkah (B1 sampai B9) disetujui dan dicatat di atas. Langkah berikutnya: B1, pembersihan template.
- 2026-11-25: B1 selesai. Halaman contoh, blog, panel admin, formulir, dan widget yang tidak dipakai dihapus. Blog dimatikan, tema dikunci terang, menu sementara Beranda/Tentang/Kontak. Build berhasil (4 halaman: beranda, tentang, kontak, 404). Belum di-commit. Langkah berikutnya: B2, identitas.
