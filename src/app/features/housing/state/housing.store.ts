import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';

import {
  withHouseModelsFeature,
  HOUSE_MODELS_COLLECTION,
} from './house-models.feature';
import { removeAllEntities } from '@ngrx/signals/entities';
import { withHousesFeature, HOUSES_COLLECTION } from './houses.feature';
import { groupModelsWithHouses } from '../utils/store-utils';
import { withDevtools } from '@angular-architects/ngrx-toolkit';
import { HouseModelingWithHouses } from '../../../core/models/housing/model-with-houses.model';
import { filterVisibleHouses } from '../../../core/utils/helper';

export const HOUSING_STORE_NAME = 'housing';

type ParentState = {
  loaded: boolean;
  pending: boolean;
  error: string | null;
};

const PARENT_INITIAL: ParentState = {
  loaded: false,
  pending: false,
  error: null,
};

export const HousingStore = signalStore(
  { providedIn: 'root' },
  withDevtools(HOUSING_STORE_NAME),
  withState<ParentState>(PARENT_INITIAL),
  withHouseModelsFeature(),
  withHousesFeature(),
  withComputed(({ houseModelingEntitiesEntities, houseEntitiesEntities }) => ({
    allModels: computed(() => houseModelingEntitiesEntities()),
    allHouses: computed(() => houseEntitiesEntities()),
    visibleHouses: computed(() => filterVisibleHouses(houseEntitiesEntities())),
    modelsWithHouses: computed<HouseModelingWithHouses[]>(() =>
      groupModelsWithHouses(
        houseModelingEntitiesEntities(),
        houseEntitiesEntities()
      )
    ),
  })),

  withMethods((store) => ({
    clear() {
      patchState(
        store,
        {
          ...PARENT_INITIAL,
        },
        removeAllEntities({ collection: HOUSE_MODELS_COLLECTION }),
        removeAllEntities({ collection: HOUSES_COLLECTION })
      );
    },
    setLoaded(loaded: boolean) {
      patchState(store, { loaded });
    },
    setPending(pending: boolean) {
      patchState(store, { pending });
    },
    setError(error: string | null) {
      patchState(store, { error });
    },
  }))
);
