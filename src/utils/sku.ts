// Pembaca daftar SKU dari src/data/sku.csv (dibaca saat build, bukan di HP pengunjung).
// sku.csv dibuat oleh script impor dari export Accurate: lihat src/data/README.md.
import isiCsv from '~/data/sku.csv?raw';
import isiPemetaan from '~/data/pemetaan-kategori.csv?raw';
import { kategoriProduk } from '~/data/produk';
import { csvKeObjek } from './csv';

export interface Sku {
  kode: string;
  /** Slug kategori website dari produk.ts, mis. 'atap'. */
  kategori: string;
  kategoriNama: string;
  /** Jenis = kategori Accurate, mis. 'Spandek Pasir'. */
  jenis: string;
  nama: string;
  satuan: string;
  kataKunci: string[];
}

const KOLOM_WAJIB = ['kode', 'kategori', 'jenis', 'nama', 'satuan', 'tampil'] as const;
const rapikan = (s: string) => s.trim().toLowerCase();
const pisahKoma = (s: string) =>
  s
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);

// Kata kunci per jenis dari pemetaan-kategori.csv, mis. BESI PROFIL → hollow, besi kotak, ...
const kataKunciJenis = new Map(
  csvKeObjek(isiPemetaan).map(({ isi }) => [rapikan(isi.kategori_accurate ?? ''), pisahKoma(isi.kata_kunci ?? '')])
);

function bacaSku(): Sku[] {
  const baris = csvKeObjek(isiCsv);
  if (baris.length === 0) throw new Error('sku.csv kosong.');
  for (const k of KOLOM_WAJIB) {
    if (!(k in baris[0].isi)) throw new Error(`sku.csv: kolom "${k}" tidak ada di baris judul.`);
  }

  const kodeTerpakai = new Set<string>();
  const daftar: Sku[] = [];
  for (const { nomor, isi } of baris) {
    for (const k of KOLOM_WAJIB) {
      if (!isi[k]) throw new Error(`sku.csv baris ${nomor}: kolom "${k}" kosong.`);
    }
    const tampil = rapikan(isi.tampil);
    if (tampil !== 'ya' && tampil !== 'tidak') {
      throw new Error(`sku.csv baris ${nomor}: kolom "tampil" harus "ya" atau "tidak".`);
    }
    if (kodeTerpakai.has(isi.kode)) {
      throw new Error(`sku.csv baris ${nomor}: kode "${isi.kode}" dipakai lebih dari sekali.`);
    }
    kodeTerpakai.add(isi.kode);

    const kategori = kategoriProduk.find(
      (k) => rapikan(k.nama) === rapikan(isi.kategori) || k.slug === rapikan(isi.kategori)
    );
    if (!kategori) {
      throw new Error(
        `sku.csv baris ${nomor}: kategori "${isi.kategori}" tidak dikenal. Pilihan: ${kategoriProduk.map((k) => k.nama).join(', ')}.`
      );
    }
    if (tampil === 'tidak') continue;

    daftar.push({
      kode: isi.kode,
      kategori: kategori.slug,
      kategoriNama: kategori.nama,
      jenis: isi.jenis,
      nama: isi.nama,
      satuan: isi.satuan,
      kataKunci: [...pisahKoma(isi.kata_kunci ?? ''), ...(kataKunciJenis.get(rapikan(isi.jenis)) ?? [])],
    });
  }

  // Urutkan mengikuti urutan kategori di produk.ts (urutan di dalam kategori tetap seperti di file).
  const urutan = new Map(kategoriProduk.map((k, i) => [k.slug, i]));
  return daftar.sort((a, b) => (urutan.get(a.kategori) ?? 0) - (urutan.get(b.kategori) ?? 0));
}

/** Semua SKU yang tampil (kolom tampil = ya). */
export const daftarSku: Sku[] = bacaSku();

/** Daftar jenis (kategori Accurate) di satu kategori website, urut dari yang barangnya paling banyak. */
export function jenisDiKategori(slugKategori: string): string[] {
  const hitung = new Map<string, number>();
  for (const s of daftarSku) if (s.kategori === slugKategori) hitung.set(s.jenis, (hitung.get(s.jenis) ?? 0) + 1);
  return [...hitung.entries()].sort((a, b) => b[1] - a[1]).map(([j]) => j);
}

/** Semua SKU di satu kategori website. */
export const skuDiKategori = (slugKategori: string) => daftarSku.filter((s) => s.kategori === slugKategori);

/**
 * Contoh barang untuk ditampilkan di halaman Semua Produk: diambil bergiliran dari tiap jenis
 * (jenis dengan barang terbanyak dulu), supaya contohnya beragam.
 */
export function contohBarang(slugKategori: string, jumlah: number): Sku[] {
  const perJenis = jenisDiKategori(slugKategori).map((j) => skuDiKategori(slugKategori).filter((s) => s.jenis === j));
  const hasil: Sku[] = [];
  for (let i = 0; hasil.length < jumlah && perJenis.some((d) => d[i]); i++) {
    for (const d of perJenis) if (d[i] && hasil.length < jumlah) hasil.push(d[i]);
  }
  return hasil;
}

/** Jenis dengan barang lebih dari ini dikelompokkan lagi menurut kata pertama nama (merk/seri). */
export const BATAS_SERI = 40;

/** Kata pertama nama barang, mis. 'SAGE CPHF1-190 6M' → 'SAGE'. Dipakai sebagai seri/merk kasar. */
export const seriBarang = (s: Pick<Sku, 'nama'>) => s.nama.split(/\s+/)[0].toUpperCase();

/** Daftar seri di satu jenis (hanya untuk jenis besar), urut dari yang barangnya paling banyak. Seri dengan 1 barang tidak dimasukkan. */
export function seriDiJenis(slugKategori: string, jenis: string): string[] {
  const barang = skuDiKategori(slugKategori).filter((s) => s.jenis === jenis);
  if (barang.length <= BATAS_SERI) return [];
  const hitung = new Map<string, number>();
  for (const s of barang) hitung.set(seriBarang(s), (hitung.get(seriBarang(s)) ?? 0) + 1);
  return [...hitung.entries()]
    .filter(([, n]) => n > 1)
    .sort((a, b) => b[1] - a[1])
    .map(([seri]) => seri);
}
