// Data pencarian produk, dibuat saat build menjadi file /cari.json.
// Hanya dimuat di HP pengunjung saat kolom cari disentuh, supaya halaman tetap cepat.
// Kode barang (kolom `kode`) sengaja tidak ikut dikirim.
import { daftarSku } from '~/utils/sku';

export function GET() {
  const data = daftarSku.map((s) => ({
    k: s.kategoriNama,
    j: s.jenis,
    m: s.merk,
    u: s.ukuran,
    s: s.satuan,
    c: s.kataKunci.join(' '),
  }));
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
}
