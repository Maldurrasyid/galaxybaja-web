import { kategoriProduk } from './data/produk';
import { getPermalink } from './utils/permalinks';

// Menu Galaxy Baja (versi pertama: Beranda, Produk, Tentang Kami).
// Daftar kategori di dropdown Produk dan di footer diambil otomatis dari src/data/produk.ts.
const halamanKategori = kategoriProduk.map((k) => ({ text: k.nama, href: getPermalink(`/produk/${k.slug}`) }));

export const headerData = {
  links: [
    { text: 'Beranda', href: getPermalink('/') },
    {
      text: 'Produk',
      // `href` di sini tidak jadi link (Produk membuka dropdown), tapi dipakai untuk menyorot
      // "Produk" saat membuka /produk atau /produk/[kategori].
      href: getPermalink('/produk'),
      links: [{ text: 'Semua Produk', href: getPermalink('/produk') }, ...halamanKategori],
    },
    { text: 'Tentang Kami', href: getPermalink('/tentang') },
  ],
  actions: [],
};

export const footerData = {
  links: [
    {
      title: 'Halaman',
      links: [
        { text: 'Beranda', href: getPermalink('/') },
        { text: 'Produk', href: getPermalink('/produk') },
        { text: 'Tentang Kami', href: getPermalink('/tentang') },
      ],
    },
    {
      title: 'Produk',
      links: halamanKategori,
    },
  ],
  secondaryLinks: [],
  socialLinks: [],
  footNote: '2026 Galaxy Baja',
};
