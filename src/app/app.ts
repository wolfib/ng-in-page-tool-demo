import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Injectable, inject} from '@angular/core';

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

@Component({
  selector: 'app-root',
  providers: [BasicDataStore],
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ng-test');
  dataStore = inject(BasicDataStore);
}
