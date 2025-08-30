import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import {
  FilterCriteria,
  FilterKey,
  FilterState,
  FILTER_KEYS,
} from '../models/filter.model';
import { withDevtools } from '@angular-architects/ngrx-toolkit';
import { coerceField } from '../utils/store-utils';

const INITIAL_CRITERIA: FilterCriteria = {
  houseNumber: '',
  blockNumber: '',
  landNumber: '',
  minPrice: null,
  maxPrice: null,
};

const INITIAL_STATE: FilterState = {
  criteria: INITIAL_CRITERIA,
};

export const FilterStore = signalStore(
  { providedIn: 'root' },
  withDevtools('filter'),
  withState<FilterState>(INITIAL_STATE),

  withComputed(({ criteria }) => ({
    hasActiveFilters: computed(() => {
      const c = criteria();
      return !!(
        c.houseNumber ||
        c.blockNumber ||
        c.landNumber ||
        c.minPrice != null ||
        c.maxPrice != null
      );
    }),
  })),

  withMethods((store) => ({
    setCriteria(patch: Partial<FilterCriteria>) {
      const current = store.criteria();
      const next: FilterCriteria = { ...current };

      for (const key of FILTER_KEYS) {
        if (key in patch) {
          // @ts-expect-error: generic index – safe via FILTER_KEYS contract
          next[key] = coerceField(key, patch[key]);
        }
      }
      patchState(store, { criteria: next });
    },

    setField<K extends FilterKey>(key: K, value: FilterCriteria[K]) {
      patchState(store, {
        criteria: {
          ...store.criteria(),
          [key]: coerceField(key, value),
        } as FilterCriteria,
      });
    },

    reset() {
      patchState(store, { criteria: { ...INITIAL_CRITERIA } });
    },
  }))
);
