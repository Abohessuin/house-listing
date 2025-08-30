export type FilterCriteria = {
  houseNumber: string;
  blockNumber: string;
  landNumber: string;
  minPrice: number | null;
  maxPrice: number | null;
};

export type FilterState = {
  criteria: FilterCriteria;
};

/** Type-safe list of keys you can set */
export const FILTER_KEYS = [
  'houseNumber',
  'blockNumber',
  'landNumber',
  'minPrice',
  'maxPrice',
] as const;

export type FilterKey = (typeof FILTER_KEYS)[number];
