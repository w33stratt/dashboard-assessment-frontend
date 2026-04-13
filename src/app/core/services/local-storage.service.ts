import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { LocalStorage } from '../interfaces/local-storage.interface';
import { AES, enc } from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService implements LocalStorage {

  private result: string = '';

  constructor() { }

  saveData(key: string, data: string): void {
    const test = this.encrypt(data);
    localStorage.setItem(key, test);
  }

  removeData(key: string): void {    
    localStorage.removeItem(key);
  }
  
  clearData(): void {
    localStorage.clear();
  }

  getData(key: string): this {
    const data = localStorage.getItem(key) || '';
    this.result = this.decrypt(data);
    return this;
  }

  toString(): string {
    return this.result as string;
  }

  toObject<T>(): T {
    return JSON.parse(this.result);
  }

  checkData(): boolean {
    return this.result ? true : false;
  }

  private encrypt(data: string): string {
    return AES.encrypt(data, environment.localKey,).toString();
  }

  private decrypt(data: string): string {
    return AES.decrypt(data, environment.localKey).toString(enc.Utf8);
  }
}
