import { computed } from '@angular/core';
import {
  patchState,
  signalStoreFeature,
  type,
  withComputed,
  withMethods,
} from '@ngrx/signals';
import {
  addEntities,
  removeAllEntities,
  setAllEntities,
  updateEntity,
  withEntities,
} from '@ngrx/signals/entities';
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

      /** Upsert semantics: try update, then add if missing */
      upsertHouseModel(model: HouseModeling) {
        patchState(
          store,
          updateEntity(
            { id: model[HOUSE_MODELS_ID_KEY] as any, changes: model },
            {
              collection: HOUSE_MODELS_COLLECTION,
              selectId: (e: HouseModeling) => e[HOUSE_MODELS_ID_KEY] as any,
            }
          ),
          addEntities([model], {
            collection: HOUSE_MODELS_COLLECTION,
            selectId: (e) => e[HOUSE_MODELS_ID_KEY] as any,
          })
        );
      },

      /** Optional: update by id for symmetry */
      updateHouseModel(id: string, partial: Partial<HouseModeling>) {
        patchState(
          store,
          updateEntity(
            { id: id as any, changes: partial as any },
            {
              collection: HOUSE_MODELS_COLLECTION,
              selectId: (e: HouseModeling) => e[HOUSE_MODELS_ID_KEY] as any,
            }
          )
        );
      },

      /** Clear collection */
      clearHouseModels() {
        patchState(
          store,
          removeAllEntities({ collection: HOUSE_MODELS_COLLECTION })
        );
      },
    })),

    // Array-first selectors
    withComputed(({ houseModelingEntitiesEntities }) => ({
      houseModelingList: computed(() => houseModelingEntitiesEntities()),
      houseModelsByCode: computed(() =>
        buildModelsByCode(houseModelingEntitiesEntities())
      ),
    }))
  );
}
