# Progres Website Galaxy Baja

## Status saat ini

- Tahap: B, membangun
- Langkah berikutnya: pemilik mengisi teks dan foto Tentang Kami (`src/data/tentang.ts`), data outlet asli, deskripsi/foto di sheet, dan instruksi rapikan nama Accurate; lalu B7 fitur pendukung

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
- [x] Produk (katalog)
- [x] Tentang Kami (termasuk outlet; teks dan foto masih contoh)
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

- Kurasi Plafon (2026-11-26): di kategori Accurate PLAFON PVC, panel plafon hanya SAGE (8 mm · glossy / regular), DR HOUZ (8 mm · doff · premium), ADARON (7 mm, semua tampil). Homefon, PVC SG, Hyperfone, Nusa, Pandawa, Plafon PVC PCD (Chiara) disembunyikan. Barang lain di PLAFON PVC hanya tampil kalau laku di periode laporan penjualan (`hanya_yang_laku`). LIS, WPC, Wallboard, dll. tetap tampil kalau laku. Hasil: 351 → 191 barang; total website 544 barang. Impor sekarang memakai 2 file: stok dan penjualan.
- Tombol jenis Plafon dan Interior (2026-11-26, lewat `kelompok.csv`): Plafon PVC 82 (SAGE, DR HOUZ, ADARON) · Lis 60 · WPC 21 · Hollo Plafon 18 · Wallboard 9 · Papan Plafon 4 · Lain-lain 24 (Kasa, Compon, Rangka Partisi, Marmer, Walpanel, SPC, Hollo partisi, Vinyl, Ornamen, Aksesoris clip, A Plus). "Lain-lain" selalu paling akhir.

- Deskripsi dan foto per barang diisi tim di Google Sheet "Info Barang" (2026-11-26). Link "Publikasikan ke web" (CSV) disimpan di `.env` (`SHEET_INFO_BARANG_URL`); `npm run dev`/`build` menarik sheet ke `src/data/info-barang.csv` (cadangan). Kolom harga disiapkan di sheet tapi tidak disimpan/ditampilkan sampai kebijakan harga diputuskan.

### Keputusan identitas

- Warna: oranye logo #FF6600 (tombol utama dengan teks hitam, aksen) dan hitam (teks, tombol saat disentuh). Teks link memakai oranye lebih gelap supaya terbaca. Bagian berlatar hitam boleh dipakai.
- Huruf: Inter.
- Sudut (2026-11-26): semua kotak, tombol, kolom isian, dan tombol kategori bersudut tajam (0 px), selaras dengan logo yang kotak-kotak. Diatur di satu tempat: `--aw-radius` di `src/components/CustomStyles.astro` (mis. 2px untuk sedikit lebih halus). Revisi: elemen berwarna oranye (tombol utama, tombol kategori/jenis yang aktif, pengatur jumlah keranjang, angka keranjang, ikon keunggulan) bulat penuh/kapsul seperti bentuk awal template lewat `--aw-radius-aksen: 9999px` (2 px dicoba, kurang bulat); elemen lain tetap tajam.
- Logo: file asli disimpan di `src/assets/images/logo-galaxy-baja-asli.png` (350 px, tulisan putih, latar transparan). Header memakai susunan menyamping: simbol G (digambar ulang sebagai SVG di `src/components/Logo.astro`) + tulisan dari logo asli yang diubah jadi hitam (`logo-tulisan-hitam.png`). Header tetap putih.
- Favicon: simbol G oranye saja (SVG, ICO, dan PNG iPhone berlatar putih).
- Footer: "2026 Galaxy Baja" tanpa simbol ©.
- Menu: Beranda · Produk (dropdown kategori) · Tentang Kami.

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
  - [x] **B5b. Halaman Produk (etalase).** (selesai 2026-11-26, menunggu masukan) Bentuk etalase ala iBox: `/produk` (Semua Produk: contoh barang per kategori + "Lihat semua") dan `/produk/[kategori]` (8 halaman). Panel kategori di kiri (PC) / tombol geser (HP), tombol jenis, tombol seri untuk jenis >40 barang (kata pertama nama), kolom saring, 24 kotak per tampilan + "Tampilkan lebih banyak", tombol Tanya per barang. Foto: per jenis atau per kode di `src/assets/images/produk/`, sementara ikon pengganti. Kotak kategori beranda mengarah ke halaman etalase.
  - [x] **B5c. Dropdown menu kategori.** (selesai 2026-11-26) Menu Produk di header berisi Semua Produk + 8 kategori (dari `produk.ts`, lewat `src/navigation.ts`). "Produk" tersorot di semua alamat `/produk/...`. Footer ditambah kolom Produk berisi 8 kategori.
  - [x] **B5d. Keranjang ("Daftar Tanya").** (selesai 2026-11-26) Tombol Tanya per barang diganti "+ Keranjang" (berubah jadi pengatur jumlah). Ikon keranjang + angka di header, bar keranjang di bawah layar HP (menggantikan bar Chat WhatsApp saat berisi), pop-up keranjang: daftar, jumlah, hapus, catatan, tombol "Tanya harga via WhatsApp" ke WA utama. Disimpan di localStorage browser pengunjung saja. Hasil kolom cari juga pakai "+ Keranjang". Etalase 5 kotak per baris di PC lebar, 30 per tampilan.
  - [x] **Pop-up detail barang.** (selesai 2026-11-27) Foto atau nama di kotak barang diketuk → pop-up (HP: dari bawah layar; PC: di tengah) berisi foto besar, nama, keterangan seri, jenis, satuan, deskripsi dari sheet (kalau kosong: "Tanya spesifikasi lengkap lewat WhatsApp"), tombol + Keranjang, dan tombol "Tanya barang ini via WhatsApp" (WA utama, satu barang). Tombol Kembali di HP menutup pop-up tanpa keluar halaman. File: `src/components/widgets/DetailBarang.astro`. Hasil kolom cari belum membuka pop-up. Revisi (2026-11-27): tombol "+ Keranjang" di kotak barang diganti "Lihat detail" (seluruh kotak bisa diketuk); menambah ke keranjang hanya di pop-up; barang yang sudah di keranjang diberi tanda "+2 di keranjang" di fotonya. Hasil kolom cari tetap memakai "+ Keranjang". Revisi 2 (2026-11-27): barang yang hanya beda panjang digabung otomatis jadi satu kotak (65 kotak dari 156 barang; etalase 544 → 453 kotak), pilihan panjang di pop-up ("5 m · +2" kalau sudah di keranjang). Tombol pop-up satu baris: + Keranjang putih (±80%) dan WhatsApp oranye berisi logo saja (±20%).
  - [~] **B5e. Pencarian.** (beranda selesai 2026-11-25) Kolom cari di bagian pembuka beranda: data `/cari.json` dimuat saat kolom disentuh, ukuran seperti "40x40" dicocokkan utuh, tiap hasil punya tombol "Tanya" ke WhatsApp, kalau tidak ketemu muncul tombol tanya kata yang diketik. Sisa: pasang di halaman Produk, tombol "+ Daftar" dan link ke halaman Produk. Belum tahan salah ketik (opsi paket Fuse.js, perlu persetujuan).
- [x] **B6. Tentang Kami.** (selesai 2026-11-27, teks dan foto masih contoh) `/tentang`: pembuka + foto toko, angka singkat (tahun berdiri, jumlah outlet dan pilihan barang dihitung otomatis, armada), cerita, cara pesan 4 langkah, armada pengiriman, tim (tidak tampil selama kosong), outlet (`/tentang#outlet`: alamat, patokan, jam buka, area kirim, telepon, tombol WhatsApp outlet + Petunjuk arah ke Google Maps), ajakan minta penawaran. Isi di `src/data/tentang.ts`, foto di `src/assets/images/tentang/` (kalau belum ada: kotak pengganti). Peta tidak ditempel (lebih ringan, tanpa API key, Google tidak melacak sebelum tombol ditekan).
- [ ] **B7. Fitur pendukung.** Tombol WhatsApp melayang, SEO dan Open Graph, pengukur klik WhatsApp, halaman kebijakan privasi singkat berbahasa Indonesia.

### Catatan terbuka

- Sisa dari B1 yang belum dirapikan (tidak merusak): paket npm blog/embed di `package.json`, tipe Form/Contact di `src/types.d.ts`, koleksi `post` di `src/content.config.ts` (memunculkan peringatan "src/data/post does not exist" saat build), dan `src/layouts/MarkdownLayout.astro` (disimpan untuk halaman privasi di B7).
- Isi Tentang Kami (cerita, tahun berdiri 2015, armada 3 pikap + 1 truk engkel) masih CONTOH di `src/data/tentang.ts`; foto toko dan armada belum ada.
- Beranda: teks "Kenapa Galaxy Baja" dan foto pembuka (Unsplash) masih contoh; perlu dicek/diganti pemilik. Data terstruktur Google (`StructuredData`) di beranda dirapikan di B7.
- ADARON: semua 14 barang ditampilkan dengan keterangan "7 mm" (aturan `selalu`). Pemilik akan menandai mana yang bukan 7 mm (nama di Accurate tidak menyebut ketebalan); sembunyikan lewat `aturan-tampil.csv` atau kolom `tampil` di `sku.csv`. Ide tampilan "satu kotak per merk + panjang, motif dipilih di dalamnya" belum dikerjakan.
- Sheet "Info Barang" sudah dibuat dan tersambung lewat `.env` (2026-11-27), isinya masih kosong. Hosting juga perlu variabel `SHEET_INFO_BARANG_URL` (Node 22+ untuk `--env-file-if-exists`).
- Label di website "Keranjang", sedangkan `CLAUDE.md` menyebutnya "Daftar Tanya" (fiturnya sama).
- Nama/satuan Accurate yang belum seragam (belum tergabung, menunggu instruksi pemilik): ALDERON 5 MTR ABU vs 6,5MTR ABU ABU; PVC THERMOGUARD PUTIH 4MTR (lembar) vs 6MTR (pcs); BONDEK 0,75 MM X 1M WIJA 5,0MTR (lembar) vs 3,0/6,0MTR (batang); SPANDEK TRANSPARAN DR SONNET 5MTR (lembar) vs 6MTR (lusin); tiga penulisan Bondek WIJA 0,75 ("0,75 MM X 1M", "0,75 x X 1M") dan dua Bondek CBM 0,75 ("0,75 1M", "0,75 X x 1M").
- Seri dari kata pertama nama kadang kasar (mis. "DR" untuk DR HOUZ dan DR SHIELD, "LIS" bukan merk).
- Barang di luar laporan stok (mis. pre-order kelompok B) belum bisa ditambah manual: `sku.csv` ditulis ulang setiap impor. Perlu file tambahan kalau nanti dibutuhkan.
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
- 2026-11-26: B5b etalase selesai. Dicek di HP (2 kolom, tombol geser, kategori aktif otomatis terlihat) dan PC (panel kiri, 4 kolom); saring jenis/seri/kata dan "Tampilkan lebih banyak" bekerja. Halaman terberat (Plafon dan Interior, 378 barang) sekitar 20 KB terkompresi. Belum di-commit.
- 2026-11-26: Etalase 5 per baris dan keranjang (B5d) selesai. Dicek di HP dan PC: tambah/kurang, hapus, pindah halaman (isi tetap), tambah dari kolom cari, pesan WhatsApp tersusun dengan catatan. Belum di-commit.
- 2026-11-26: Semua sudut membulat diganti tajam (pengaturan pusat `--aw-radius: 0px`, kelas kapsul `rounded-full` diganti). Dicek di HP dan PC: beranda, etalase, pop-up keranjang, Tentang Kami tidak ada lagi sudut membulat. Belum di-commit.
- 2026-11-26: B5c selesai. Dicek di PC (dropdown saat kursor diarahkan, klik kategori membuka etalase, Produk dan kategori tersorot) dan HP (kategori tampil di menu ☰, ketuk membuka etalase, menu tertutup). Diperbaiki juga ikon keranjang ganda di menu HP. Belum di-commit.
- 2026-11-26: Kurasi Plafon selesai: `aturan-tampil.csv`, `seri.csv`, kolom `hanya_yang_laku`, script impor membaca file penjualan (hanya kode + kuantitas). Dicek: Plafon PVC 191, ADARON 14, Homefon dkk tidak muncul di cari; tombol seri SAGE · DR HOUZ · ADARON lebih dulu; keterangan tampil di kotak barang (HP dan PC). Belum di-commit.
- 2026-11-26: Kelompok baru di Plafon dan Interior (Lis, WPC, Wallboard, Lain-lain) lewat `kelompok.csv` dan kolom `kelompok` di `sku.csv`. Tombol seri disembunyikan kalau hanya satu seri. Dicek di HP dan PC; "kasa" tetap ketemu di kolom cari. Belum di-commit (bersama B5c dan kurasi Plafon).
- 2026-11-26: Elemen oranye diberi sudut 2 px (`--aw-radius-aksen`, kelas `rounded-aksen`). Tombol keranjang di kotak barang sejajar di bawah (dicek di HP dan PC, termasuk baris dengan nama 1 dan 2 baris). Belum di-commit.
- 2026-11-26: Sudut elemen oranye diubah dari 2 px ke bulat penuh (9999px) sesuai permintaan. Dicek di HP. Belum di-commit.
- 2026-11-26: Penghubung Google Sheet "Info Barang" dibuat (`scripts/tarik-sheet.mjs`, `src/utils/info-barang.ts`). Diuji: tanpa link, link bukan Google, link 404, isi bukan CSV, tanpa kolom kode → build tetap jalan dengan salinan lama; data tiruan → foto tampil di kotak barang (HP dan PC), link Drive diubah jadi gambar, link rusak kembali ke ikon, harga tidak tersimpan, deskripsi bisa dicari. Data uji sudah dihapus. Belum di-commit.
- 2026-11-27: 4 commit (B5c, kurasi Plafon, elemen oranye, penghubung sheet) di-push. Sheet "Info Barang" tersambung (0 barang terisi). Pop-up detail barang selesai, diputuskan ada dua tombol: + Keranjang (utama) dan Tanya via WhatsApp langsung (kedua). Dicek di HP dan PC dengan data uji (sudah dihapus): foto dan deskripsi tampil, barang tanpa deskripsi, tombol keranjang sejalan dengan kotak barang, pesan WA berisi nama barang, tutup lewat ✕/Esc/area gelap/tombol Kembali, pindah halaman tetap normal. Belum di-commit.
- 2026-11-27: Kotak barang: tombol "+ Keranjang" diganti "Lihat detail" + tanda "+n di keranjang". Tombol Kembali di HP diperbaiki (tadinya kadang memuat ulang isi halaman); diuji di build jadi: Kembali menutup pop-up, Kembali lagi ke halaman sebelumnya, tutup-buka cepat aman. Dicek di HP dan PC. Belum di-commit.
- 2026-11-27: Gabung barang beda panjang (otomatis di `sku.ts`, hanya yang nama dan satuannya persis sama) dan tombol pop-up satu baris (keranjang putih + logo WhatsApp oranye). Dicek di HP dan PC: pilihan panjang, jumlah per panjang, tanda kotak menjumlah semua panjang, pesan WA memakai nama lengkap, barang biasa tanpa pilihan. Belum di-commit.
- 2026-11-27: Tanda centang diganti "+" (kotak barang "+2 di keranjang", pilihan panjang "5 m · +2"). Belum di-commit.
- 2026-11-27: B6 Tentang Kami selesai dengan teks contoh. Dicek di HP (tidak ada geser ke samping, tombol outlet satu baris, link "Cari outlet" melompat ke bagian outlet) dan PC. Belum di-commit (bersama ganti tanda "+").
