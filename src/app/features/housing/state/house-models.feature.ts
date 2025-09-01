import { computed } from '@angular/core';
import {
  patchState,
  signalStoreFeature,
  type,
  withComputed,
  withMethods,
} from '@ngrx/signals';
import { setAllEntities, withEntities } from '@ngrx/signals/entities';
import { buildModelsByCode } from '../utils/store-utils';
import { HouseModeling } from '../../../core/models/housing/house-modeling.model';

export const HOUSE_MODELS_COLLECTION = 'houseModelingEntities';
const HOUSE_MODELS_ID_KEY: keyof HouseModeling = 'id';

export function withHouseModelsFeature() {
  return signalStoreFeature(
    withEntities({
      collection: HOUSE_MODELS_COLLECTION,
      entity: type<HouseModeling>(),
    }),

    withMethods((store) => ({
      setModels(models: HouseModeling[]) {
        patchState(
          store,
          setAllEntities(models, {
            collection: HOUSE_MODELS_COLLECTION,
            selectId: (e) => e[HOUSE_MODELS_ID_KEY] as any,
          })
        );
      },
    })),

    withComputed(({ houseModelingEntitiesEntities }) => ({
      houseModelingList: computed(() => houseModelingEntitiesEntities()),
      houseModelsByCode: computed(() =>
        buildModelsByCode(houseModelingEntitiesEntities())
      ),
    }))
  );
}
