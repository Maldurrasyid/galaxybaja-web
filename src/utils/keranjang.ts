// Isi keranjang ("Daftar Tanya") pengunjung. Berjalan di browser pengunjung saja:
// disimpan di localStorage browser itu, tidak pernah dikirim ke server kita.
// Dikirim ke WhatsApp hanya kalau pengunjung menekan tombol "Tanya harga via WhatsApp".

export interface BarangKeranjang {
  nama: string;
  jenis: string;
  satuan: string;
}
export interface ItemKeranjang extends BarangKeranjang {
  jumlah: number;
}

const KUNCI = 'galaxybaja-keranjang';
const MAKS_JUMLAH = 99999;
export const EVENT_UBAH = 'keranjang:ubah';
export const EVENT_BUKA = 'keranjang:buka';

const sah = (x: unknown): x is ItemKeranjang =>
  !!x &&
  typeof (x as ItemKeranjang).nama === 'string' &&
  typeof (x as ItemKeranjang).satuan === 'string' &&
  Number.isFinite((x as ItemKeranjang).jumlah) &&
  (x as ItemKeranjang).jumlah > 0;

function baca(): ItemKeranjang[] {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI) ?? '[]');
    return Array.isArray(data) ? data.filter(sah) : [];
  } catch {
    return [];
  }
}

let isi: ItemKeranjang[] = baca();

function simpan() {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(isi));
  } catch {
    // Mode penyamaran / penyimpanan diblokir: keranjang tetap jalan selama halaman terbuka.
  }
  window.dispatchEvent(new CustomEvent(EVENT_UBAH));
}

// Kalau keranjang diubah di tab lain, ikut diperbarui.
window.addEventListener('storage', (e) => {
  if (e.key === KUNCI) {
    isi = baca();
    window.dispatchEvent(new CustomEvent(EVENT_UBAH));
  }
});

export const isiKeranjang = (): readonly ItemKeranjang[] => isi;
export const jumlahJenisBarang = () => isi.length;
export const jumlahDari = (nama: string) => isi.find((i) => i.nama === nama)?.jumlah ?? 0;

/** Mengatur jumlah satu barang. Jumlah 0 = hapus dari keranjang. */
export function aturJumlah(barang: BarangKeranjang, jumlah: number) {
  const n = Math.max(0, Math.min(MAKS_JUMLAH, Math.round(Number(jumlah) || 0)));
  const i = isi.findIndex((x) => x.nama === barang.nama);
  if (n === 0) {
    if (i >= 0) isi.splice(i, 1);
  } else if (i >= 0) isi[i] = { ...isi[i], jumlah: n };
  else isi.push({ nama: barang.nama, jenis: barang.jenis, satuan: barang.satuan, jumlah: n });
  simpan();
}

export function kosongkanKeranjang() {
  isi = [];
  simpan();
}

export const bukaKeranjang = () => window.dispatchEvent(new CustomEvent(EVENT_BUKA));

/** Menyusun isi pesan WhatsApp dari keranjang. */
export function susunPesan(pembuka: string, catatan: string): string {
  const baris = isi.map((x, i) => `${i + 1}. ${x.nama} (${x.jumlah} ${x.satuan})`);
  const teksCatatan = catatan.trim() ? `\n\nCatatan: ${catatan.trim()}` : '';
  return `${pembuka}\n${baris.join('\n')}${teksCatatan}`;
}
