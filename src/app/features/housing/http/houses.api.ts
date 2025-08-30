import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL } from '../../../core/config/tokens';
import {
  CreateHouseRequestDto,
  HousesListResponseDto,
  UpdateHouseRequestDto,
} from '../../../core/models/housing/house.dto';

@Injectable({ providedIn: 'root' })
export class HousesApi {
  private http = inject(HttpClient);
  private baseUrl = inject(API_BASE_URL);

  getHouses() {
    return this.http.get<HousesListResponseDto>(`${this.baseUrl}/houses`);
  }

  createHouse(req: CreateHouseRequestDto) {
    return this.http.post<any>(`${this.baseUrl}/houses`, req);
  }

  updateHouse(id: string, req: UpdateHouseRequestDto) {
    return this.http.patch<any>(`${this.baseUrl}/houses/${id}`, req);
  }
}
