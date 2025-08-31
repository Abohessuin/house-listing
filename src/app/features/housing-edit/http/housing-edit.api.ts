import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import {
  CreateHouseRequestDto,
  UpdateHouseRequestDto,
} from '../models/housing-edit.dto';
import { HouseSingleResponseDto } from '../../../core/models/housing/house.dto';

@Injectable({ providedIn: 'root' })
export class HousingEditApiService {
  private readonly baseUrl = environment.apiBaseUrl; // same source you use elsewhere

  constructor(private http: HttpClient) {}

  createHouse(req: CreateHouseRequestDto) {
    return this.http.post<HouseSingleResponseDto>(
      `${this.baseUrl}/houses`,
      req
    );
  }

  updateHouse(houseId: string, req: UpdateHouseRequestDto) {
    return this.http.patch<HouseSingleResponseDto>(
      `${this.baseUrl}/houses/${houseId}`,
      req
    );
  }
}
