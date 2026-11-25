# Progres Website Galaxy Baja

## Status saat ini

- Tahap: B, membangun
- Langkah berikutnya: B4 Beranda

## Tahap A: Persiapan teknis

- [x] Template dipilih setelah dicek kesehatannya: AstroWind
- [x] Proyek dibuat dan jalan di localhost
- [x] `CLAUDE.md` dan `PROGRES.md` di-commit sebagai titik awal

## Tahap B: Membangun

Versi pertama diputuskan 3 halaman (2026-11-25): Beranda, Produk (katalog), Tentang Kami (termasuk info outlet).

- [x] Rencana penyesuaian template disetujui
- [x] Template dibersihkan dan identitas diganti jadi Galaxy Baja
- [x] File data outlet, produk, dan kontak (masih data contoh)
- [ ] Beranda
- [ ] Produk (katalog)
- [ ] Tentang Kami (termasuk outlet)
- [ ] Tombol WhatsApp melayang dan pesan pembuka otomatis
- [ ] SEO dasar dan Open Graph
- [ ] Pengukur pengunjung dan klik WhatsApp
- Ditunda ke versi berikutnya: halaman Outlet terpisah dan halaman per outlet, Proyek dan kontraktor, Kontak

## Tahap C: Isi dan online

- [ ] Logo dan foto asli (logo sudah dipasang dari file 350 px; kalau ada file asli SVG atau PNG lebih besar, ganti gambar tulisan supaya lebih tajam)
- [ ] Data outlet asli
- [ ] Hosting dipilih dan tersambung ke GitHub
- [ ] Domain diarahkan (lalu ganti `site` di `src/config.yaml`, sekarang alamat sementara)
- [ ] Google Search Console dan Google Business Profile diperbarui (kode verifikasi diisi di `googleSiteVerificationId`)

## Rencana penyesuaian template

Disetujui 2026-11-20, direvisi 2026-11-25. Satu langkah per permintaan. Setiap langkah diuji di tampilan HP dan PC, lalu di-commit setelah disetujui.

### Peta file penting

- Halaman: `src/pages/` (satu file = satu alamat). Potongan halaman: `src/components/widgets/`. Kerangka: `src/layouts/PageLayout.astro`.
- Warna: `src/components/CustomStyles.astro`. Huruf: bagian `fonts` di `astro.config.ts`. Gaya umum: `src/assets/styles/tailwind.css`.
- Logo: `src/components/Logo.astro`. Favicon: `src/assets/favicons/`.
- Menu header dan footer: `src/navigation.ts`.
- Pengaturan situs (nama, domain, SEO, bahasa, blog, analytics, tema): `src/config.yaml`.
- Data: `src/data/kontak.ts` (nama usaha, WA utama, media sosial, kalimat pesan WA), `src/data/outlet.ts`, `src/data/produk.ts` (Kategori → Jenis → varian). Rumus link WhatsApp: `src/utils/whatsapp.ts` (`waLink`).

### Keputusan produk

- 8 kategori (2026-11-25, sementara): Atap (UPVC, Spandek, Atap Poly, Tile PVC), Baja Ringan, Besi Profil, Besi Beton, Wiremesh, Bondek, Plafon PVC, Aksesoris dan Pengikat. Jenis atap digabung dalam satu kategori supaya menu pendek; bisa dipisah nanti cukup lewat file data.
- "Daftar Tanya" disetujui (2026-11-25): pengunjung mengumpulkan beberapa produk + jumlah, lalu satu tombol mengirim rinciannya ke WA utama. Tanpa harga dan tombol bayar; daftar hanya disimpan di browser pengunjung (`localStorage`). Aturan di `CLAUDE.md` sudah disesuaikan. Dikerjakan di B5.
- Tombol tanya produk mengarah ke WA utama; tombol di info outlet ke WA outlet masing-masing. Harga tidak ditampilkan.

### Keputusan identitas

- Warna: oranye logo #FF6600 (tombol utama dengan teks hitam, aksen) dan hitam (teks, tombol saat disentuh). Teks link memakai oranye lebih gelap supaya terbaca. Bagian berlatar hitam boleh dipakai.
- Huruf: Inter.
- Logo: file asli disimpan di `src/assets/images/logo-galaxy-baja-asli.png` (350 px, tulisan putih, latar transparan). Header memakai susunan menyamping: simbol G (digambar ulang sebagai SVG di `src/components/Logo.astro`) + tulisan dari logo asli yang diubah jadi hitam (`logo-tulisan-hitam.png`). Header tetap putih.
- Favicon: simbol G oranye saja (SVG, ICO, dan PNG iPhone berlatar putih).
- Footer: "2026 Galaxy Baja" tanpa simbol ©.
- Menu: Beranda · Produk · Tentang Kami. Link Produk sudah dipasang walau halamannya belum ada (sementara 404).

### Langkah

- [x] **B1. Pembersihan.** (selesai 2026-11-25) Hapus:
  - `src/pages/homes/`, `src/pages/landing/`, `pricing.astro`, `services.astro`
  - Blog: `src/pages/[...blog]/`, `src/pages/rss.xml.ts`, `src/data/post/`, `src/components/blog/`, lalu matikan blog di `config.yaml`
  - `public/decapcms/` (panel admin dengan login)
  - Formulir: `components/ui/Form.astro`, widget `Contact`, `Newsletter`
  - Widget `Pricing`, `Countdown`, `Integrations`, `QuickStart`, gambar app-store dan google-play
  - Pengumuman (`Announcement`), tombol mode gelap, tombol "Download" di header
  - `terms.md` dan `privacy.md` dihapus
  - File deploy contoh (`Dockerfile`, `netlify.toml`, `vercel.json`, `wrangler.jsonc`) disimpan dulu sampai hosting dipilih
- [x] **B2. Identitas.** (selesai 2026-11-25) Nama, deskripsi, bahasa `id`, kode verifikasi dan Twitter template dihapus, warna oranye-hitam, logo teks, favicon GB, menu 3 halaman, footer, `about` jadi `/tentang`, halaman Kontak dihapus, 404 diterjemahkan.
- [x] **B3. File data contoh.** (selesai 2026-11-25) `src/data/` untuk kontak, outlet, dan produk; rumus `waLink` di `src/utils/whatsapp.ts` (merapikan nomor 08…/+62… jadi 62…, menolak nomor salah saat build). Semua data masih contoh palsu.
- [ ] **B4. Beranda.** Judul yang langsung menyebut produk, tombol WhatsApp, kategori produk, keunggulan, outlet, ajakan minta penawaran.
- [ ] **B5. Produk (katalog).** Kategori dengan foto, penjelasan, varian, tombol tanya stok dan harga. Menu "Produk" diubah jadi dropdown kategori (diambil dari file data), mirip menu iBox. Ditambah "Daftar Tanya": tombol tambah per produk, ikon daftar di header, dan satu tombol kirim rincian ke WhatsApp.
- [ ] **B6. Tentang Kami.** Cerita singkat, tim, armada, dan info outlet: alamat, jam buka, peta, petunjuk arah, area kirim, WhatsApp outlet.
- [ ] **B7. Fitur pendukung.** Tombol WhatsApp melayang, SEO dan Open Graph, pengukur klik WhatsApp, halaman kebijakan privasi singkat berbahasa Indonesia.

### Catatan terbuka

- Sisa dari B1 yang belum dirapikan (tidak merusak): paket npm blog/embed di `package.json`, tipe Form/Contact di `src/types.d.ts`, koleksi `post` di `src/content.config.ts` (memunculkan peringatan "src/data/post does not exist" saat build), dan `src/layouts/MarkdownLayout.astro` (disimpan untuk halaman privasi di B7).
- Isi beranda dan Tentang Kami masih teks contoh AstroWind (bahasa Inggris, link ke GitHub template). Diganti di B4 dan B6.
- `CLAUDE.md` masih menyebut 6 halaman. Perlu disesuaikan dengan keputusan 3 halaman.
- Ada `CLAUDE.md` lain di folder induk `C:\WEBSITE PROJECT\` yang masih berisi `[ISI NAMA TEMPLATE]`. Perlu diputuskan: dihapus atau disamakan.

## Catatan sesi

Format: tanggal, apa yang dikerjakan, keputusan, langkah berikutnya.

- 2026-11-20: Brief selesai disusun. Diputuskan website custom statis, HP dulu, dikerjakan dengan Claude Code lewat aplikasi desktop.
- 2026-11-20: Struktur template AstroWind dipelajari. Rencana penyesuaian 9 langkah (B1 sampai B9) disetujui dan dicatat di atas. Langkah berikutnya: B1, pembersihan template.
- 2026-11-25: B1 selesai dan di-commit. Halaman contoh, blog, panel admin, formulir, dan widget yang tidak dipakai dihapus. Blog dimatikan, tema dikunci terang.
- 2026-11-25: B2 selesai. Identitas Galaxy Baja (warna oranye-hitam, logo teks, favicon GB, footer "2026 Galaxy Baja"). Diputuskan versi pertama 3 halaman: Beranda, Produk, Tentang Kami (outlet digabung). Kontak dihapus; Outlet terpisah, Proyek, dan Kontak ditunda. Ide menu Produk berbentuk dropdown kategori dikerjakan di B5. Build berhasil (beranda, /tentang, 404). Belum di-commit. Langkah berikutnya: B3, file data contoh.
- 2026-11-25: Logo asli Galaxy Baja dipasang di header (menyamping, header putih, tulisan hitam) dan simbol G oranye jadi ikon tab. Oranye disamakan dengan logo (#FF6600), teks tombol utama jadi hitam. Dicek di panel browser: tampilan PC dan HP, menu HP, footer. Belum di-commit. Langkah berikutnya: B3, file data contoh.
- 2026-11-25: B3 selesai. File data contoh kontak, outlet (2 outlet palsu), produk (8 kategori) dan rumus link WhatsApp. `astro check` 0 error, build berhasil. Tampilan belum berubah. Muncul ide keranjang ke WhatsApp; menunggu keputusan. Belum di-commit. Langkah berikutnya: B4 Beranda.
- 2026-11-25: Diputuskan memakai "Daftar Tanya" (keranjang tanpa harga, dikirim ke WhatsApp). `CLAUDE.md` disesuaikan. Dikerjakan di B5. Belum di-commit. Langkah berikutnya: B4 Beranda.
