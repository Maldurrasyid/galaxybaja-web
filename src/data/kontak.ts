// Data kontak utama Galaxy Baja.
// MASIH DATA CONTOH: nomor dan alamat di bawah ini palsu. Ganti dengan data asli di Tahap C.
// Nomor boleh ditulis bebas (0812-..., +62 812 ..., 62812...). Rumus di src/utils/whatsapp.ts
// akan merapikannya otomatis menjadi format wa.me.

export interface Kontak {
  namaUsaha: string;
  /** Nomor WhatsApp utama. Dipakai tombol "tanya stok dan harga" di halaman Produk dan beranda. */
  whatsappUtama: string;
  telepon?: string;
  email?: string;
  /** Link lengkap ke akun media sosial. Kosongkan (hapus barisnya) kalau belum ada. */
  mediaSosial: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
  };
}

export const kontak: Kontak = {
  namaUsaha: 'Galaxy Baja',
  whatsappUtama: '0812-0000-0001',
  telepon: '021-0000-0001',
  email: 'halo@galaxybaja.example',
  mediaSosial: {
    instagram: 'https://www.instagram.com/contoh',
  },
};

// Kalimat pembuka otomatis saat pengunjung menekan tombol WhatsApp.
// Ubah kalimatnya di sini saja; semua tombol ikut berubah.
export const pesanWhatsApp = {
  umum: () => `Halo ${kontak.namaUsaha}, saya mau tanya produk.`,
  produk: (namaProduk: string) => `Halo ${kontak.namaUsaha}, saya mau tanya stok dan harga ${namaProduk}.`,
  outlet: (namaOutlet: string) => `Halo ${kontak.namaUsaha} ${namaOutlet}, saya mau tanya produk.`,
  penawaran: () => `Halo ${kontak.namaUsaha}, saya mau minta penawaran harga untuk proyek.`,
  /** Baris pertama pesan dari keranjang; di bawahnya otomatis ditambah daftar barang dan catatan. */
  keranjang: () => `Halo ${kontak.namaUsaha}, saya mau tanya stok dan harga:`,
};
