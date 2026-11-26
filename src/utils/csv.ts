// Pemecah teks CSV sederhana, dipakai oleh website (src/utils/sku.ts) dan script impor
// (scripts/impor-accurate.mjs). Mendukung tanda kutip dan pemisah ';' atau ',' (dideteksi
// dari baris judul).

export function pecahCsv(teks: string): string[][] {
  teks = teks.replace(/^\uFEFF/, '');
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

/** Mengubah baris CSV (dengan baris judul) jadi daftar objek { judul: isi }. Judul dibuat huruf kecil. */
export function csvKeObjek(teks: string): { nomor: number; isi: Record<string, string> }[] {
  const [judul, ...baris] = pecahCsv(teks);
  if (!judul) return [];
  const kolom = judul.map((j) => j.trim().toLowerCase());
  return baris.map((b, i) => ({
    nomor: i + 2,
    isi: Object.fromEntries(kolom.map((k, j) => [k, (b[j] ?? '').trim()])),
  }));
}
