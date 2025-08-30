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
import { House } from '../../../core/models/housing/house.model';

export const HOUSES_COLLECTION = 'houseEntities';
const HOUSES_ID_KEY: keyof House = 'id';

export function withHousesFeature() {
  return signalStoreFeature(
    withEntities({ collection: HOUSES_COLLECTION, entity: type<House>() }),

    withMethods((store) => ({
      setHouses(houses: House[]) {
        patchState(
          store,
          setAllEntities(houses, {
            collection: HOUSES_COLLECTION,
            selectId: (e) => e[HOUSES_ID_KEY] as any,
          })
        );
      },

      upsertHouse(house: House) {
        patchState(
          store,
          updateEntity(
            { id: house[HOUSES_ID_KEY] as any, changes: house },
            {
              collection: HOUSES_COLLECTION,
              selectId: (e: House) => e[HOUSES_ID_KEY] as any,
            }
          ),
          addEntities([house], {
            collection: HOUSES_COLLECTION,
            selectId: (e) => e[HOUSES_ID_KEY] as any,
          })
        );
      },

      updateHouse(id: string, partial: Partial<House>) {
        patchState(
          store,
          updateEntity(
            { id: id as any, changes: partial as any },
            {
              collection: HOUSES_COLLECTION,
              selectId: (e: House) => e[HOUSES_ID_KEY] as any,
            }
          )
        );
      },

      clearHouses() {
        patchState(store, removeAllEntities({ collection: HOUSES_COLLECTION }));
      },
    })),

    withComputed(({ houseEntitiesEntities }) => ({
      houseList: computed(() => houseEntitiesEntities()),
    }))
  );
}
