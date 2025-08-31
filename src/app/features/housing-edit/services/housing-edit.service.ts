import { Injectable, computed, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { finalize, map, tap } from 'rxjs';
import { HousingEditDialogComponent } from '../components/housing-edit-dialog/housing-edit-dialog.component';
import { HousingEditDialogData } from '../models/housing-edit-dialog.model';
import { HousingEditApiService } from '../http/housing-edit.api';
import { House } from '../../../core/models/housing/house.model';
import { HousingStore } from '../../housing/state/housing.store';
import { toHouse } from '../../../core/models/housing/house.mapper';
import {
  CreateHouseRequestDto,
  UpdateHouseRequestDto,
} from '../models/housing-edit.dto';
import { HouseSingleResponseDto } from '../../../core/models/housing/house.dto';
import {
  toCreateHouseRequest,
  toUpdateHouseRequest,
} from '../models/housing-edit.mapper';

@Injectable({ providedIn: 'root' })
export class HousingEditService {
  private readonly dialog = inject(MatDialog);
  private readonly api = inject(HousingEditApiService);
  private readonly store = inject(HousingStore);

  // expose models for selects where needed
  readonly allModelCodes = computed(() =>
    this.store.allModels().map((m) => m.model)
  );

  // ===== CRUD (observables so dialog can surface server errors) =====
  createHouse$(house: House) {
    const request: CreateHouseRequestDto = toCreateHouseRequest(house);
    this.store.setPending(true);
    this.store.setError(null);

    return this.api.createHouse(request).pipe(
      map((resp: HouseSingleResponseDto) => toHouse(resp.data)),
      tap((created) => this.store.upsertHouse(created)),
      finalize(() => this.store.setPending(false))
    );
  }

  updateHouse$(houseId: string, partial: Partial<House>) {
    const request: UpdateHouseRequestDto = toUpdateHouseRequest({
      id: houseId,
      ...partial,
    });
    this.store.setPending(true);
    this.store.setError(null);

    return this.api.updateHouse(houseId, request).pipe(
      map((resp: HouseSingleResponseDto) => toHouse(resp.data)),
      tap((updated) => this.store.upsertHouse(updated)),
      finalize(() => this.store.setPending(false))
    );
  }

  // ===== Dialog openers =====
  openCreateDialog() {
    const data: HousingEditDialogData = { mode: 'create' };
    this.dialog.open(HousingEditDialogComponent, {
      data,
      width: '950px',
      maxWidth: '950px',
    });
  }

  openEditDialog(houseId: string) {
    const house = this.store.allHouses().find((h) => h.id === houseId);
    if (!house) return;
    const data: HousingEditDialogData = { mode: 'edit', house };
    this.dialog.open(HousingEditDialogComponent, {
      data,
      width: '950px',
      maxWidth: '950px',
    });
  }
}
