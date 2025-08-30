import { InjectionToken } from '@angular/core';

export type AuthHeaderStrategy = 'authentication' | 'bearer';

export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL');
export const AUTH_HEADER_STRATEGY = new InjectionToken<AuthHeaderStrategy>(
  'AUTH_HEADER_STRATEGY'
);
export const STATIC_LOGIN_HEADER = new InjectionToken<string>(
  'STATIC_LOGIN_HEADER'
); // value for /auth
export const ENABLE_HTTP_LOGGING = new InjectionToken<boolean>(
  'ENABLE_HTTP_LOGGING'
);
