import { House } from '../models/housing/house.model';

export function filterVisibleHouses(houses: House[]): House[] {
  return houses.filter((h) => h.status !== 'booked' && !!h.model);
}

export function filterHousesWithModel(houses: House[]): House[] {
  return houses.filter((h) => !!h.model);
}
