import {
  Component,
  ChangeDetectionStrategy,
  EventEmitter,
  Input,
  Output,
  inject,
} from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../auth/services/auth.service';
import { createHouseColumnDefs } from '../../utils/grid-utils';
import { House } from '../../../../core/models/housing/house.model';

@Component({
  selector: 'app-house-grid',
  standalone: true,
  imports: [AgGridAngular, MatButtonModule],
  templateUrl: './house-grid.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HouseGridComponent {
  private auth = inject(AuthService);

  @Input({ required: true }) rowData: House[] = [];
  @Output() edit = new EventEmitter<string>();

  // pulled from utils; no implicit any
  columnDefs: ColDef<House>[] = createHouseColumnDefs(
    () => this.auth.isAuthenticated(),
    (id: string) => this.edit.emit(id)
  );

  defaultColDef: ColDef = {
    resizable: true,
    sortable: true,
  };
}
