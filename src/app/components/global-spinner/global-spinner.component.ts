import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { NgIf } from '@angular/common';
import { LoadingService } from '../../core/services/loading.service';

@Component({
  selector: 'global-spinner',
  standalone: true,
  imports: [MatProgressBarModule, NgIf],
  templateUrl: './global-spinner.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GlobalSpinnerComponent {
  loading = inject(LoadingService).active;
}
