import { Injectable } from '@angular/core';

const NS = 'oivan';

@Injectable({ providedIn: 'root' })
export class LocalStorageService {
  get<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(`${NS}.${key}`);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }
  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(`${NS}.${key}`, JSON.stringify(value));
    } catch {}
  }
  remove(key: string): void {
    try {
      localStorage.removeItem(`${NS}.${key}`);
    } catch {}
  }
}
