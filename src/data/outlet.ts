// Daftar outlet Galaxy Baja. Satu blok { ... } = satu outlet.
// MASIH DATA CONTOH: semua nama, alamat, dan nomor palsu. Ganti dengan data asli di Tahap C.

export interface JamBuka {
  /** Contoh: 'Senin–Sabtu' */
  hari: string;
  /** Contoh: '08.00–17.00' atau 'Tutup' */
  jam: string;
}

export interface Outlet {
  /** Kode singkat tanpa spasi, huruf kecil. Dipakai untuk alamat halaman, mis. 'bekasi'. */
  slug: string;
  nama: string;
  alamat: string;
  kota: string;
  jamBuka: JamBuka[];
  /** Nomor WhatsApp outlet ini. */
  whatsapp: string;
  telepon?: string;
  /** Link "Bagikan" dari Google Maps (maps.app.goo.gl/...). Tidak perlu API key. */
  linkGoogleMaps: string;
  /** Patokan singkat untuk memudahkan pembeli, mis. 'Seberang SPBU, sebelah Indomaret'. */
  petunjukArah?: string;
  /** Daerah yang bisa dikirim dari outlet ini. */
  areaPengiriman: string[];
}

export const daftarOutlet: Outlet[] = [
  {
    slug: 'contoh-1',
    nama: 'Outlet Contoh 1',
    alamat: 'Jl. Contoh No. 1',
    kota: 'Kota Contoh',
    jamBuka: [
      { hari: 'Senin–Sabtu', jam: '08.00–17.00' },
      { hari: 'Minggu', jam: 'Tutup' },
    ],
    whatsapp: '0812-0000-0002',
    linkGoogleMaps: 'https://maps.google.com/?q=Monas+Jakarta',
    petunjukArah: 'Patokan contoh: dekat pasar.',
    areaPengiriman: ['Kecamatan Contoh A', 'Kecamatan Contoh B'],
  },
  {
    slug: 'contoh-2',
    nama: 'Outlet Contoh 2',
    alamat: 'Jl. Contoh No. 2',
    kota: 'Kota Contoh',
    jamBuka: [
      { hari: 'Senin–Sabtu', jam: '08.00–17.00' },
      { hari: 'Minggu', jam: '08.00–12.00' },
    ],
    whatsapp: '0812-0000-0003',
    linkGoogleMaps: 'https://maps.google.com/?q=Monas+Jakarta',
    areaPengiriman: ['Kecamatan Contoh C', 'Kecamatan Contoh D'],
  },
];
