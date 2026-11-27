# Cara mengisi data produk

## Alur singkat

1. Di Accurate, export dua laporan ke Excel (.xlsx):
   - **Kuantitas Barang per Gudang**, dengan kolom **Kode Barang** dan **Satuan** (Nama Default Satuan)
   - **Rincian Faktur Penjualan**, untuk periode yang dipakai sebagai patokan "laku" (mis. 3 bulan terakhir)
2. Jalankan:

   ```
   npm run impor -- "C:\Users\USER\Downloads\GUDANG GALAXY DENGAN KODE.xlsx" "C:\Users\USER\Downloads\Penjualan per barang.xlsx"
   ```

3. Script menulis ulang `sku.csv` dan menampilkan ringkasan (berapa barang dibaca, dilewati, dan ditulis).
4. `npm run build` lalu cek website.

**File Excel Accurate jangan disimpan di folder proyek.** File stok berisi nilai modal (Total Biaya) dan file penjualan berisi harga. Script hanya membaca kolom yang dibutuhkan, dan `sku.csv` tidak berisi angka stok, biaya, maupun penjualan. File `.xlsx` juga sudah diabaikan oleh Git.

## Aturan yang dipakai script

- Barang dengan total kuantitas 0 atau minus **tidak** dimasukkan.
- Kategori Accurate diterjemahkan lewat `pemetaan-kategori.csv`.
- Merk tertentu disembunyikan atau selalu ditampilkan lewat `aturan-tampil.csv`.
- Di kategori dengan `hanya_yang_laku` = `ya`, barang yang tidak terjual di periode laporan penjualan tidak dimasukkan (kecuali aturan `selalu`). Dari file penjualan hanya dibaca kode barang dan kuantitas.
- Teks nama diganti lewat `ganti-nama.csv`.
- Isi kolom `kata_kunci` dan `tampil` yang sudah Anda ubah di `sku.csv` **tetap dipertahankan** saat impor ulang (dicocokkan lewat kode barang).

## `pemetaan-kategori.csv` (diisi sekali, diubah kalau ada kategori baru)

| Kolom               | Isi                                                                                                              |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `kategori_accurate` | Nama kategori persis seperti di Accurate, mis. `SPANDEK PASIR`.                                                  |
| `kategori_website`  | Salah satu nama kategori di `produk.ts`, mis. `Atap`, atau `TIDAK TAMPIL`.                                       |
| `kata_kunci`        | Sebutan lain untuk pencarian, berlaku untuk semua barang di kategori itu, dipisah koma.                          |
| `hanya_yang_laku`   | `ya` = hanya barang yang terjual di periode laporan penjualan yang tampil. Kosong = semua barang berstok tampil. |

Kalau Accurate punya kategori baru yang belum ada di tabel ini, script berhenti dan menyebut nama kategorinya. `sku.csv` tidak diubah sampai tabel dilengkapi. Kalau ada kategori dengan `hanya_yang_laku` = `ya` tapi file penjualan tidak disertakan, script juga berhenti.

## `aturan-tampil.csv`

| Kolom               | Isi                                                                                                            |
| ------------------- | -------------------------------------------------------------------------------------------------------------- |
| `kategori_accurate` | Kategori Accurate, mis. `PLAFON PVC`.                                                                          |
| `awalan_nama`       | Awal nama barang, mis. `HOMEFON` atau `ADARON AD2005`. Kalau ada beberapa yang cocok, yang terpanjang dipakai. |
| `aturan`            | `sembunyi` = tidak tampil. `selalu` = tetap tampil walaupun belum laku.                                        |

Contoh menyembunyikan satu seri ADARON yang bukan 7 mm: tambah baris `PLAFON PVC;ADARON AD2005;sembunyi`, lalu impor ulang.

## `seri.csv`

Nama seri dan keterangan yang tampil di kotak barang, mis. `SAGE;SAGE;8 mm · glossy / regular`. Urutan baris = urutan tombol seri di etalase. Barang yang tidak cocok dengan baris mana pun memakai kata pertama namanya sebagai seri (tanpa keterangan). Perubahan di file ini langsung terlihat di `npm run dev`, tanpa impor ulang.

## `kelompok.csv`

Mengatur **tombol jenis** di etalase. Bawaannya, tombol jenis = kategori Accurate (mis. `Spandek Pasir`). Dengan file ini, barang bisa dikelompokkan ulang:

| Kolom               | Isi                                                                                             |
| ------------------- | ----------------------------------------------------------------------------------------------- |
| `kategori_accurate` | Kategori Accurate, mis. `PLAFON PVC`.                                                           |
| `awalan_nama`       | Awal nama barang, mis. `WPC`. Kosongkan = semua barang di kategori itu. Yang terpanjang menang. |
| `kelompok`          | Nama tombol jenis, mis. `WPC`, `Lis`, `Lain-lain`.                                              |

Kelompok bernama `Lain-lain` selalu ditaruh paling akhir. Setelah mengubah file ini, jalankan impor ulang.

## `ganti-nama.csv`

Mengganti teks di nama barang yang tampil di website. Contoh: di kategori `BAJA RINGAN`, `TRUSS H` dan `TRUSS D` jadi `TRUSS`. Kosongkan `kategori_accurate` kalau aturan berlaku untuk semua kategori. Kalau setelah diganti ada dua barang bernama sama di kategori yang sama, hanya yang pertama ditampilkan.

## `sku.csv` (dibuat oleh script, boleh diubah sedikit)

| Kolom        | Isi                                                                          |
| ------------ | ---------------------------------------------------------------------------- |
| `kode`       | Kode barang Accurate. Tidak ditampilkan di website.                          |
| `kategori`   | Kategori website.                                                            |
| `jenis`      | Kategori Accurate asli, mis. `Kasa Plafon` (dipakai untuk pencarian).        |
| `kelompok`   | Tombol jenis yang tampil di etalase, mis. `Lain-lain` (dari `kelompok.csv`). |
| `nama`       | Nama barang yang tampil.                                                     |
| `satuan`     | Mis. `batang`, `lembar`.                                                     |
| `kata_kunci` | Tambahan kata kunci khusus barang ini (boleh diisi manual).                  |
| `tampil`     | `ya` atau `tidak`. Ubah ke `tidak` untuk menyembunyikan satu barang.         |

Kalau ada isian yang salah, `npm run build` gagal dan menyebut nomor barisnya.

## Barang beda panjang digabung otomatis

Barang yang namanya **persis sama kecuali panjangnya** tampil sebagai satu kotak dengan pilihan panjang di pop-up detail. Contoh: `ALDERON 4MTR PUTIH`, `ALDERON 5MTR PUTIH`, `ALDERON 6MTR PUTIH` → kotak `ALDERON PUTIH` dengan pilihan 4 m · 5 m · 6 m. Keranjang dan pesan WhatsApp tetap memakai nama lengkap (mis. `ALDERON 5MTR PUTIH`).

- Panjang dibaca dari angka + `M` / `MTR` di nama (`4M`, `5 MTR`, `6,0MTR`). `8MM` (tebal) dan `1M` (lebar) tidak dihitung.
- Hanya digabung kalau kategori, jenis, dan **satuan** sama. Kolom cari di beranda tetap menampilkan per panjang.
- Nama yang penulisannya berbeda di Accurate tidak ikut tergabung (mis. `ALDERON 5 MTR ABU` dan `ALDERON 6,5MTR ABU ABU`). Rapikan lewat `ganti-nama.csv` supaya bentuk namanya sama.
- Deskripsi dan foto di Google Sheet cukup diisi di salah satu panjang.

## `produk.ts`

Nama kategori website, ringkasan, dan urutannya. Menambah kategori website baru dilakukan di sini dulu, baru dipakai di `pemetaan-kategori.csv`.

## Google Sheet "Info Barang" (deskripsi dan foto per barang)

Deskripsi dan foto per barang diisi tim di Google Sheet, bukan di file proyek. Dicocokkan lewat kolom `kode`.

1. File awal untuk di-import ke Google Sheets: `bahan-sheet/info-barang-awal.csv` (kolom `kode`, `kategori`, `jenis`, `nama` sudah terisi; isi `deskripsi` dan `foto`).
2. Di Google Sheets: **File → Bagikan → Publikasikan ke web** → pilih sheet → format **CSV** → salin link.
3. Tempel link ke file `.env` (salin dari `.env.example`): `SHEET_INFO_BARANG_URL=https://docs.google.com/spreadsheets/...`
4. Setiap `npm run dev` / `npm run build`, sheet ditarik otomatis ke `info-barang.csv` (salinan cadangan). Bisa juga manual: `npm run tarik-sheet`.

- **Kolom `foto`**: link gambar `https://…`. Link Google Drive ("Bagikan → Siapa saja yang memiliki link") otomatis diubah jadi link gambar. Urutan foto: sheet → foto di `src/assets/images/produk/` (per kode / per jenis) → ikon pengganti. Link yang rusak otomatis kembali ke ikon pengganti.
- **Kolom `harga`**: belum dipakai dan **tidak disimpan** ke proyek (website belum menampilkan harga; lihat `CLAUDE.md`).
- Kalau link kosong, salah, atau internet mati: build tetap jalan dengan salinan terakhir.
- ⚠️ Sheet yang dipublikasikan ke web bisa dibaca siapa saja yang punya link. Jangan isi data internal (harga modal, catatan supplier).
