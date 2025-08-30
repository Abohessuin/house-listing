import {
  Component,
  ChangeDetectionStrategy,
  OnDestroy,
  OnInit,
  inject,
} from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Subscription } from 'rxjs';
import { FilterService } from '../../services/filter.service';
import { FilterCriteria } from '../../models/filter.model';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
type FilterForm = FormGroup<{
  houseNumber: FormControl<string>;
  blockNumber: FormControl<string>;
  landNumber: FormControl<string>;
  minPrice: FormControl<number | null>;
  maxPrice: FormControl<number | null>;
}>;

@Component({
  selector: 'app-filter-bar',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
  ],
  templateUrl: './filter-bar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilterBarComponent implements OnInit, OnDestroy {
  filters = inject(FilterService);

  form: FilterForm = new FormGroup({
    houseNumber: new FormControl<string>('', { nonNullable: true }),
    blockNumber: new FormControl<string>('', { nonNullable: true }),
    landNumber: new FormControl<string>('', { nonNullable: true }),
    minPrice: new FormControl<number | null>(null),
    maxPrice: new FormControl<number | null>(null),
  });

  private sub?: Subscription;

  ngOnInit(): void {
    const c = this.filters.criteria();
    this.form.setValue(c, { emitEvent: false });

    this.sub = this.form.valueChanges.subscribe(
      (val: Partial<FilterCriteria>) => {
        this.filters.setCriteria(val);
      }
    );
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  reset() {
    this.filters.reset();
    const c = this.filters.criteria();
    this.form.setValue(c, { emitEvent: false });
  }
}
