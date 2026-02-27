import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Injectable, inject} from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ng-test');
  dataStore = inject(BasicDataStore);
}

@Injectable({providedIn: 'root'})
export class BasicDataStore {
  private data: string[] = [];
  addData(item: string): void {
    this.data.push(item);
  }
  getData(): string[] {
    return [...this.data];
  }
}
