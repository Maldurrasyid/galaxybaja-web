// Impor daftar barang dari export Accurate "Kuantitas Barang per Gudang" (.xlsx) ke src/data/sku.csv.
//
// Cara pakai:  npm run impor -- "C:\Users\...\GUDANG GALAXY DENGAN KODE.xlsx"
//
// Dengan file penjualan (wajib kalau ada kategori dengan hanya_yang_laku = ya):
//   npm run impor -- "...GUDANG GALAXY DENGAN KODE.xlsx" "...Penjualan per barang.xlsx"
// Dari file penjualan HANYA dibaca kode barang dan kuantitas, untuk menentukan barang mana yang laku.
// Angka penjualan tidak ditulis ke mana pun.
//
// Yang dibaca dari Excel HANYA: kategori, nama, kode, satuan, dan total kuantitas.
// Kolom "Total Biaya" (nilai modal) tidak pernah dibaca, dan sku.csv tidak berisi angka stok.
// Aturan:
//   - barang dengan total kuantitas <= 0 tidak dimasukkan
//   - kategori diterjemahkan lewat src/data/pemetaan-kategori.csv ("TIDAK TAMPIL" = dilewati)
//   - aturan per merk lewat src/data/aturan-tampil.csv (sembunyi / selalu)
//   - kategori dengan hanya_yang_laku = ya: barang yang tidak terjual di periode laporan penjualan dilewati
//   - teks nama diganti lewat src/data/ganti-nama.csv
//   - tombol jenis di etalase (kolom kelompok) bisa diatur lewat src/data/kelompok.csv
//   - kolom kata_kunci dan tampil yang sudah diubah manual di sku.csv lama tetap dipertahankan (dicocokkan lewat kode)
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { csvKeObjek } from '../src/utils/csv.ts';

const AKAR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(AKAR, 'src', 'data');

const fileExcel = process.argv[2];
const filePenjualan = process.argv[3];
if (filePenjualan && !fs.existsSync(filePenjualan)) {
  console.error(`File penjualan tidak ditemukan: ${filePenjualan}`);
  process.exit(1);
}
if (!fileExcel || !fs.existsSync(fileExcel)) {
  console.error(
    'Sebutkan file Excel export Accurate. Contoh:\n  npm run impor -- "C:\\Users\\...\\GUDANG GALAXY DENGAN KODE.xlsx"'
  );
  process.exit(1);
}

// ---------- 1. Baca file .xlsx (sebenarnya file zip berisi XML) ----------
function bukaZip(buf) {
  let eocd = buf.length - 22;
  while (eocd >= 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
  if (eocd < 0) throw new Error('File bukan .xlsx yang valid.');
  const jumlah = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const isi = {};
  for (let i = 0; i < jumlah; i++) {
    const metode = buf.readUInt16LE(p + 10);
    const ukuranZip = buf.readUInt32LE(p + 20);
    const panjangNama = buf.readUInt16LE(p + 28);
    const panjangEkstra = buf.readUInt16LE(p + 30);
    const panjangKomentar = buf.readUInt16LE(p + 32);
    const posLokal = buf.readUInt32LE(p + 42);
    const nama = buf.toString('utf8', p + 46, p + 46 + panjangNama);
    const awalData = posLokal + 30 + buf.readUInt16LE(posLokal + 26) + buf.readUInt16LE(posLokal + 28);
    const data = buf.subarray(awalData, awalData + ukuranZip);
    isi[nama] = metode === 8 ? zlib.inflateRawSync(data) : data;
    p += 46 + panjangNama + panjangEkstra + panjangKomentar;
  }
  return isi;
}

const xmlDecode = (s) =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
    .replace(/&amp;/g, '&');

function bacaSheet(zip) {
  const teks = (n) => zip[n]?.toString('utf8') ?? '';
  const shared = [...teks('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) =>
    xmlDecode([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((x) => x[1]).join(''))
  );
  const nomorKolom = (ref) => [...ref].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1;
  const sheets = Object.keys(zip)
    .filter((n) => /^xl\/worksheets\/sheet\d+\.xml$/.test(n))
    .sort((a, b) => parseInt(a.match(/\d+/)[0]) - parseInt(b.match(/\d+/)[0]));
  return sheets.map((n) =>
    [...teks(n).matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)].map((m) => {
      const baris = [];
      for (const c of m[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const tipe = (c[2].match(/t="(\w+)"/) || [])[1];
        const v = (c[3] || '').match(/<v>([\s\S]*?)<\/v>/);
        let nilai = v ? v[1] : ((c[3] || '').match(/<t[^>]*>([\s\S]*?)<\/t>/) || [])[1] || '';
        if (tipe === 's') nilai = shared[+nilai];
        baris[nomorKolom(c[1])] = xmlDecode(String(nilai)).trim();
      }
      return Array.from(baris, (x) => x ?? '');
    })
  );
}

// ---------- 2. Cari tabel barang di dalam sheet ----------
function ambilBarang(sheets) {
  for (const baris of sheets) {
    const iJudul = baris.findIndex((b) => b.includes('Kode Barang') && b.includes('Nama Barang'));
    if (iJudul < 0) continue;
    const judul = baris[iJudul];
    const kol = (...nama) => judul.findIndex((j) => nama.some((n) => j.toLowerCase().startsWith(n.toLowerCase())));
    const kKategori = kol('Kategori Barang', 'Kategori');
    const kNama = kol('Nama Barang');
    const kKode = kol('Kode Barang');
    const kSatuan = kol('Nama Default S', 'Satuan');
    // Kolom kuantitas total: "Total Nama Gudang" (laporan asli Accurate) atau "Total Qty".
    const kQty = kol('Total Nama Gudang', 'Total Qty');
    if ([kKategori, kNama, kKode, kSatuan, kQty].includes(-1)) continue;

    const hasil = [];
    let kategori = '';
    for (const b of baris.slice(iJudul + 1)) {
      if (b[kKategori]) kategori = b[kKategori];
      if (!b[kKode] || !b[kNama]) continue;
      hasil.push({ kategori, nama: b[kNama], kode: b[kKode], satuan: b[kSatuan], qty: Number(b[kQty]) || 0 });
    }
    return hasil;
  }
  throw new Error('Tidak menemukan tabel dengan kolom "Kode Barang", "Nama Barang", satuan, dan total kuantitas.');
}

/** Jumlah terjual per kode barang dari laporan "Rincian Faktur Penjualan". */
function ambilPenjualan(sheets) {
  for (const baris of sheets) {
    const iJudul = baris.findIndex((b) => b.some((j) => /^kode/i.test(j)) && b.some((j) => /^kuantitas/i.test(j)));
    if (iJudul < 0) continue;
    const judul = baris[iJudul];
    const kKode = judul.findIndex((j) => /^kode/i.test(j));
    const kQty = judul.findIndex((j) => /^kuantitas/i.test(j));
    const terjual = new Map();
    for (const b of baris.slice(iJudul + 1)) {
      const kode = b[kKode];
      if (!kode) continue;
      terjual.set(kode, (terjual.get(kode) ?? 0) + (Number(b[kQty]) || 0));
    }
    return terjual;
  }
  throw new Error('File penjualan: tidak menemukan tabel dengan kolom kode barang dan kuantitas.');
}

// ---------- 3. Terapkan aturan ----------
const pemetaan = new Map(
  csvKeObjek(fs.readFileSync(path.join(DATA, 'pemetaan-kategori.csv'), 'utf8')).map(({ isi }) => [
    isi.kategori_accurate.toUpperCase(),
    isi,
  ])
);
const gantiNama = csvKeObjek(fs.readFileSync(path.join(DATA, 'ganti-nama.csv'), 'utf8')).map(({ isi }) => isi);

const aturanTampil = csvKeObjek(fs.readFileSync(path.join(DATA, 'aturan-tampil.csv'), 'utf8'))
  .map(({ isi }) => ({ ...isi, awalan: isi.awalan_nama.toUpperCase(), aturan: isi.aturan.toLowerCase() }))
  // Awalan terpanjang menang, mis. "ADARON AD2005" mengalahkan "ADARON".
  .sort((a, b) => b.awalan.length - a.awalan.length);
for (const a of aturanTampil) {
  if (a.aturan !== 'sembunyi' && a.aturan !== 'selalu') {
    console.error(`aturan-tampil.csv: aturan "${a.aturan}" untuk "${a.awalan_nama}" harus "sembunyi" atau "selalu".`);
    process.exit(1);
  }
}
const aturanUntuk = (kategori, nama) =>
  aturanTampil.find(
    (a) => a.kategori_accurate.toUpperCase() === kategori.toUpperCase() && nama.toUpperCase().startsWith(a.awalan)
  )?.aturan;

const hanyaYangLaku = (peta) => (peta.hanya_yang_laku ?? '').toLowerCase() === 'ya';
if ([...pemetaan.values()].some(hanyaYangLaku) && !filePenjualan) {
  console.error(
    'Ada kategori dengan hanya_yang_laku = ya di pemetaan-kategori.csv, jadi file penjualan wajib disertakan:\n' +
      '  npm run impor -- "file stok.xlsx" "file penjualan.xlsx"\nsku.csv TIDAK diubah.'
  );
  process.exit(1);
}
const terjual = filePenjualan ? ambilPenjualan(bacaSheet(bukaZip(fs.readFileSync(filePenjualan)))) : new Map();

// Kelompok = tombol jenis di etalase. Bawaan: nama kategori Accurate. Bisa diganti lewat kelompok.csv
// (awalan nama terpanjang menang; awalan kosong = semua barang di kategori itu).
const aturanKelompok = csvKeObjek(fs.readFileSync(path.join(DATA, 'kelompok.csv'), 'utf8'))
  .map(({ isi }) => ({ ...isi, awalan: (isi.awalan_nama ?? '').toUpperCase() }))
  .sort((a, b) => b.awalan.length - a.awalan.length);
const kelompokUntuk = (kategori, nama) =>
  aturanKelompok.find(
    (a) => a.kategori_accurate.toUpperCase() === kategori.toUpperCase() && nama.toUpperCase().startsWith(a.awalan)
  )?.kelompok;

const fileSku = path.join(DATA, 'sku.csv');
const lama = new Map(
  fs.existsSync(fileSku) ? csvKeObjek(fs.readFileSync(fileSku, 'utf8')).map(({ isi }) => [isi.kode, isi]) : []
);

const SATUAN = {
  BTG: 'batang',
  LBR: 'lembar',
  PCS: 'pcs',
  ROL: 'roll',
  MTR: 'meter',
  KLG: 'kaleng',
  PAK: 'pak',
  DUS: 'dus',
  SAK: 'sak',
  KG: 'kg',
  BTL: 'botol',
  SET: 'set',
  LSN: 'lusin',
};
const SINGKATAN_TETAP = new Set(['PVC', 'UPVC', 'WPC', 'SPC', 'GRC']);
const namaJenis = (k) =>
  k
    .split(/\s+/)
    .map((w) => (SINGKATAN_TETAP.has(w) ? w : w.charAt(0) + w.slice(1).toLowerCase()))
    .join(' ');

const barang = ambilBarang(bacaSheet(bukaZip(fs.readFileSync(fileExcel))));
const lapor = {
  dibaca: barang.length,
  stokKosong: 0,
  tidakTampil: 0,
  merkDisembunyikan: 0,
  tidakLaku: 0,
  belumDipetakan: new Set(),
  kembar: [],
};
const keluar = [];
const sudah = new Set();
for (const b of barang) {
  if (b.qty <= 0) {
    lapor.stokKosong++;
    continue;
  }
  const peta = pemetaan.get(b.kategori.toUpperCase());
  if (!peta) {
    lapor.belumDipetakan.add(b.kategori);
    continue;
  }
  if (peta.kategori_website.toUpperCase() === 'TIDAK TAMPIL') {
    lapor.tidakTampil++;
    continue;
  }
  const aturan = aturanUntuk(b.kategori, b.nama);
  if (aturan === 'sembunyi') {
    lapor.merkDisembunyikan++;
    continue;
  }
  if (hanyaYangLaku(peta) && aturan !== 'selalu' && !((terjual.get(b.kode) ?? 0) > 0)) {
    lapor.tidakLaku++;
    continue;
  }
  let nama = b.nama.replace(/\s+/g, ' ');
  for (const g of gantiNama) {
    if (g.kategori_accurate && g.kategori_accurate.toUpperCase() !== b.kategori.toUpperCase()) continue;
    nama = nama.split(g.teks_lama).join(g.teks_baru);
  }
  nama = nama.replace(/\s+/g, ' ').trim();
  const kunciKembar = `${b.kategori}|${nama}`.toUpperCase();
  if (sudah.has(kunciKembar)) {
    lapor.kembar.push(`${b.kode} ${nama}`);
    continue;
  }
  sudah.add(kunciKembar);
  const sebelumnya = lama.get(b.kode);
  keluar.push({
    kode: b.kode,
    kategori: peta.kategori_website,
    jenis: namaJenis(b.kategori),
    kelompok: kelompokUntuk(b.kategori, b.nama) || namaJenis(b.kategori),
    nama,
    satuan: SATUAN[b.satuan.toUpperCase()] ?? b.satuan.toLowerCase(),
    kata_kunci: sebelumnya?.kata_kunci ?? '',
    tampil: sebelumnya?.tampil || 'ya',
  });
}

if (lapor.belumDipetakan.size) {
  console.error(
    `Kategori Accurate berikut belum ada di pemetaan-kategori.csv:\n  ${[...lapor.belumDipetakan].join('\n  ')}\nTambahkan dulu, lalu jalankan ulang. sku.csv TIDAK diubah.`
  );
  process.exit(1);
}

// ---------- 4. Tulis sku.csv ----------
const KOLOM = ['kode', 'kategori', 'jenis', 'kelompok', 'nama', 'satuan', 'kata_kunci', 'tampil'];
const sel = (s) => (/[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
fs.writeFileSync(
  fileSku,
  [KOLOM.join(';'), ...keluar.map((r) => KOLOM.map((k) => sel(r[k])).join(';'))].join('\n') + '\n'
);

console.log(`Dibaca dari Excel     : ${lapor.dibaca} barang`);
console.log(`Stok 0 atau minus     : ${lapor.stokKosong} (dilewati)`);
console.log(`Kategori tidak tampil : ${lapor.tidakTampil} (dilewati)`);
console.log(`Merk disembunyikan    : ${lapor.merkDisembunyikan} (aturan-tampil.csv)`);
console.log(`Tidak laku            : ${lapor.tidakLaku} (kategori dengan hanya_yang_laku = ya)`);
if (lapor.kembar.length)
  console.log(`Nama kembar           : ${lapor.kembar.length} (digabung): ${lapor.kembar.join(', ')}`);
console.log(`Ditulis ke sku.csv    : ${keluar.length} barang`);
