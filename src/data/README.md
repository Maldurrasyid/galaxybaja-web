# Cara mengisi data produk

## Alur singkat

1. Di Accurate, buka laporan **Kuantitas Barang per Gudang** dengan kolom **Kode Barang** dan **Satuan** (Nama Default Satuan), lalu export ke Excel (.xlsx).
2. Jalankan:

   ```
   npm run impor -- "C:\Users\USER\Downloads\GUDANG GALAXY DENGAN KODE.xlsx"
   ```

3. Script menulis ulang `sku.csv` dan menampilkan ringkasan (berapa barang dibaca, dilewati, dan ditulis).
4. `npm run build` lalu cek website.

**File Excel Accurate jangan disimpan di folder proyek.** File itu berisi nilai modal (Total Biaya). Script tidak membaca kolom biaya, dan `sku.csv` tidak berisi angka stok atau biaya. File `.xlsx` juga sudah diabaikan oleh Git.

## Aturan yang dipakai script

- Barang dengan total kuantitas 0 atau minus **tidak** dimasukkan.
- Kategori Accurate diterjemahkan lewat `pemetaan-kategori.csv`.
- Teks nama diganti lewat `ganti-nama.csv`.
- Isi kolom `kata_kunci` dan `tampil` yang sudah Anda ubah di `sku.csv` **tetap dipertahankan** saat impor ulang (dicocokkan lewat kode barang).

## `pemetaan-kategori.csv` (diisi sekali, diubah kalau ada kategori baru)

| Kolom               | Isi                                                                                     |
| ------------------- | --------------------------------------------------------------------------------------- |
| `kategori_accurate` | Nama kategori persis seperti di Accurate, mis. `SPANDEK PASIR`.                         |
| `kategori_website`  | Salah satu nama kategori di `produk.ts`, mis. `Atap`, atau `TIDAK TAMPIL`.              |
| `kata_kunci`        | Sebutan lain untuk pencarian, berlaku untuk semua barang di kategori itu, dipisah koma. |

Kalau Accurate punya kategori baru yang belum ada di tabel ini, script berhenti dan menyebut nama kategorinya. `sku.csv` tidak diubah sampai tabel dilengkapi.

## `ganti-nama.csv`

Mengganti teks di nama barang yang tampil di website. Contoh: di kategori `BAJA RINGAN`, `TRUSS H` dan `TRUSS D` jadi `TRUSS`. Kosongkan `kategori_accurate` kalau aturan berlaku untuk semua kategori. Kalau setelah diganti ada dua barang bernama sama di kategori yang sama, hanya yang pertama ditampilkan.

## `sku.csv` (dibuat oleh script, boleh diubah sedikit)

| Kolom        | Isi                                                                  |
| ------------ | -------------------------------------------------------------------- |
| `kode`       | Kode barang Accurate. Tidak ditampilkan di website.                  |
| `kategori`   | Kategori website.                                                    |
| `jenis`      | Kategori Accurate, mis. `Spandek Pasir`.                             |
| `nama`       | Nama barang yang tampil.                                             |
| `satuan`     | Mis. `batang`, `lembar`.                                             |
| `kata_kunci` | Tambahan kata kunci khusus barang ini (boleh diisi manual).          |
| `tampil`     | `ya` atau `tidak`. Ubah ke `tidak` untuk menyembunyikan satu barang. |

Kalau ada isian yang salah, `npm run build` gagal dan menyebut nomor barisnya.

## `produk.ts`

Nama kategori website, ringkasan, dan urutannya. Menambah kategori website baru dilakukan di sini dulu, baru dipakai di `pemetaan-kategori.csv`.
