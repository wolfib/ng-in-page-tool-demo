import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { inject } from '@angular/core';
import { Card } from './card/card';
import { BasicDataStore, STORE_1_TOKEN, STORE_2_TOKEN } from './basic-data-store';

@Component({
  selector: 'app-root',
  providers: [
    { provide: STORE_1_TOKEN, useClass: BasicDataStore },
    { provide: STORE_2_TOKEN, useClass: BasicDataStore }
  ],
  imports: [RouterOutlet, Card],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ng-test');
  dataStore1 = inject(STORE_1_TOKEN);
  dataStore2 = inject(STORE_2_TOKEN);
}
