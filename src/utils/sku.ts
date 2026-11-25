// Pembaca daftar SKU dari src/data/sku.csv (dibaca saat build, bukan di HP pengunjung).
// Cara mengisi file: lihat src/data/README.md.
import isiCsv from '~/data/sku.csv?raw';
import { kategoriProduk } from '~/data/produk';

export interface Sku {
  kode: string;
  /** Slug kategori dari produk.ts, mis. 'atap'. */
  kategori: string;
  kategoriNama: string;
  jenis: string;
  merk: string;
  ukuran: string;
  satuan: string;
  kataKunci: string[];
}

const KOLOM_WAJIB = ['kode', 'kategori', 'jenis', 'ukuran', 'satuan', 'tampil'] as const;

/** Memecah teks CSV jadi baris dan kolom. Mendukung tanda kutip, pemisah ';' atau ','. */
function pecahCsv(teks: string): string[][] {
  teks = teks.replace(/^﻿/, '');
  const barisPertama = teks.split(/\r?\n/, 1)[0] ?? '';
  const pemisah = (barisPertama.match(/;/g)?.length ?? 0) >= (barisPertama.match(/,/g)?.length ?? 0) ? ';' : ',';

  const hasil: string[][] = [];
  let baris: string[] = [];
  let sel = '';
  let dalamKutip = false;
  for (let i = 0; i < teks.length; i++) {
    const c = teks[i];
    if (dalamKutip) {
      if (c === '"' && teks[i + 1] === '"') {
        sel += '"';
        i++;
      } else if (c === '"') dalamKutip = false;
      else sel += c;
    } else if (c === '"') dalamKutip = true;
    else if (c === pemisah) {
      baris.push(sel);
      sel = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && teks[i + 1] === '\n') i++;
      baris.push(sel);
      hasil.push(baris);
      baris = [];
      sel = '';
    } else sel += c;
  }
  if (sel !== '' || baris.length > 0) {
    baris.push(sel);
    hasil.push(baris);
  }
  return hasil.filter((b) => b.some((s) => s.trim() !== ''));
}

const rapikan = (s: string) => s.trim().toLowerCase();

function bacaSku(): Sku[] {
  const [judul, ...isi] = pecahCsv(isiCsv);
  if (!judul) throw new Error('sku.csv kosong.');
  const kolom = judul.map(rapikan);
  for (const k of KOLOM_WAJIB) {
    if (!kolom.includes(k)) throw new Error(`sku.csv: kolom "${k}" tidak ada di baris judul.`);
  }
  const ambil = (baris: string[], nama: string) => (baris[kolom.indexOf(nama)] ?? '').trim();

  const kodeTerpakai = new Set<string>();
  const daftar: Sku[] = [];
  isi.forEach((baris, i) => {
    const nomor = i + 2; // nomor baris seperti di Excel (baris 1 = judul)
    for (const k of KOLOM_WAJIB) {
      if (!ambil(baris, k)) throw new Error(`sku.csv baris ${nomor}: kolom "${k}" kosong.`);
    }
    const tampil = rapikan(ambil(baris, 'tampil'));
    if (tampil !== 'ya' && tampil !== 'tidak') {
      throw new Error(`sku.csv baris ${nomor}: kolom "tampil" harus "ya" atau "tidak".`);
    }
    const kode = ambil(baris, 'kode');
    if (kodeTerpakai.has(kode)) throw new Error(`sku.csv baris ${nomor}: kode "${kode}" dipakai lebih dari sekali.`);
    kodeTerpakai.add(kode);

    const namaKategori = ambil(baris, 'kategori');
    const kategori = kategoriProduk.find(
      (k) => rapikan(k.nama) === rapikan(namaKategori) || k.slug === rapikan(namaKategori)
    );
    if (!kategori) {
      throw new Error(
        `sku.csv baris ${nomor}: kategori "${namaKategori}" tidak dikenal. Pilihan: ${kategoriProduk.map((k) => k.nama).join(', ')}.`
      );
    }
    if (tampil === 'tidak') return;

    daftar.push({
      kode,
      kategori: kategori.slug,
      kategoriNama: kategori.nama,
      jenis: ambil(baris, 'jenis'),
      merk: ambil(baris, 'merk'),
      ukuran: ambil(baris, 'ukuran'),
      satuan: ambil(baris, 'satuan'),
      kataKunci: ambil(baris, 'kata_kunci')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
  });

  // Urutkan mengikuti urutan kategori di produk.ts.
  const urutan = new Map(kategoriProduk.map((k, i) => [k.slug, i]));
  return daftar.sort((a, b) => (urutan.get(a.kategori) ?? 0) - (urutan.get(b.kategori) ?? 0));
}

/** Semua SKU yang tampil (kolom tampil = ya). */
export const daftarSku: Sku[] = bacaSku();

/** Nama lengkap SKU untuk ditampilkan dan untuk pesan WhatsApp, mis. 'Atap Spandek Merk B Tebal 0,35 mm'. */
export const namaSku = (s: Pick<Sku, 'jenis' | 'merk' | 'ukuran'>) =>
  [s.jenis, s.merk, s.ukuran].filter(Boolean).join(' ');
