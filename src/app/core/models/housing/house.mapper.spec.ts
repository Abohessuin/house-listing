import { HouseDto, HousesListResponseDto } from './house.dto';
import { toHouse, toHouses } from './house.mapper';
import { House } from './house.model';

describe('house.mapper', () => {
  const dto: HouseDto = {
    id: '123',
    type: 'houses',
    links: { self: 'https://api/houses/123' },
    attributes: {
      house_number: 'A-001',
      price: 200000,
      block_number: 'A',
      land_number: '01',
      house_type: 'apartment',
      model: 'apartment-1',
      status: 'available',
    },
  };

  it('maps HouseDataDto → House (camelCase, values preserved)', () => {
    const model: House = toHouse(dto);

    expect(model).toEqual({
      id: '123',
      houseNumber: 'A-001',
      price: 200000,
      blockNumber: 'A',
      landNumber: '01',
      houseType: 'apartment',
      model: 'apartment-1',
      status: 'available',
    });
  });

  it('maps nullables correctly (model/status may be null)', () => {
    const withNulls: HouseDto = {
      ...dto,
      attributes: { ...dto.attributes, model: null, status: null, price: 0 },
    };

    const model = toHouse(withNulls);

    expect(model.model).toBeNull();
    expect(model.status).toBeNull();
    expect(model.price).toBe(0);
  });

  it('maps list response (toHouses)', () => {
    const response: HousesListResponseDto = {
      data: [
        dto,
        {
          ...dto,
          id: '124',
          attributes: { ...dto.attributes, house_number: 'A-002' },
        },
      ],
    };
    const list = toHouses(response);

    expect(list[0].id).toBe('123');
    expect(list[1].houseNumber).toBe('A-002');
  });
});
