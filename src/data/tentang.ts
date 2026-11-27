// Isi halaman Tentang Kami (/tentang).
// MASIH TEKS CONTOH: ganti kalimat, angka, dan daftar di bawah ini dengan data asli Galaxy Baja.
// Data outlet (alamat, jam buka, WhatsApp, peta, area kirim) diambil dari src/data/outlet.ts, bukan dari sini.
//
// Foto: taruh file di src/assets/images/tentang/, lalu tulis nama filenya di kolom `foto`, mis. 'toko.jpg'.
// Kalau foto belum ada atau namanya salah, halaman menampilkan kotak pengganti.

export interface Kendaraan {
  /** Mis. 'Pikap' atau 'Truk engkel'. */
  jenis: string;
  jumlah: number;
  /** Mis. 'Cocok untuk baja ringan, hollow, dan atap sampai 6 m'. */
  keterangan: string;
  foto?: string;
}

export interface AnggotaTim {
  nama: string;
  /** Mis. 'Pemilik' atau 'Kepala gudang'. */
  peran: string;
  foto?: string;
}

export const tentang = {
  /** Kalimat singkat di bawah judul halaman. */
  pembuka: 'Toko material bangunan untuk rumah, renovasi, dan proyek. Stok lengkap, pesan cukup lewat WhatsApp.',
  fotoToko: 'toko.jpg',

  /** Tahun mulai berjualan. Kosongkan ('') kalau tidak mau ditampilkan. */
  tahunBerdiri: '2015',

  /** Cerita singkat, satu baris = satu paragraf. */
  cerita: [
    'Galaxy Baja berawal dari satu toko kecil yang melayani tukang dan pemilik rumah di sekitar kami.',
    'Sekarang kami punya beberapa outlet dengan stok atap, baja ringan, besi, plafon, dan perlengkapannya.',
    'Yang kami jaga dari dulu: barang sesuai pesanan, harga jelas di awal, dan pengiriman tepat waktu.',
  ],

  /** Langkah memesan, untuk pengunjung yang baru pertama kali. */
  caraPesan: [
    {
      judul: 'Pilih barang',
      isi: 'Lihat katalog, lalu masukkan barang dan jumlahnya ke keranjang.',
      ikon: 'tabler:list-search',
    },
    {
      judul: 'Kirim lewat WhatsApp',
      isi: 'Satu tombol mengirim daftar barang ke admin kami.',
      ikon: 'tabler:brand-whatsapp',
    },
    {
      judul: 'Konfirmasi stok dan harga',
      isi: 'Admin membalas dengan ketersediaan, harga, dan ongkos kirim.',
      ikon: 'tabler:message-check',
    },
    {
      judul: 'Kirim atau ambil',
      isi: 'Barang diantar ke lokasi Anda atau diambil langsung di outlet.',
      ikon: 'tabler:truck-delivery',
    },
  ],

  armada: {
    keterangan: 'Material diantar dengan armada sendiri ke rumah atau lokasi proyek.',
    kendaraan: [
      {
        jenis: 'Pikap',
        jumlah: 3,
        keterangan: 'Untuk pesanan eceran dan barang sampai 6 m.',
        foto: 'armada-pikap.jpg',
      },
      {
        jenis: 'Truk engkel',
        jumlah: 1,
        keterangan: 'Untuk pesanan proyek dalam jumlah besar.',
        foto: 'armada-truk.jpg',
      },
    ] as Kendaraan[],
  },

  /** Kosongkan daftar ini ([]) supaya bagian Tim tidak tampil. */
  tim: [] as AnggotaTim[],
};
