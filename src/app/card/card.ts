import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BasicDataStore, STORE_3_TOKEN } from '../basic-data-store';

@Component({
  selector: 'card',
  providers: [
    { provide: STORE_3_TOKEN, useClass: BasicDataStore },
  ],
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <p>Card</p>
      <div>
        <p>Card DataStore:</p>
        <p>{{ dataStore3.getData() }}</p>
        <button (click)="dataStore3.addData('More data')">Add more data</button>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      padding: 16px;
      background: rgba(0, 0, 0, 0.2);
    }
  `]
})
export class Card {
  dataStore3 = inject(STORE_3_TOKEN);
}
