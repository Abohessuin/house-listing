import { inject, Injectable } from '@angular/core';
import { forkJoin, of } from 'rxjs';
import { catchError, finalize, map, tap } from 'rxjs/operators';

import { HousesApi } from '../http/houses.api';
import { HouseModelsApi } from '../http/house-models.api';
import { HousingStore } from '../state/housing.store';
import { NotificationService } from '../../../core/services/notification.service';
import { toHouseModels } from '../../../core/models/housing/house-model.mapper';
import { toHouses } from '../../../core/models/housing/house.mapper';

@Injectable({ providedIn: 'root' })
export class HousingService {
  private housesApi = inject(HousesApi);
  private modelsApi = inject(HouseModelsApi);
  private store = inject(HousingStore);
  private notify = inject(NotificationService);

  loadAll() {
    this.store.setPending(true);
    this.store.setError(null);

    return forkJoin({
      models: this.modelsApi.getHouseModels(),
      houses: this.housesApi.getHouses(),
    })
      .pipe(
        map(({ models, houses }) => ({
          models: toHouseModels(models),
          houses: toHouses(houses),
        })),
        tap(({ models, houses }) => {
          this.store.setModels(models);
          this.store.setHouses(houses);
          this.store.setLoaded(true);
        }),
        catchError(() => {
          this.store.setError('Failed to load housing data');
          this.notify.error('Failed to load housing data');
          return of(null);
        }),
        finalize(() => this.store.setPending(false))
      )
      .subscribe();
  }
}
