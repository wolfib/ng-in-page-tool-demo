import { Injectable, InjectionToken } from '@angular/core';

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
export const STORE_3_TOKEN = new InjectionToken<BasicDataStore>('BasicDataStore3');
