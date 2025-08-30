import { inject, Injectable } from '@angular/core';
import { forkJoin, of } from 'rxjs';
import { catchError, finalize, map, tap } from 'rxjs/operators';

import { HousesApi } from '../http/houses.api';
import { HouseModelsApi } from '../http/house-models.api';
import { HousingStore } from '../state/housing.store';
import { NotificationService } from '../../../core/services/notification.service';
import { toHouseModels } from '../../../core/models/housing/house-model.mapper';
import {
  toCreateHouseRequest,
  toHouse,
  toHouses,
  toUpdateHouseRequest,
} from '../../../core/models/housing/house.mapper';
import { House } from '../../../core/models/housing/house.model';

@Injectable({ providedIn: 'root' })
export class HousingService {
  private housesApi = inject(HousesApi);
  private modelsApi = inject(HouseModelsApi);
  private store = inject(HousingStore);
  private notify = inject(NotificationService);

  allModels = this.store.allModels;
  allHouses = this.store.allHouses;
  visibleHouses = this.store.visibleHouses;
  modelsWithHouses = this.store.modelsWithHouses;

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

  createHouse(house: House) {
    const req = toCreateHouseRequest(house);
    this.store.setPending(true);
    this.store.setError(null);

    return this.housesApi
      .createHouse(req)
      .pipe(
        map((resp) => toHouse(resp.data)),
        tap((created) => {
          this.store.upsertHouse(created);
          this.notify.success('House created');
        }),
        catchError(() => {
          this.store.setError('Failed to create house');
          this.notify.error('Failed to create house');
          return of(null);
        }),
        finalize(() => this.store.setPending(false))
      )
      .subscribe();
  }

  updateHouse(id: string, partial: Partial<House>) {
    const req = toUpdateHouseRequest({ id, ...partial });
    this.store.setPending(true);
    this.store.setError(null);

    return this.housesApi
      .updateHouse(id, req)
      .pipe(
        map((resp) => toHouse(resp.data)),
        tap((updated) => {
          this.store.upsertHouse(updated);
          this.notify.success('House updated');
        }),
        catchError(() => {
          this.store.setError('Failed to update house');
          this.notify.error('Failed to update house');
          return of(null);
        }),
        finalize(() => this.store.setPending(false))
      )
      .subscribe();
  }
}
