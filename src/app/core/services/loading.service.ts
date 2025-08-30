import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private _count = signal(0);
  readonly active = signal(false);

  start() {
    const c = this._count();
    this._count.set(c + 1);
    this.active.set(true);
  }
  stop() {
    const c = Math.max(0, this._count() - 1);
    this._count.set(c);
    if (c === 0) this.active.set(false);
  }
}
