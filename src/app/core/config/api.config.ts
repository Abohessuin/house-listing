import { Provider } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  API_BASE_URL,
  AUTH_HEADER_STRATEGY,
  STATIC_LOGIN_HEADER,
  ENABLE_HTTP_LOGGING,
} from './tokens';

export const API_CONFIG_PROVIDERS: Provider[] = [
  { provide: API_BASE_URL, useValue: environment.apiBaseUrl },
  { provide: AUTH_HEADER_STRATEGY, useValue: environment.authHeaderStrategy },
  { provide: STATIC_LOGIN_HEADER, useValue: environment.staticLoginHeader },
  { provide: ENABLE_HTTP_LOGGING, useValue: environment.enableHttpLogging },
];
