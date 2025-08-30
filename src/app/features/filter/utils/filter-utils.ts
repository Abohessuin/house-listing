import { House } from '../../../core/models/housing/house.model';
import { FilterCriteria } from '../models/filter.model';

export function applyFilters(houses: House[], c: FilterCriteria): House[] {
  if (!houses?.length) return [];

  const num = (v: unknown) => (v == null || v === '' ? null : Number(v));
  const min = num(c.minPrice);
  const max = num(c.maxPrice);
  const houseNum = (c.houseNumber || '').toLowerCase().trim();
  const block = (c.blockNumber || '').trim();
  const land = (c.landNumber || '').trim();

  return houses.filter((h) => {
    if (houseNum && !String(h.houseNumber).toLowerCase().includes(houseNum))
      return false;
    if (block && h.blockNumber !== block) return false;
    if (land && h.landNumber !== land) return false;

    const price = Number(h.price ?? 0);
    if (min != null && price < min) return false;
    if (max != null && price > max) return false;

    return true;
  });
}
