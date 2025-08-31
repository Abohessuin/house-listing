

export interface CreateHouseRequestDto {
  data: {
    type: 'houses';
    attributes: {
      house_number: string;
      block_number: string;
      land_number: string;
      model: string;
      house_type: string;
      price: number;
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
      block_number: string;
      land_number: string;
      model: string;
      house_type: string;
      price: number;
      status: 'available' | 'booked';
    }>;
  };
}
