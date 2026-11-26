// Menarik data "Info Barang" (deskripsi dan foto per barang) dari Google Sheet yang dipublikasikan ke web,
// lalu menyimpannya ke src/data/info-barang.csv. Dijalankan otomatis sebelum `npm run dev` dan `npm run build`.
//
// - Link sheet dibaca dari variabel SHEET_INFO_BARANG_URL (file .env, atau pengaturan di hosting).
// - Kalau link kosong, internet mati, atau isi sheet tidak sesuai: salinan lama dipakai dan build TETAP jalan.
// - Kolom harga sengaja TIDAK disimpan (belum ditampilkan di website; lihat CLAUDE.md).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { olahSheet } from '../src/utils/info-barang.ts';

const AKAR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(AKAR, 'src', 'data', 'info-barang.csv');
const url = (process.env.SHEET_INFO_BARANG_URL ?? '').trim();

const lewati = (alasan) => {
  console.log(`[info barang] ${alasan} Memakai salinan terakhir (src/data/info-barang.csv).`);
  process.exit(0);
};

if (!url) lewati('Link sheet belum diisi (SHEET_INFO_BARANG_URL di .env).');
if (!/^https:\/\/docs\.google\.com\/spreadsheets\//.test(url)) {
  lewati('Link sheet bukan link Google Sheets (harus diawali https://docs.google.com/spreadsheets/).');
}

let teks;
try {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'follow' });
  if (!res.ok) lewati(`Sheet tidak bisa dibuka (status ${res.status}).`);
  teks = await res.text();
} catch (e) {
  lewati(`Sheet tidak bisa diunduh (${e.name === 'TimeoutError' ? 'waktu habis' : e.message}).`);
}

const hasil = olahSheet(teks);
if (!hasil.ok) lewati(hasil.alasan);
fs.writeFileSync(FILE, hasil.csv);
console.log(`[info barang] Berhasil: ${hasil.jumlah} barang punya deskripsi/foto.`);
