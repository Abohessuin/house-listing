import { House } from '../../../core/models/housing/house.model';
import {
  CreateHouseRequestDto,
  UpdateHouseRequestDto,
} from './housing-edit.dto';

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
