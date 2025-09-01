export interface HousesListResponseDto {
  data: HouseDto[];
}

export interface HouseSingleResponseDto {
  data: HouseDto;
}

export type CreateHouseResponseDto = HouseSingleResponseDto;
export type UpdateHouseResponseDto = HouseSingleResponseDto;

/** ===== Resource DTO ===== */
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

    /** Backend may return null or unexpected strings (e.g., "availablesss"). */
    status?: string | null; // UI mapper will sanitize to 'available' | 'booked' | null
  };
}
