// Katalog produk Galaxy Baja, disusun 2 tingkat: Kategori → Jenis.
// Contoh: Atap → Spandek → ukuran/varian umum.
// Harga sengaja TIDAK ditulis: nego dan harga lewat WhatsApp.
// MASIH DATA CONTOH: daftar jenis dan varian diisi contoh umum. Lengkapi dengan data asli di Tahap C.
// Foto: nanti diisi saat foto asli tersedia (B5 / Tahap C).

export interface JenisProduk {
  /** Kode singkat tanpa spasi, huruf kecil, unik di dalam kategorinya. */
  slug: string;
  nama: string;
  ringkasan?: string;
  /** Ukuran/ketebalan/tipe yang umum tersedia. */
  varian: string[];
  /** Satuan jual, mis. 'lembar', 'batang', 'kg'. */
  satuan: string;
}

export interface KategoriProduk {
  /** Kode singkat tanpa spasi, huruf kecil. Dipakai untuk alamat halaman, mis. /produk/atap. */
  slug: string;
  nama: string;
  ringkasan: string;
  jenis: JenisProduk[];
}

export const kategoriProduk: KategoriProduk[] = [
  {
    slug: 'atap',
    nama: 'Atap',
    ringkasan: 'Pilihan atap untuk rumah, ruko, gudang, dan kanopi.',
    jenis: [
      {
        slug: 'upvc',
        nama: 'Atap UPVC',
        ringkasan: 'Tidak berkarat, meredam panas dan suara hujan.',
        varian: ['Tebal 2 mm', 'Tebal 3 mm'],
        satuan: 'lembar',
      },
      {
        slug: 'spandek',
        nama: 'Atap Spandek',
        ringkasan: 'Atap logam ringan, cocok untuk gudang dan ruko.',
        varian: ['Tebal 0,30 mm', 'Tebal 0,35 mm', 'Tebal 0,40 mm'],
        satuan: 'meter',
      },
      {
        slug: 'poly',
        nama: 'Atap Poly (Polikarbonat)',
        ringkasan: 'Tembus cahaya, untuk kanopi dan skylight.',
        varian: ['Bening', 'Gelap'],
        satuan: 'lembar',
      },
      {
        slug: 'tile-pvc',
        nama: 'Tile PVC',
        ringkasan: 'Atap PVC bermotif genteng.',
        varian: ['Merah', 'Hitam', 'Cokelat'],
        satuan: 'lembar',
      },
    ],
  },
  {
    slug: 'baja-ringan',
    nama: 'Baja Ringan',
    ringkasan: 'Rangka atap baja ringan yang kuat dan anti rayap.',
    jenis: [
      { slug: 'kanal-c', nama: 'Kanal C', varian: ['C 75 tebal 0,75 mm', 'C 75 tebal 1,00 mm'], satuan: 'batang' },
      { slug: 'reng', nama: 'Reng', varian: ['Tebal 0,45 mm'], satuan: 'batang' },
    ],
  },
  {
    slug: 'besi-profil',
    nama: 'Besi Profil',
    ringkasan: 'Besi hollow, siku, dan profil lain untuk rangka dan konstruksi.',
    jenis: [
      { slug: 'hollow', nama: 'Besi Hollow', varian: ['20 x 40', '40 x 40', '40 x 60'], satuan: 'batang' },
      { slug: 'siku', nama: 'Besi Siku', varian: ['30 x 30', '40 x 40', '50 x 50'], satuan: 'batang' },
      { slug: 'cnp', nama: 'Besi CNP', varian: ['CNP 100', 'CNP 125', 'CNP 150'], satuan: 'batang' },
      { slug: 'unp', nama: 'Besi UNP', varian: ['UNP 100', 'UNP 150'], satuan: 'batang' },
    ],
  },
  {
    slug: 'besi-beton',
    nama: 'Besi Beton',
    ringkasan: 'Besi tulangan untuk kolom, balok, dan pondasi.',
    jenis: [
      { slug: 'polos', nama: 'Besi Beton Polos', varian: ['8 mm', '10 mm', '12 mm'], satuan: 'batang' },
      { slug: 'ulir', nama: 'Besi Beton Ulir', varian: ['10 mm', '13 mm', '16 mm'], satuan: 'batang' },
    ],
  },
  {
    slug: 'wiremesh',
    nama: 'Wiremesh',
    ringkasan: 'Jaring besi untuk lantai cor, dak, dan jalan beton.',
    jenis: [
      { slug: 'lembaran', nama: 'Wiremesh Lembaran', varian: ['M6', 'M8', 'M10'], satuan: 'lembar' },
      { slug: 'roll', nama: 'Wiremesh Roll', varian: ['M4', 'M5'], satuan: 'roll' },
    ],
  },
  {
    slug: 'bondek',
    nama: 'Bondek',
    ringkasan: 'Pelat lantai baja, pengganti papan bekisting untuk cor dak.',
    jenis: [{ slug: 'bondek', nama: 'Bondek', varian: ['Tebal 0,65 mm', 'Tebal 0,75 mm'], satuan: 'meter' }],
  },
  {
    slug: 'plafon-pvc',
    nama: 'Plafon PVC',
    ringkasan: 'Plafon rapi, tahan air, dan tanpa perlu dicat.',
    jenis: [{ slug: 'plafon-pvc', nama: 'Plafon PVC', varian: ['Lebar 20 cm', 'Lebar 25 cm'], satuan: 'batang' }],
  },
  {
    slug: 'aksesoris',
    nama: 'Aksesoris dan Pengikat',
    ringkasan: 'Baut, sekrup, kawat, paku, dan perlengkapan pemasangan.',
    jenis: [
      { slug: 'baut', nama: 'Baut dan Sekrup', varian: ['Sekrup baja ringan', 'Baut dynabolt'], satuan: 'pcs' },
      { slug: 'kawat', nama: 'Kawat Bendrat', varian: ['Gulungan'], satuan: 'kg' },
      { slug: 'paku', nama: 'Paku', varian: ['2 cm', '5 cm', '7 cm'], satuan: 'kg' },
    ],
  },
];
