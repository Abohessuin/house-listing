import {
  CreateHouseRequestDto,
  HouseDto,
  HousesListResponseDto,
  UpdateHouseRequestDto,
} from './house.dto';
import { House } from './house.model';

export function toHouse(dto: HouseDto): House {
  const a = dto.attributes;
  return {
    id: String(dto.id),
    houseNumber: a.house_number,
    price: Number(a.price ?? 0),
    blockNumber: a.block_number,
    landNumber: a.land_number,
    houseType: a.house_type,
    model: (a.model ?? null) as string | null,
    status: (a.status ?? null) as House['status'],
  };
}

export function toHouses(resp: HousesListResponseDto): House[] {
  return Array.isArray(resp?.data) ? resp.data.map(toHouse) : [];
}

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
        model: model.model ?? '', // API requires string; ensure not null when creating
        ...(model.status ? { status: model.status } : {}),
      },
    },
  };
}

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
