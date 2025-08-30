import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL } from '../../../core/config/tokens';
import { AuthRequestDto, AuthResponseDto } from '../models/auth.dto';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private http = inject(HttpClient);
  private baseUrl = inject(API_BASE_URL);

  login(username: string, password: string) {
    const body: AuthRequestDto = {
      data: { type: 'auth', attributes: { username, password } },
    };
    return this.http.post<AuthResponseDto>(`${this.baseUrl}/auth`, body);
  }
}
