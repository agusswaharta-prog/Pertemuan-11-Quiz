import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './transfer.html',
  styleUrl: './transfer.css'
})
export class Transfer {

  namaNasabah: string = 'Made Bagus';
  saldoAwal: number = 500000;
  nominalTransfer: number = 0;
  rekeningTujuan: string = '';
  statusTransaksi: string = 'Menunggu Input';

  prosesTransfer() {

    if (this.rekeningTujuan.trim() === '') {
      this.statusTransaksi = 'Rekening tujuan harus diisi!';
      return;
    }

    if (this.nominalTransfer <= 0) {
      this.statusTransaksi = 'Nominal harus lebih dari 0!';
      return;
    }

    if (this.nominalTransfer > this.saldoAwal) {
      this.statusTransaksi = 'Saldo tidak mencukupi!';
      return;
    }

    this.saldoAwal -= this.nominalTransfer;
    this.statusTransaksi = 'Transfer Berhasil';

    this.rekeningTujuan = '';
    this.nominalTransfer = 0;
  }

}