import { FilterCriteria, FilterKey } from '../models/filter.model';

export function coerceField<K extends FilterKey>(
  key: K,
  value: unknown
): FilterCriteria[K] {
  switch (key) {
    case 'houseNumber':
    case 'blockNumber':
    case 'landNumber':
      return (value ?? '') as string as FilterCriteria[K];

    case 'minPrice':
    case 'maxPrice': {
      if (value === '' || value === undefined || value === null) {
        return null as FilterCriteria[K];
      }
      const n = Number(value);
      return (Number.isFinite(n) ? n : null) as FilterCriteria[K];
    }

    default: {
      return value as FilterCriteria[K];
    }
  }
}
