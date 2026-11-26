# Progres Website Galaxy Baja

## Status saat ini

- Tahap: B, membangun
- Langkah berikutnya: B5b halaman Produk (kategori → jenis → daftar barang)

## Tahap A: Persiapan teknis

- [x] Template dipilih setelah dicek kesehatannya: AstroWind
- [x] Proyek dibuat dan jalan di localhost
- [x] `CLAUDE.md` dan `PROGRES.md` di-commit sebagai titik awal

## Tahap B: Membangun

Versi pertama diputuskan 3 halaman (2026-11-25): Beranda, Produk (katalog), Tentang Kami (termasuk info outlet).

- [x] Rencana penyesuaian template disetujui
- [x] Template dibersihkan dan identitas diganti jadi Galaxy Baja
- [x] File data outlet, produk, dan kontak (masih data contoh)
- [x] Beranda (teks keunggulan dan foto pembuka masih contoh)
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

- Daftar SKU diimpor dari export Accurate dengan `npm run impor` ke `src/data/sku.csv` (panduan: `src/data/README.md`). Kategori Accurate → kategori website lewat `pemetaan-kategori.csv`, dan jadi "jenis" di website. "Plafon PVC" di website diganti "Plafon dan Interior". Kode barang tidak ditampilkan.

- Sumber SKU: export Accurate "Kuantitas Barang per Gudang" (ada Kode Barang dan Satuan). Kolom Total Biaya tidak boleh masuk website. Kode di nama barang (KFULL, SAM, CHIARA, CBM, dll.) dianggap merk dan tetap tampil; kecuali Baja Ringan: kode setelah TRUSS dihapus (`ganti-nama.csv`).
- Filter website per kategori Accurate (tabel pemetaan kategori Accurate → kategori website / tidak tampil), plus pengecualian per kode barang. Yang masuk website hanya barang yang punya stok di laporan Accurate (2026-11-26). Barang laku tapi stoknya kosong (kelompok B: pindah merk atau pre-order) belum masuk.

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
- [x] **B4. Beranda.** (selesai 2026-11-25) Pembuka + tombol WA, 8 kategori dari `produk.ts`, keunggulan (teks contoh), kartu outlet dari `outlet.ts` (WA outlet + peta), ajakan minta penawaran berlatar hitam, bar WhatsApp di bawah layar HP (`StickyCTA`). Bagian contoh AstroWind dihapus.
- [ ] **B5. Produk (katalog).** Dipecah karena SKU ada ratusan (kategori, merk, jenis, ukuran):
  - [x] **B5a. Penyimpanan SKU.** (selesai 2026-11-25) `src/data/sku.csv` (satu baris = satu SKU, diisi dari Excel/export Accurate, tanpa harga dan stok), panduan di `src/data/README.md`, pembaca `src/utils/sku.ts` (build gagal dengan nomor baris kalau isian salah). Data masih 30 SKU contoh.
  - [x] **Impor Accurate.** (selesai 2026-11-26) `scripts/impor-accurate.mjs` (baca .xlsx tanpa paket baru, tidak membaca kolom biaya), `pemetaan-kategori.csv` (51 kategori), `ganti-nama.csv`. Hasil: 779 dibaca, 6 stok 0/minus dan 69 kategori alat dilewati, 704 barang di `sku.csv`.
  - [ ] **B5b. Halaman Produk.** Kategori → jenis, tabel SKU (merk, ukuran, satuan), saringan merk/ukuran, tombol tanya.
  - [ ] **B5c. Dropdown menu kategori** di header, mirip iBox.
  - [ ] **B5d. Daftar Tanya** ke WhatsApp (tombol "+ Daftar" per SKU, ikon daftar di header).
  - [~] **B5e. Pencarian.** (beranda selesai 2026-11-25) Kolom cari di bagian pembuka beranda: data `/cari.json` dimuat saat kolom disentuh, ukuran seperti "40x40" dicocokkan utuh, tiap hasil punya tombol "Tanya" ke WhatsApp, kalau tidak ketemu muncul tombol tanya kata yang diketik. Sisa: pasang di halaman Produk, tombol "+ Daftar" dan link ke halaman Produk. Belum tahan salah ketik (opsi paket Fuse.js, perlu persetujuan).
- [ ] **B6. Tentang Kami.** Cerita singkat, tim, armada, dan info outlet: alamat, jam buka, peta, petunjuk arah, area kirim, WhatsApp outlet.
- [ ] **B7. Fitur pendukung.** Tombol WhatsApp melayang, SEO dan Open Graph, pengukur klik WhatsApp, halaman kebijakan privasi singkat berbahasa Indonesia.

### Catatan terbuka

- Sisa dari B1 yang belum dirapikan (tidak merusak): paket npm blog/embed di `package.json`, tipe Form/Contact di `src/types.d.ts`, koleksi `post` di `src/content.config.ts` (memunculkan peringatan "src/data/post does not exist" saat build), dan `src/layouts/MarkdownLayout.astro` (disimpan untuk halaman privasi di B7).
- Isi Tentang Kami masih teks contoh AstroWind. Diganti di B6.
- Beranda: teks "Kenapa Galaxy Baja" dan foto pembuka (Unsplash) masih contoh; perlu dicek/diganti pemilik. Data terstruktur Google (`StructuredData`) di beranda dirapikan di B7.
- Link kategori di beranda mengarah ke `/produk#kategori` yang masih 404 sampai B5.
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
- 2026-11-25: B4 selesai. Beranda baru dari file data. Diperbaiki juga: ikon keunggulan dan bagian ajakan pakai teks hitam di atas oranye; judul di bagian berlatar hitam tadinya tidak terlihat (warna Tailwind dihitung ulang di blok `.dark` di `CustomStyles.astro`); bar WA HP tadinya transparan (`StickyCTA.astro` diberi latar putih). Dicek di HP dan PC. Belum di-commit. Langkah berikutnya: B5.
- 2026-11-25: B5a (penyimpanan SKU dalam CSV) dan pencarian di beranda selesai. Dicek di HP dan PC: "holo 40x40", "spandex 0,35", "besi cor", "wire mesh", "galvalum" memberi hasil benar; kata yang tidak ada memunculkan tombol WhatsApp. B4 dan B5a di-commit dan di-push (45ef39e, e53949b). Langkah berikutnya: export Accurate, lalu B5b.
- 2026-11-26: Export Accurate stok (779 barang, 51 kategori, dengan kode dan satuan) dan penjualan Sep–Nov dianalisa (di luar kode website). Disepakati kode supplier dibuang dari nama tampil. Langkah berikutnya: pemilik mengisi/menyetujui tabel pemetaan kategori, lalu script pengubah export Accurate → sku.csv, lalu B5b.
- 2026-11-26: Data asli masuk. Impor Accurate dibuat; 704 barang tampil di pencarian beranda dan kotak kategori. Format `sku.csv` diganti (kolom `nama` menggantikan merk/ukuran). `*.xlsx` diabaikan Git. Dicek di HP dan PC. Belum di-commit. Langkah berikutnya: B5b.
