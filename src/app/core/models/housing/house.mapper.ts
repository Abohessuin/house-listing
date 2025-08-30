// src/app/models/housing/house.mapper.ts

import { CreateHouseRequestDto, HouseDto, HousesListResponseDto, UpdateHouseRequestDto } from './house.dto';
import { House } from './house.model';

export function toHouse(dto: HouseDto): House {
  const a = dto.attributes;

  // accept only 'available' | 'booked'; anything else → null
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

/** Map list response → array of UI models. */
export function toHouses(resp: HousesListResponseDto): House[] {
  return Array.isArray(resp?.data) ? resp.data.map(toHouse) : [];
}

/** Map UI model → Create request DTO. */
export function toCreateHouseRequest(model: House): CreateHouseRequestDto {
  return {
    data: {
      type: 'houses',
      attributes: {
        house_number: model.houseNumber,
        price: Number(model.price ?? 0),
        block_number: model.blockNumber,
        land_number: model.landNumber,
        house_type: model.houseType,
        // API requires a string for create; ensure not null (form should enforce selection)
        model: model.model ?? '',
        ...(model.status ? { status: model.status } : {}),
      },
    },
  };
}

/** Map UI partial → Update request DTO (only send provided fields). */
export function toUpdateHouseRequest(
  input: Partial<House> & { id: string }
): UpdateHouseRequestDto {
  const attrs: Record<string, unknown> = {};

  if (input.houseNumber !== undefined)
    attrs['house_number'] = input.houseNumber;
  if (input.price !== undefined) attrs['price'] = Number(input.price);
  if (input.blockNumber !== undefined)
    attrs['block_number'] = input.blockNumber;
  if (input.landNumber !== undefined) attrs['land_number'] = input.landNumber;
  if (input.houseType !== undefined) attrs['house_type'] = input.houseType;
  if (input.model !== undefined) attrs['model'] = input.model ?? '';
  if (input.status !== undefined && input.status !== null)
    attrs['status'] = input.status;

  return {
    data: {
      type: 'houses',
      id: String(input.id),
      attributes: attrs as UpdateHouseRequestDto['data']['attributes'],
    },
  };
}
