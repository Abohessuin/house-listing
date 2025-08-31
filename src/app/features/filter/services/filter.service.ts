import { Injectable, computed, inject } from '@angular/core';
import { FilterStore } from '../state/filter.store';
import { applyFilters } from '../utils/filter-utils';
import { FilterCriteria, FilterKey } from '../models/filter.model';
import { AuthService } from '../../auth/services/auth.service';
import { HousingStore } from '../../housing/state/housing.store';
import {
  filterHousesWithModel,
  filterVisibleHouses,
} from '../../../core/utils/helper';
import { groupModelsWithHouses } from '../../housing/utils/store-utils';

@Injectable({ providedIn: 'root' })
export class FilterService {
  private readonly housingStore = inject(HousingStore);
  private readonly filterStore = inject(FilterStore);
  private readonly authService = inject(AuthService);
  blockOptions = computed(() => {
    const set = new Set(
      this.housingStore
        .allHouses()
        .map((h) => h.blockNumber)
        .filter(Boolean)
    );
    return Array.from(set).sort();
  });

  landOptions = computed(() => {
    const set = new Set(
      this.housingStore
        .allHouses()
        .map((h) => h.landNumber)
        .filter(Boolean)
    );
    return Array.from(set).sort();
  });

  criteria = this.filterStore.criteria;

  filteredModelsWithHouses = computed(() => {
    const models = this.housingStore.allModels();
    const allHouses = this.housingStore.allHouses();
    const isAuthenticated = this.authService.isAuthenticated();

    const baseHouses = isAuthenticated
      ? filterHousesWithModel(allHouses) // allow booked, require model present
      : filterVisibleHouses(allHouses); // public: hide booked + require model present

    const filtered = applyFilters(baseHouses, this.filterStore.criteria());
    return groupModelsWithHouses(models, filtered);
  });

  setCriteria(patch: Partial<FilterCriteria>) {
    this.filterStore.setCriteria(patch);
  }
  setField<K extends FilterKey>(key: K, value: FilterCriteria[K]) {
    this.filterStore.setField(key, value);
  }
  reset() {
    this.filterStore.reset();
  }
  hasActiveFilters = this.filterStore.hasActiveFilters;
}
