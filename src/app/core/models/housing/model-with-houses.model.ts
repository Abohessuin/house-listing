import { HouseModeling } from './house-modeling.model';
import { House } from './house.model';

export interface HouseModelingWithHouses {
  model: HouseModeling;
  houses: House[];
}
