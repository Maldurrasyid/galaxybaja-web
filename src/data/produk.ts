// Kategori produk Galaxy Baja yang tampil di website (menu, kotak kategori di beranda, halaman Produk).
// Daftar barangnya ada di sku.csv (diimpor dari Accurate). Kategori Accurate dipetakan ke kategori
// di bawah ini lewat pemetaan-kategori.csv, dan tampil sebagai "jenis" di dalamnya.
// Harga sengaja TIDAK ditulis: nego dan harga lewat WhatsApp.
// Foto: nanti diisi saat foto asli tersedia (B5 / Tahap C).

export interface KategoriProduk {
  /** Kode singkat tanpa spasi, huruf kecil. Dipakai untuk alamat halaman, mis. /produk/atap. */
  slug: string;
  /** Harus sama persis dengan kolom kategori_website di pemetaan-kategori.csv. */
  nama: string;
  ringkasan: string;
}

export const kategoriProduk: KategoriProduk[] = [
  { slug: 'atap', nama: 'Atap', ringkasan: 'Atap PVC, spandek, polikarbonat, genteng, nok, dan talang.' },
  {
    slug: 'baja-ringan',
    nama: 'Baja Ringan',
    ringkasan: 'Kanal C dan reng untuk rangka atap yang kuat dan anti rayap.',
  },
  { slug: 'besi-profil', nama: 'Besi Profil', ringkasan: 'Hollow, siku, CNP, UNP, pipa, plat, dan baja berat.' },
  {
    slug: 'besi-beton',
    nama: 'Besi Beton',
    ringkasan: 'Besi tulangan polos dan ulir untuk kolom, balok, dan pondasi.',
  },
  { slug: 'wiremesh', nama: 'Wiremesh', ringkasan: 'Jaring besi untuk lantai cor, dak, dan jalan beton.' },
  { slug: 'bondek', nama: 'Bondek', ringkasan: 'Pelat lantai baja, pengganti papan bekisting untuk cor dak.' },
  {
    slug: 'plafon-interior',
    nama: 'Plafon dan Interior',
    ringkasan: 'Plafon PVC, lis, wallpanel, WPC, papan plafon, dan rangkanya.',
  },
  {
    slug: 'aksesoris',
    nama: 'Aksesoris dan Pengikat',
    ringkasan: 'Baut, sekrup, dinabolt, paku, kawat, sealant, dan dempul.',
  },
];
