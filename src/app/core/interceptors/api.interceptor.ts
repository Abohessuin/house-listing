import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, catchError, finalize, tap, throwError } from 'rxjs';
import { LocalStorageService as localStorageService } from '../services/local-storage.service';
import { NotificationService } from '../services/notification.service';
import {
  AUTH_HEADER_STRATEGY,
  STATIC_LOGIN_HEADER,
  ENABLE_HTTP_LOGGING,
} from '../config/tokens';
import { LoadingService } from '../services/loading.service';

export const apiInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const strategy = inject(AUTH_HEADER_STRATEGY);
  const staticLoginHeader = inject(STATIC_LOGIN_HEADER);
  const logging = inject(ENABLE_HTTP_LOGGING);
  const local = inject(localStorageService);
  const notify = inject(NotificationService);
  const loading = inject(LoadingService);

  const isAuthEndpoint = req.url.includes('/auth');

  let headers = req.headers.set('Accept', 'application/vnd.api+json');

  if (req.method === 'POST' || req.method === 'PATCH') {
    headers = headers.set('Content-Type', 'application/vnd.api+json');
  }

  if (isAuthEndpoint && staticLoginHeader) {
    headers = headers.set('authentication', staticLoginHeader);
  }

  const token = local.get<string>('session.token');
  if (token) {
    headers =
      strategy === 'bearer'
        ? headers.set('Authorization', `Bearer ${token}`)
        : headers.set('authentication', token);
  }

  const request = req.clone({ headers });
  if (logging) console.debug('[HTTP] →', request.method, request.url);

  loading.start();

  return next(request).pipe(
    tap({
      next: () => {
        if (logging) console.debug('[HTTP] ← OK', request.method, request.url);
      },
    }),
    catchError((err: HttpErrorResponse) => {
      if (logging)
        console.error('[HTTP] ← ERR', request.method, request.url, err.status);
      if (err.status === 401) notify.error('Unauthorized. Please log in.');
      else if (err.status === 404) notify.error('Resource not found.');
      else if (err.status >= 500)
        notify.error('Server error. Please try again later.');
      return throwError(() => err);
    }),
    finalize(() => {
      loading.stop();
      if (logging) console.debug('[HTTP] ✓', request.method, request.url);
    })
  );
};
