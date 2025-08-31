// src/app/models/housing/house.mapper.ts

import {
  CreateHouseRequestDto,
  HouseDto,
  HousesListResponseDto,
  UpdateHouseRequestDto,
} from './house.dto';
import { House } from './house.model';

export function toHouse(dto: HouseDto): House {
  const a = dto.attributes;

  const raw = (a.status ?? null) as string | null;
  const status: House['status'] =
    raw === 'available' || raw === 'booked' ? raw : null;

  return {
    id: String(dto.id),
    houseNumber: a.house_number,
    price: Number(a.price ?? 0),
    blockNumber: a.block_number,
    landNumber: a.land_number,
    houseType: a.house_type,
    model: (a.model ?? null) as string | null,
    status,
  };
}

export function toHouses(resp: HousesListResponseDto): House[] {
  return Array.isArray(resp?.data) ? resp.data.map(toHouse) : [];
}
