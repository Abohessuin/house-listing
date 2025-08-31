// src/app/features/housing-edit/components/housing-edit-dialog/housing-edit-dialog.component.ts

import {
  Component,
  ChangeDetectionStrategy,
  computed,
  inject,
} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  ValidatorFn,
  AbstractControl,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';

import { House } from '../../../../core/models/housing/house.model';
import { HousingStore } from '../../../housing/state/housing.store';
import { HousingEditService } from '../../services/housing-edit.service';
import { HousingEditDialogData } from '../../models/housing-edit-dialog.model';

import { FieldError } from '../../../../core/models/errors/field-error.model';
import { mapJsonApiErrors } from '../../../../core/models/errors/jsonapi-error.mapper';

type HousingFormGroup = FormGroup<{
  houseNumber: FormControl<string>;
  blockNumber: FormControl<string>;
  landNumber: FormControl<string>;
  model: FormControl<string>;
  houseType: FormControl<House['houseType']>;
  price: FormControl<number | null>;
  status: FormControl<House['status']>; // nullable
}>;

@Component({
  selector: 'app-housing-edit-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressBarModule,
    MatIconModule,
  ],
  templateUrl: './housing-edit-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HousingEditDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<HousingEditDialogComponent>);
  private readonly dialogData = inject<HousingEditDialogData>(MAT_DIALOG_DATA);
  private readonly editService = inject(HousingEditService);
  private readonly housingStore = inject(HousingStore);

  readonly mode: 'create' | 'edit' = this.dialogData.mode;
  readonly title = this.mode === 'create' ? 'Create House' : 'Edit House';

  // select options
  readonly modelOptions = computed(() =>
    this.housingStore.allModels().map((m) => m.model)
  );
  readonly houseTypeOptions: Array<House['houseType']> = [
    'apartment',
    'townhouse',
    'villa',
  ];
  readonly statusOptions: Array<Exclude<House['status'], null>> = [
    'available',
    'booked',
  ];

  // reactive form
  form: HousingFormGroup = new FormGroup({
    houseNumber: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, this.uniqueHouseNumberValidator()],
    }),
    blockNumber: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    landNumber: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    model: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    houseType: new FormControl<House['houseType']>('apartment', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    price: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(0)],
    }),
    status: new FormControl<House['status']>(null),
  });

  pending = false;

  constructor() {
    if (this.mode === 'edit') {
      const existing = (this.dialogData as { mode: 'edit'; house: House })
        .house;
      this.form.setValue({
        houseNumber: existing.houseNumber,
        blockNumber: existing.blockNumber,
        landNumber: existing.landNumber,
        model: existing.model ?? '',
        houseType: existing.houseType,
        price: existing.price,
        status: existing.status ?? null,
      });
    }
  }

  // ---- validators ----
  private uniqueHouseNumberValidator(): ValidatorFn {
    const currentId =
      this.mode === 'edit'
        ? (this.dialogData as { mode: 'edit'; house: House }).house.id
        : null;

    return (control: AbstractControl) => {
      const value = String(control.value ?? '').trim();
      if (!value) return null;

      const isDuplicate = this.housingStore
        .allHouses()
        .some((h) => h.houseNumber === value && h.id !== currentId);

      return isDuplicate ? { duplicateHouseNumber: true } : null;
    };
  }

  // ---- actions ----
  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.pending = true;

    if (this.mode === 'create') {
      const newHouse: House = {
        id: '', // server generated
        houseNumber: this.form.value.houseNumber!,
        blockNumber: this.form.value.blockNumber!,
        landNumber: this.form.value.landNumber!,
        model: this.form.value.model!,
        houseType: this.form.value.houseType!,
        price: Number(this.form.value.price),
        status: this.form.value.status ?? null,
      };

      this.editService.createHouse$(newHouse).subscribe({
        next: (created) => {
          if (created) this.dialogRef.close(true);
        },
        error: (err) => this.applyServerErrors(err),
        complete: () => (this.pending = false),
      });
    } else {
      const current = (this.dialogData as { mode: 'edit'; house: House }).house;

      const patch: Partial<House> = {
        houseNumber: this.form.value.houseNumber!,
        blockNumber: this.form.value.blockNumber!,
        landNumber: this.form.value.landNumber!,
        model: this.form.value.model!,
        houseType: this.form.value.houseType!,
        price: Number(this.form.value.price),
        status: this.form.value.status ?? null,
      };

      this.editService.updateHouse$(current.id, patch).subscribe({
        next: (updated) => {
          if (updated) this.dialogRef.close(true);
        },
        error: (err) => this.applyServerErrors(err),
        complete: () => (this.pending = false),
      });
    }
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  private applyServerErrors(err: unknown): void {
    const fieldErrors: FieldError[] = mapJsonApiErrors(err);
    if (!fieldErrors.length) return;

    const dtoToFormMap: Record<string, keyof HousingFormGroup['controls']> = {
      house_number: 'houseNumber',
      block_number: 'blockNumber',
      land_number: 'landNumber',
      model: 'model',
      house_type: 'houseType',
      price: 'price',
      status: 'status',
    };

    for (const fe of fieldErrors) {
      const controlName = dtoToFormMap[fe.field];
      const control = controlName ? this.form.controls[controlName] : null;
      if (control) {
        control.setErrors({ server: fe.message, ...control.errors });
        control.markAsTouched();
      }
    }
  }
}
