import { getPermalink } from './utils/permalinks';

// Menu sementara (B1). Menu lengkap 6 halaman dibuat di langkah B2.
export const headerData = {
  links: [
    { text: 'Beranda', href: getPermalink('/') },
    { text: 'Tentang', href: getPermalink('/about') },
    { text: 'Kontak', href: getPermalink('/contact') },
  ],
  actions: [],
};

export const footerData = {
  links: [
    {
      title: 'Halaman',
      links: [
        { text: 'Beranda', href: getPermalink('/') },
        { text: 'Tentang', href: getPermalink('/about') },
        { text: 'Kontak', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [{ ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/arthelokyo/astrowind' }],
  footNote: `
    Made by <a class="text-blue-600 underline dark:text-muted" href="https://arthelokyo.com"> Arthelokyo</a> · All rights reserved.
  `,
};
