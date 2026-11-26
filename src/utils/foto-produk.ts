// Mencari foto barang di src/assets/images/produk/.
// Urutan: foto khusus barang (nama file = kode barang, mis. BR-0002.jpg),
// lalu foto jenis (nama file = nama jenis huruf kecil dengan tanda hubung, mis. spandek-pasir.jpg).
// Kalau tidak ada, kartu barang memakai gambar pengganti (ikon kategori).
import type { ImageMetadata } from 'astro';

const semuaFoto = import.meta.glob<{ default: ImageMetadata }>('~/assets/images/produk/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

const peta = new Map(
  Object.entries(semuaFoto).map(([path, modul]) => [
    path
      .split('/')
      .pop()!
      .replace(/\.[^.]+$/, '')
      .toLowerCase(),
    modul.default,
  ])
);

export const namaFileJenis = (jenis: string) =>
  jenis
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export function fotoBarang(kode: string, jenis: string): ImageMetadata | undefined {
  return peta.get(kode.toLowerCase()) ?? peta.get(namaFileJenis(jenis));
}
