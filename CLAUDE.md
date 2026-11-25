# Website Galaxy Baja

## Tentang proyek

- Galaxy Baja adalah toko material bangunan dengan beberapa outlet. Produk utama: atap PVC, baja ringan dan besi profil (hollow, siku, dll.), besi beton, dan plafon PVC.
- Tujuan website: membuat calon pembeli percaya, menemukan outlet terdekat, lalu menghubungi lewat WhatsApp.
- Website ini **bukan toko online**. Tidak ada harga, pembayaran, login, atau penyimpanan data pengunjung di server. Nego, pesanan, dan pembayaran terjadi di WhatsApp.
- Pengecualian yang disetujui (2026-11-25): **"Daftar Tanya"**. Pengunjung boleh mengumpulkan beberapa produk beserta jumlahnya, lalu satu tombol mengirim rinciannya ke WhatsApp. Tanpa harga dan tanpa tombol bayar. Daftar hanya disimpan di browser pengunjung sendiri (`localStorage`), tidak pernah dikirim ke server.
- Pengunjung: pemilik rumah yang membangun atau renovasi, tukang, kontraktor dan proyek, toko lain. Kebanyakan membuka dari HP.
- Brief lengkap: https://claude.ai/artifact/QGokCSXwB3NTLL5umZfbx7

## Teknologi

- Website statis dengan Astro, dibangun dari template open source: AstroWind.
- Perintah utama:
  - `npm install` untuk memasang komponen
  - `npm run dev` untuk menjalankan di localhost
  - `npm run build` untuk membuat versi jadi
- Hosting dan domain belum diputuskan.

## Struktur halaman (versi pertama)

1. Beranda: judul yang langsung menyebut apa yang dijual, tombol WhatsApp, kategori produk, keunggulan, outlet, ajakan minta penawaran.
2. Produk: kategori dengan foto, penjelasan singkat, varian umum, tombol tanya stok dan harga lewat WhatsApp.
3. Outlet: daftar outlet, lalu satu halaman per outlet berisi alamat, jam buka, peta, petunjuk arah, area pengiriman, dan WhatsApp outlet.
4. Proyek dan kontraktor: kemampuan pasok jumlah besar, pengiriman ke lokasi proyek, minta penawaran lewat WhatsApp.
5. Tentang kami: cerita singkat, tim, armada pengiriman.
6. Kontak: semua jalur kontak dan media sosial.

## Aturan kerja

1. Bahasa website: Indonesia. Nada: profesional dan ramah, kalimat pendek.
2. Rancang untuk HP dulu (mobile-first), lalu pastikan rapi di PC.
3. Data produk, outlet, dan kontak disimpan di file data terpisah. Jangan menulis data langsung di halaman.
4. Semua tombol WhatsApp memakai format resmi `wa.me` dengan nomor dari file data, bukan ditulis berulang di banyak tempat.
5. Tidak ada database, login, atau penyimpanan data pengunjung di server. Satu-satunya penyimpanan di browser pengunjung adalah isi "Daftar Tanya".
6. API key dan password wajib dibaca dari `.env`. Jangan pernah ditulis di kode.
7. Sebelum memasang paket npm baru, sebutkan nama paket dan alasannya, lalu tunggu persetujuan.
8. Sebelum mengubah kode, jelaskan rencananya dulu. Satu tugas per permintaan.
9. Jangan mengubah bagian yang tidak diminta. Kalau menemukan masalah lain, laporkan saja.
10. Setiap selesai, sebutkan file yang berubah dan cara mengujinya (di tampilan HP dan PC).
11. Jangan membuat commit atau push tanpa persetujuan.

## Cara bekerja dengan pemilik proyek

- Pemilik proyek berlatar belakang manajemen, bukan IT, dan sedang belajar programming. Jelaskan dalam bahasa Indonesia sederhana.
- Setiap istilah teknis baru dijelaskan singkat beserta kepanjangan atau arti kata aslinya.
- Di awal setiap sesi, baca `PROGRES.md`. Di akhir setiap sesi, perbarui `PROGRES.md`: apa yang selesai, keputusan yang diambil, dan langkah berikutnya.
