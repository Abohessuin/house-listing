import {
  Component,
  ChangeDetectionStrategy,
  EventEmitter,
  Input,
  Output,
  signal,
} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { House } from '../../../../core/models/housing/house.model';
import { HouseGridComponent } from '../house-grid/house-grid.component';
import { HouseModeling } from '../../../../core/models/housing/house-modeling.model';

@Component({
  selector: 'app-model-section',
  standalone: true,
  imports: [MatCardModule, MatIconModule, HouseGridComponent],
  templateUrl: './model-section.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModelSectionComponent {
  @Input({ required: true }) model!: HouseModeling;
  @Input({ required: true }) houses!: House[];
  @Output() edit = new EventEmitter<string>();

  readonly placeholderSrc = 'assets/images/house-placeholder.jpg';

  expanded = signal(true);
  toggleExpanded(): void {
    this.expanded.update((v) => !v);
  }

  onBannerError(ev: Event): void {
    (ev.target as HTMLImageElement).src = this.placeholderSrc;
  }
}
