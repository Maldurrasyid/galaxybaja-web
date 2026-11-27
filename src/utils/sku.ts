// Pembaca daftar SKU dari src/data/sku.csv (dibaca saat build, bukan di HP pengunjung).
// sku.csv dibuat oleh script impor dari export Accurate: lihat src/data/README.md.
import isiCsv from '~/data/sku.csv?raw';
import isiPemetaan from '~/data/pemetaan-kategori.csv?raw';
import isiSeri from '~/data/seri.csv?raw';
import isiInfoBarang from '~/data/info-barang.csv?raw';
import { kategoriProduk } from '~/data/produk';
import { csvKeObjek } from './csv';

export interface Sku {
  kode: string;
  /** Slug kategori website dari produk.ts, mis. 'atap'. */
  kategori: string;
  kategoriNama: string;
  /** Jenis yang tampil (tombol jenis di etalase) = kolom kelompok di sku.csv, mis. 'Spandek Pasir' atau 'Lain-lain'. */
  jenis: string;
  nama: string;
  satuan: string;
  kataKunci: string[];
  /** Seri/merk: dari seri.csv (awalan nama) atau kata pertama nama. */
  seri: string;
  /** Keterangan seri dari seri.csv, mis. '8 mm · glossy / regular'. Kosong kalau tidak ada. */
  keterangan: string;
  /** Deskripsi dari Google Sheet "Info Barang" (info-barang.csv). Kosong kalau belum diisi. */
  deskripsi: string;
  /** Link foto dari Google Sheet "Info Barang". Kosong kalau belum diisi. */
  fotoUrl: string;
  /**
   * Pilihan panjang, hanya ada di kotak gabungan (barang yang sama tapi beda panjang, lihat gabungPanjang).
   * Nama di sini = nama lengkap barang (dipakai di keranjang dan pesan WhatsApp).
   */
  varian?: Varian[];
}

export interface Varian {
  /** Label pilihan, mis. '4 m' atau '2,4 m'. */
  panjang: string;
  kode: string;
  nama: string;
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

// Daftar seri dari seri.csv. Urutan baris = urutan tombol seri di etalase.
const daftarSeriTetap = csvKeObjek(isiSeri).map(({ isi }) => ({
  awalan: (isi.awalan_nama ?? '').toUpperCase(),
  nama: isi.nama_seri || (isi.awalan_nama ?? '').toUpperCase(),
  keterangan: isi.keterangan ?? '',
}));
const seriAwalanTerpanjang = [...daftarSeriTetap].sort((a, b) => b.awalan.length - a.awalan.length);

/** Seri barang: awalan terpanjang yang cocok di seri.csv; kalau tidak ada, kata pertama nama. */
function tentukanSeri(nama: string): Pick<Sku, 'seri' | 'keterangan'> {
  const cocok = seriAwalanTerpanjang.find((s) => s.awalan && nama.toUpperCase().startsWith(s.awalan));
  if (cocok) return { seri: cocok.nama, keterangan: cocok.keterangan };
  return { seri: nama.split(/\s+/)[0].toUpperCase(), keterangan: '' };
}

/**
 * Merapikan link foto dari sheet. Link Google Drive ("…/file/d/ID/view") diubah jadi link gambar
 * yang bisa ditampilkan. Selain https, link diabaikan.
 */
function rapikanLinkFoto(link: string): string {
  const s = link.trim();
  const idDrive = s.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]+)/)?.[1];
  if (idDrive) return `https://drive.google.com/thumbnail?id=${idDrive}&sz=w800`;
  return /^https:\/\/\S+$/.test(s) ? s : '';
}

// Deskripsi dan foto per kode barang dari Google Sheet "Info Barang" (salinannya: info-barang.csv).
const infoBarang = new Map(
  csvKeObjek(isiInfoBarang).map(({ isi }) => [
    (isi.kode ?? '').trim(),
    { deskripsi: (isi.deskripsi ?? '').trim(), fotoUrl: rapikanLinkFoto(isi.foto ?? '') },
  ])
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
      jenis: isi.kelompok || isi.jenis,
      nama: isi.nama,
      satuan: isi.satuan,
      // Kata kunci: tambahan manual + kategori Accurate asli (kolom jenis) beserta kata kuncinya di pemetaan,
      // supaya mis. "kasa plafon" tetap ketemu walaupun barangnya tampil di kelompok "Lain-lain".
      kataKunci: [...pisahKoma(isi.kata_kunci ?? ''), isi.jenis, ...(kataKunciJenis.get(rapikan(isi.jenis)) ?? [])],
      ...tentukanSeri(isi.nama),
      deskripsi: infoBarang.get(isi.kode)?.deskripsi ?? '',
      fotoUrl: infoBarang.get(isi.kode)?.fotoUrl ?? '',
    });
  }

  // Urutkan mengikuti urutan kategori di produk.ts (urutan di dalam kategori tetap seperti di file).
  const urutan = new Map(kategoriProduk.map((k, i) => [k.slug, i]));
  return daftar.sort((a, b) => (urutan.get(a.kategori) ?? 0) - (urutan.get(b.kategori) ?? 0));
}

/** Semua SKU yang tampil (kolom tampil = ya), satu per barang. Dipakai kolom cari. */
export const daftarSku: Sku[] = bacaSku();

// Panjang di nama barang, mis. "4M", "5 MTR", "6,0MTR". Bukan "8MM" (tebal) dan bukan "1M" (lebar bondek/spandek).
const POLA_PANJANG = /(?<![\d,.])(\d+(?:[,.]\d+)?)\s?(?:MTR|M)(?![A-Z0-9])/gi;
const angkaPanjang = (s: string) => Number(s.replace(',', '.'));

/**
 * Menggabungkan barang yang namanya persis sama kecuali panjangnya (mis. ALDERON 4MTR / 5MTR / 6MTR PUTIH)
 * menjadi satu kotak dengan pilihan panjang. Hanya digabung kalau kategori, jenis, dan satuannya sama.
 * Nama yang penulisannya berbeda di Accurate (mis. "5 MTR ABU" vs "6,5MTR ABU ABU") tidak ikut tergabung.
 */
function gabungPanjang(daftar: Sku[]): Sku[] {
  const kelompok = new Map<string, { namaGabungan: string; anggota: { sku: Sku; panjang: string }[] }>();
  const urutan: (Sku | string)[] = [];
  for (const sku of daftar) {
    const cocok = [...sku.nama.matchAll(POLA_PANJANG)].filter((m) => angkaPanjang(m[1]) !== 1);
    if (cocok.length !== 1) {
      urutan.push(sku);
      continue;
    }
    const namaGabungan = sku.nama
      .replace(cocok[0][0], '#')
      .replace(/\s*[xX]\s*#|#\s*[xX]\s*/, ' ')
      .replace('#', ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const kunci = [sku.kategori, sku.jenis, sku.satuan, namaGabungan.toUpperCase()].join('|');
    if (!kelompok.has(kunci)) {
      kelompok.set(kunci, { namaGabungan, anggota: [] });
      urutan.push(kunci);
    }
    kelompok.get(kunci)!.anggota.push({ sku, panjang: cocok[0][1].replace('.', ',').replace(/,0+$/, '') });
  }

  return urutan.map((x) => {
    if (typeof x !== 'string') return x;
    const { namaGabungan, anggota } = kelompok.get(x)!;
    if (anggota.length === 1) return anggota[0].sku;
    anggota.sort((a, b) => angkaPanjang(a.panjang) - angkaPanjang(b.panjang));
    const pertama = anggota[0].sku;
    return {
      ...pertama,
      nama: namaGabungan,
      ...tentukanSeri(namaGabungan),
      kataKunci: [...new Set([...anggota.flatMap((a) => [a.sku.nama, ...a.sku.kataKunci])])],
      // Deskripsi dan foto cukup diisi di salah satu panjang di Google Sheet.
      deskripsi: anggota.find((a) => a.sku.deskripsi)?.sku.deskripsi ?? '',
      fotoUrl: anggota.find((a) => a.sku.fotoUrl)?.sku.fotoUrl ?? '',
      varian: anggota.map((a) => ({ panjang: `${a.panjang} m`, kode: a.sku.kode, nama: a.sku.nama })),
    };
  });
}

/** Isi etalase: satu kotak per barang, barang yang hanya beda panjang sudah digabung. */
export const daftarKotak: Sku[] = gabungPanjang(daftarSku);

/** Nama kelompok yang selalu ditaruh paling akhir di tombol jenis. */
const KELOMPOK_TERAKHIR = 'lain-lain';

/** Daftar jenis di satu kategori website, urut dari yang barangnya paling banyak; "Lain-lain" paling akhir. */
export function jenisDiKategori(slugKategori: string): string[] {
  const hitung = new Map<string, number>();
  for (const s of daftarKotak) if (s.kategori === slugKategori) hitung.set(s.jenis, (hitung.get(s.jenis) ?? 0) + 1);
  const terakhir = (j: string) => (rapikan(j) === KELOMPOK_TERAKHIR ? 1 : 0);
  return [...hitung.entries()].sort((a, b) => terakhir(a[0]) - terakhir(b[0]) || b[1] - a[1]).map(([j]) => j);
}

/** Semua kotak barang di satu kategori website (barang beda panjang sudah digabung). */
export const skuDiKategori = (slugKategori: string) => daftarKotak.filter((s) => s.kategori === slugKategori);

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

/**
 * Daftar seri di satu jenis (hanya untuk jenis besar). Seri dari seri.csv tampil lebih dulu sesuai urutan
 * file, sisanya urut dari yang barangnya paling banyak. Seri dengan 1 barang tidak dimasukkan.
 */
export function seriDiJenis(slugKategori: string, jenis: string): string[] {
  const barang = skuDiKategori(slugKategori).filter((s) => s.jenis === jenis);
  if (barang.length <= BATAS_SERI) return [];
  const hitung = new Map<string, number>();
  for (const s of barang) hitung.set(s.seri, (hitung.get(s.seri) ?? 0) + 1);
  const urutanTetap = (seri: string) => {
    const i = daftarSeriTetap.findIndex((s) => s.nama === seri);
    return i < 0 ? Infinity : i;
  };
  const seri = [...hitung.entries()]
    .filter(([, n]) => n > 1)
    .sort((a, b) => urutanTetap(a[0]) - urutanTetap(b[0]) || b[1] - a[1])
    .map(([nama]) => nama);
  // Kalau hanya ada satu seri (mis. semua barang Lis diawali "LIS"), tombol seri tidak berguna.
  return seri.length > 1 ? seri : [];
}
