import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL } from '../../../core/config/tokens';
import { HousesListResponseDto } from '../../../core/models/housing/house.dto';

@Injectable({ providedIn: 'root' })
export class HousesApi {
  private http = inject(HttpClient);
  private baseUrl = inject(API_BASE_URL);

  getHouses() {
    return this.http.get<HousesListResponseDto>(`${this.baseUrl}/houses`);
  }
}
