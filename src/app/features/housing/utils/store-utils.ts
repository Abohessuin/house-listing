import { HouseModeling } from '../../../core/models/housing/house-modeling.model';
import { House } from '../../../core/models/housing/house.model';
import { HouseModelingWithHouses } from '../../../core/models/housing/model-with-houses.model';

export function buildModelsByCode(
  models: HouseModeling[]
): Map<string, HouseModeling> {
  const map = new Map<string, HouseModeling>();
  for (const m of models) map.set(m.model, m);
  return map;
}

export function filterVisibleHouses(houses: House[]): House[] {
  return houses.filter((h) => h.status !== 'booked' && !!h.model);
}

export function groupModelsWithHouses(
  models: HouseModeling[],
  houses: House[]
): HouseModelingWithHouses[] {
  const visible = filterVisibleHouses(houses);

  const byModel = new Map<string, House[]>();
  for (const h of visible) {
    const key = h.model as string;
    const arr = byModel.get(key);
    if (arr) arr.push(h);
    else byModel.set(key, [h]);
  }

  const groups: HouseModelingWithHouses[] = [];
  for (const m of models) {
    groups.push({ model: m, houses: byModel.get(m.model) ?? [] });
  }
  return groups;
}
