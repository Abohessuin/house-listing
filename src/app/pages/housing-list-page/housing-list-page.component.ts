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

@Component({
  selector: 'app-housing-list-page',
  standalone: true,
  imports: [MatButtonModule, ModelSectionComponent],
  templateUrl: './housing-list-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HousingListPageComponent implements OnInit {
  housing = inject(HousingService);
  auth = inject(AuthService);

  ngOnInit(): void {
    this.housing.loadAll();
  }

  createHouse() {
    // Part 7 will open a dialog here.
    console.log('Create house (dialog comes in Part 7)');
  }

  onEdit(id: string) {
    // Part 7 will open the edit dialog here.
    console.log('Edit house id:', id);
  }
}
