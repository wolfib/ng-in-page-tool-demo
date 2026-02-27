import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Injectable, inject, InjectionToken} from '@angular/core';

@Injectable()
export class BasicDataStore {
  private data: string[] = [];
  addData(item: string): void {
    this.data.push(item);
  }
  getData(): string[] {
    return [...this.data];
  }
}

export const STORE_1_TOKEN = new InjectionToken<BasicDataStore>('BasicDataStore1');
export const STORE_2_TOKEN = new InjectionToken<BasicDataStore>('BasicDataStore2');

@Component({
  selector: 'app-root',
  providers: [
    { provide: STORE_1_TOKEN, useClass: BasicDataStore },
    { provide: STORE_2_TOKEN, useClass: BasicDataStore }
  ],
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ng-test');
  dataStore1 = inject(STORE_1_TOKEN);
  dataStore2 = inject(STORE_2_TOKEN);
}
