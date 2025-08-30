export type HouseStatus = 'available' | 'booked';

export interface House {
  id: string;
  houseNumber: string;
  price: number;
  blockNumber: string;
  landNumber: string;
  houseType: string; // keep open-ended (api-provided)
  model: string | null;
  status: HouseStatus | null;
}
