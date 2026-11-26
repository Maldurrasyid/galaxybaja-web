// Mengolah isi CSV dari Google Sheet "Info Barang" menjadi isi src/data/info-barang.csv.
// Dipakai oleh scripts/tarik-sheet.mjs. Hanya kolom kode, deskripsi, dan foto yang disimpan
// (harga sengaja tidak disimpan; belum ditampilkan di website).
import { pecahCsv } from './csv.ts';

export const KOLOM_INFO = ['kode', 'deskripsi', 'foto'] as const;

export type HasilOlah = { ok: true; csv: string; jumlah: number } | { ok: false; alasan: string };

export function olahSheet(teks: string): HasilOlah {
  if (/^\s*</.test(teks)) {
    return {
      ok: false,
      alasan: 'Isi link berupa halaman web, bukan CSV. Pastikan memilih format CSV saat "Publikasikan ke web".',
    };
  }
  const [judul, ...baris] = pecahCsv(teks);
  const kolom = (judul ?? []).map((j) => j.trim().toLowerCase());
  if (!kolom.includes('kode')) return { ok: false, alasan: 'Sheet tidak punya kolom "kode" di baris pertama.' };

  const sel = (s: string) => (/[;"\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
  const hasil: string[] = [];
  const kodeTerpakai = new Set<string>();
  for (const b of baris) {
    const isi: Record<string, string> = Object.fromEntries(kolom.map((k, i) => [k, (b[i] ?? '').trim()]));
    if (!isi.kode || !(isi.deskripsi || isi.foto)) continue; // hanya baris yang diisi
    if (kodeTerpakai.has(isi.kode)) continue; // kode ganda: yang pertama dipakai
    kodeTerpakai.add(isi.kode);
    hasil.push(KOLOM_INFO.map((k) => sel(isi[k] ?? '')).join(';'));
  }
  return { ok: true, csv: [KOLOM_INFO.join(';'), ...hasil].join('\n') + '\n', jumlah: hasil.length };
}
