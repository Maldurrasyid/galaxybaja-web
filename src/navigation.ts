import { getPermalink } from './utils/permalinks';

// Menu Galaxy Baja (versi pertama: Beranda, Produk, Tentang Kami).
// "Produk" sudah dipasang walau halamannya belum dibuat (sementara membuka 404).
export const headerData = {
  links: [
    { text: 'Beranda', href: getPermalink('/') },
    { text: 'Produk', href: getPermalink('/produk') },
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
  ],
  secondaryLinks: [],
  socialLinks: [],
  footNote: '2026 Galaxy Baja',
};
