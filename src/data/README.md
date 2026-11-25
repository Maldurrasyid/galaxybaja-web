# Cara mengisi data produk

## Daftar SKU (`sku.csv`)

Satu baris = satu SKU. Buka dengan Excel, ubah, lalu **Save As → CSV**. Pemisah kolom boleh titik koma (`;`, bawaan Excel berbahasa Indonesia) atau koma (`,`).

| Kolom        | Wajib | Isi                                                                                                       |
| ------------ | ----- | --------------------------------------------------------------------------------------------------------- |
| `kode`       | ya    | Kode barang (mis. dari Accurate). Tidak ditampilkan di website, hanya untuk mencocokkan data. Harus unik. |
| `kategori`   | ya    | Harus sama dengan salah satu nama kategori di `produk.ts`, mis. `Atap`, `Besi Profil`.                    |
| `jenis`      | ya    | Mis. `Atap Spandek`, `Besi Hollow`.                                                                       |
| `merk`       | tidak | Boleh kosong.                                                                                             |
| `ukuran`     | ya    | Ukuran/spesifikasi, mis. `40 x 40 x 1,2 mm x 6 m`.                                                        |
| `satuan`     | ya    | Mis. `lembar`, `batang`, `kg`.                                                                            |
| `kata_kunci` | tidak | Sebutan lain yang sering diketik pembeli, dipisah koma, mis. `holo, besi kotak`.                          |
| `tampil`     | ya    | `ya` atau `tidak`. Pakai `tidak` untuk menyembunyikan tanpa menghapus baris.                              |

**Jangan** menambahkan kolom harga atau stok: harga dan stok ditanyakan lewat WhatsApp.

Kalau ada isian yang salah (kategori tidak dikenal, kolom wajib kosong, kode ganda), `npm run build` akan gagal dan menyebut nomor barisnya.

## Kategori (`produk.ts`)

Nama kategori, ringkasan, dan urutan tampil. Menambah kategori baru dilakukan di sini dulu, baru dipakai di `sku.csv`.
