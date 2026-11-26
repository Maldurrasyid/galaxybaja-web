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

## `produk.ts`

Nama kategori website, ringkasan, dan urutannya. Menambah kategori website baru dilakukan di sini dulu, baru dipakai di `pemetaan-kategori.csv`.
