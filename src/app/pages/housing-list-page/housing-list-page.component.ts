import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  inject,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { ModelSectionComponent } from '../../features/housing/components/model-section/model-section.component';
import { HousingService } from '../../features/housing/services/housing.service';
import { AuthService } from '../../features/auth/services/auth.service';
import { FilterBarComponent } from '../../features/filter/components/filter-bar/filter-bar.component';
import { FilterService } from '../../features/filter/services/filter.service';
import { HousingEditService } from '../../features/housing-edit/services/housing-edit.service';

@Component({
  selector: 'app-housing-list-page',
  standalone: true,
  imports: [MatButtonModule, FilterBarComponent, ModelSectionComponent],
  templateUrl: './housing-list-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HousingListPageComponent implements OnInit {
  housing = inject(HousingService);
  auth = inject(AuthService);
  filter = inject(FilterService);
  housingEdit = inject(HousingEditService);
  ngOnInit(): void {
    this.housing.loadAll();
  }

  createHouse() {
    this.housingEdit.openCreateDialog();
  }

  onEdit(houseId: string) {
    this.housingEdit.openEditDialog(houseId);
  }
}
