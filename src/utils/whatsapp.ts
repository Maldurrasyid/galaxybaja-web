// Rumus pembuat link WhatsApp resmi (wa.me).
// Semua tombol WhatsApp di website wajib memakai fungsi ini, dengan nomor dari src/data/.

/**
 * Merapikan nomor ke format internasional Indonesia tanpa tanda apa pun.
 * Contoh: '0812-0000-0001', '+62 812 0000 0001', '812 0000 0001' → '6281200000001'
 */
export function rapikanNomor(nomor: string): string {
  let angka = nomor.replace(/\D/g, '');
  if (angka.startsWith('0')) angka = '62' + angka.slice(1);
  else if (angka.startsWith('8')) angka = '62' + angka;
  if (!/^62\d{8,13}$/.test(angka)) {
    throw new Error(`Nomor WhatsApp tidak valid: "${nomor}". Periksa file di src/data/.`);
  }
  return angka;
}

/**
 * Membuat link wa.me. Pesan (opsional) otomatis diubah agar aman dipakai di link.
 * Contoh: waLink('0812-0000-0001', 'Halo') → 'https://wa.me/6281200000001?text=Halo'
 */
export function waLink(nomor: string, pesan?: string): string {
  const url = `https://wa.me/${rapikanNomor(nomor)}`;
  return pesan ? `${url}?text=${encodeURIComponent(pesan)}` : url;
}
