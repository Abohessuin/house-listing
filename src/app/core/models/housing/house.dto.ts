// JSON:API — House DTOs

export interface HousesListResponseDto {
  data: HouseDto[];
}

export interface HouseDto {
  id: string;
  type: 'houses';
  links?: { self?: string };
  attributes: {
    house_number: string;
    price: number;
    block_number: string;
    land_number: string;
    house_type: string;
    model: string | null;
    status?: 'available' | 'booked';
  };
}

// Requests
export interface CreateHouseRequestDto {
  data: {
    type: 'houses';
    attributes: {
      house_number: string;
      price: number;
      block_number: string;
      land_number: string;
      house_type: string;
      model: string;
      status?: 'available' | 'booked';
    };
  };
}

export interface UpdateHouseRequestDto {
  data: {
    type: 'houses';
    id: string;
    attributes: Partial<{
      house_number: string;
      price: number;
      block_number: string;
      land_number: string;
      house_type: string;
      model: string;
      status: 'available' | 'booked';
    }>;
  };
}
