import { Component } from '@angular/core';
import { Transfer } from './transfer/transfer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Transfer],
  template: `<app-transfer></app-transfer>`,
})
export class App {}