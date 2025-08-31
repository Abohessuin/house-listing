import { House } from '../../../core/models/housing/house.model';

export type HousingEditDialogData =
  | { mode: 'create' }
  | { mode: 'edit'; house: House };
