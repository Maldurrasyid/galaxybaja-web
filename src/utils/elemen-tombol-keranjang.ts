// Elemen <tombol-keranjang>: tombol "+ Keranjang" yang berubah jadi pengatur jumlah [− 2 +].
// Dipakai di hasil kolom cari, pop-up detail barang, dan pop-up keranjang.
import { aturJumlah, jumlahDari, EVENT_UBAH } from './keranjang';

class TombolKeranjang extends HTMLElement {
  private tambah!: HTMLButtonElement;
  private atur!: HTMLDivElement;
  private isian!: HTMLInputElement;
  private perbarui = () => this.tampilkan();

  private get barang() {
    return { nama: this.dataset.nama!, jenis: this.dataset.jenis ?? '', satuan: this.dataset.satuan ?? '' };
  }

  connectedCallback() {
    const { nama, satuan } = this.barang;

    this.tambah = document.createElement('button');
    this.tambah.type = 'button';
    // data-gaya="putih": tombol putih bergaris oranye (dipakai di pop-up detail, di samping tombol WhatsApp oranye).
    this.tambah.className =
      this.dataset.gaya === 'putih'
        ? 'inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-aksen border-2 border-primary bg-white px-3 text-sm font-semibold text-heading transition hover:bg-primary/10'
        : 'btn-primary w-full !px-3 !py-2 text-sm';
    this.tambah.textContent = '+ Keranjang';
    this.tambah.setAttribute('aria-label', `Tambah ${nama} ke keranjang`);
    this.tambah.addEventListener('click', () => aturJumlah(this.barang, 1));

    this.atur = document.createElement('div');
    this.atur.className =
      'flex w-full items-center justify-between rounded-aksen border-2 border-primary bg-white text-sm font-semibold';
    const tombolKecil = (teks: string, label: string, ubah: number) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'h-9 w-9 shrink-0 rounded-md text-lg leading-none hover:bg-primary/10';
      b.textContent = teks;
      b.setAttribute('aria-label', label);
      b.addEventListener('click', () => aturJumlah(this.barang, jumlahDari(nama) + ubah));
      return b;
    };
    this.isian = document.createElement('input');
    this.isian.type = 'number';
    this.isian.inputMode = 'numeric';
    this.isian.min = '0';
    this.isian.className =
      'w-full min-w-0 [appearance:textfield] bg-transparent text-center outline-none [&::-webkit-inner-spin-button]:appearance-none';
    this.isian.setAttribute('aria-label', `Jumlah ${nama} (${satuan})`);
    this.isian.addEventListener('change', () => aturJumlah(this.barang, Number(this.isian.value)));
    this.atur.append(tombolKecil('−', `Kurangi ${nama}`, -1), this.isian, tombolKecil('+', `Tambah ${nama}`, 1));

    this.replaceChildren(this.tambah, this.atur);
    this.tampilkan();
    window.addEventListener(EVENT_UBAH, this.perbarui);
  }

  disconnectedCallback() {
    window.removeEventListener(EVENT_UBAH, this.perbarui);
  }

  private tampilkan() {
    const n = jumlahDari(this.barang.nama);
    this.tambah.hidden = n > 0;
    this.atur.hidden = n === 0;
    if (document.activeElement !== this.isian) this.isian.value = String(n);
  }
}

if (!customElements.get('tombol-keranjang')) customElements.define('tombol-keranjang', TombolKeranjang);
