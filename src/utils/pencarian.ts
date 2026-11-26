// Aturan mencocokkan kata yang diketik pengunjung dengan nama barang.
// Dipakai di HP pengunjung oleh kolom cari (CariProduk) dan kolom saring di etalase (Etalase).

/** Menyamakan cara tulis: huruf kecil, '×' jadi 'x', '0,35' jadi '0.35', '40x40' jadi '40 x 40'. */
export const normal = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/×/g, 'x')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/(\d)\s*x\s*(?=\d)/g, '$1 x ')
    .replace(/[^a-z0-9.]+/g, ' ')
    .trim();

/**
 * Mengubah kata yang diketik menjadi fungsi pencocok untuk teks barang (yang sudah di-`normal`).
 * Ukuran seperti "40 x 40" dicocokkan utuh (supaya tidak ikut menampilkan "20 x 40"),
 * kata lain cukup terkandung di teks barang.
 */
export function buatPencocok(kata: string): (teksBarang: string) => boolean {
  const ukuran: string[] = [];
  const sisa = normal(kata).replace(/\d+(?:\.\d+)?(?: x \d+(?:\.\d+)?)+/g, (u) => {
    ukuran.push(` ${u} `);
    return ' ';
  });
  const potongan = sisa.split(' ').filter(Boolean);
  return (teks) => ukuran.every((u) => ` ${teks} `.includes(u)) && potongan.every((p) => teks.includes(p));
}
