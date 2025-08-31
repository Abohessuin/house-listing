import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthApiService } from '../http/auth.api';
import { AuthStore } from '../state/auth.store';
import { NotificationService } from '../../../core/services/notification.service';
import { LocalStorageService as localStorageService } from '../../../core/services/local-storage.service';
import { map, catchError, tap, finalize } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = inject(AuthApiService);
  private store = inject(AuthStore);
  private notify = inject(NotificationService);
  private router = inject(Router);
  private storage = inject(localStorageService);

  isAuthenticated() {
    return this.store.isAuthenticated();
  }

  hydrate() {
    const token = this.storage.get<string>('session.token');
    if (token) this.store.setToken(token);
  }

  login(username: string, password: string) {
    console.log('aloooo');
    this.store.setPending(true);
    this.store.setError(null);

    return this.api
      .login(username, password)
      .pipe(
        map((res) => res.data.attributes.token),
        tap((token) => {
          if (!token) throw new Error('Token missing');
          this.storage.set('session.token', token);
          this.store.setToken(token);
          this.notify.success('Logged in');
          this.router.navigateByUrl('/');
        }),
        catchError(() => {
          this.store.setError('Invalid credentials');
          this.notify.error('Invalid credentials');
          return of(null);
        }),
        finalize(() => this.store.setPending(false))
      )
      .subscribe();
  }

  logout() {
    this.storage.remove('session.token');
    this.store.clearToken();
    this.notify.info('Logged out');
    this.router.navigateByUrl('/login');
  }
}
