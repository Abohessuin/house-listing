import { Injectable, computed, inject } from '@angular/core';
import { HousingStore } from '../../housing/state/housing.store';
import { FilterStore } from '../state/filter.store';
import { applyFilters } from '../utils/filter-utils';
import { groupModelsWithHouses } from '../../housing/utils/store-utils';
import { FilterCriteria, FilterKey } from '../models/filter.model';

@Injectable({ providedIn: 'root' })
export class FilterService {
  private housing = inject(HousingStore);
  private store = inject(FilterStore);

  blockOptions = computed(() => {
    const set = new Set(
      this.housing
        .allHouses()
        .map((h) => h.blockNumber)
        .filter(Boolean)
    );
    return Array.from(set).sort();
  });

  landOptions = computed(() => {
    const set = new Set(
      this.housing
        .allHouses()
        .map((h) => h.landNumber)
        .filter(Boolean)
    );
    return Array.from(set).sort();
  });

  criteria = this.store.criteria;

  filteredModelsWithHouses = computed(() => {
    const models = this.housing.allModels();
    const visible = this.housing.visibleHouses();
    const filtered = applyFilters(visible, this.store.criteria());
    return groupModelsWithHouses(models, filtered);
  });

  setCriteria(patch: Partial<FilterCriteria>) {
    this.store.setCriteria(patch);
  }
  setField<K extends FilterKey>(key: K, value: FilterCriteria[K]) {
    this.store.setField(key, value);
  }
  reset() {
    this.store.reset();
  }
  hasActiveFilters = this.store.hasActiveFilters;
}
