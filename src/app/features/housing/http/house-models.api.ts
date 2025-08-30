import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL } from '../../../core/config/tokens';
import { HouseModelsListResponseDto } from '../../../core/models/housing/house-model.dto';

@Injectable({ providedIn: 'root' })
export class HouseModelsApi {
  private http = inject(HttpClient);
  private baseUrl = inject(API_BASE_URL);

  getHouseModels() {
    return this.http.get<HouseModelsListResponseDto>(
      `${this.baseUrl}/house_models`
    );
  }
}
