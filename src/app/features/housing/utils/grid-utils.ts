import {
  ColDef,
  ICellRendererParams,
  ValueFormatterParams,
} from 'ag-grid-community';
import { House } from '../../../core/models/housing/house.model';

export type IsAuthedFn = () => boolean;
export type EditHandler = (id: string) => void;

/** Strongly-typed action cell renderer (no implicit any). */
export function actionCellRenderer(isAuthed: IsAuthedFn, onEdit: EditHandler) {
  return (
    params: ICellRendererParams<House, number, unknown>
  ): HTMLElement | string => {
    if (!isAuthed()) return '';
    const e = document.createElement('button');
    e.className = 'mat-mdc-button mat-mdc-button-base mat-unthemed px-2';
    e.textContent = 'Edit';
    e.addEventListener('click', () => onEdit(params.data!.id));
    return e;
  };
}

/** Column defs for the House grid (kept minimal). */
export function createHouseColumnDefs(
  isAuthed: IsAuthedFn,
  onEdit: EditHandler
): ColDef<House>[] {
  return [
    {
      headerName: 'House #',
      field: 'houseNumber',
      sortable: true,
      filter: true,
    },
    {
      headerName: 'Block',
      field: 'blockNumber',
      sortable: true,
      filter: true,
      maxWidth: 140,
    },
    {
      headerName: 'Land',
      field: 'landNumber',
      sortable: true,
      filter: true,
      maxWidth: 160,
    },
    {
      headerName: 'Type',
      field: 'houseType',
      sortable: true,
      filter: true,
      maxWidth: 160,
    },
    {
      headerName: 'Model',
      field: 'model',
      sortable: true,
      filter: true,
      maxWidth: 180,
    },
    {
      headerName: 'Price',
      field: 'price',
      sortable: true,
      valueFormatter: ({ value }: ValueFormatterParams<House, number>) =>
        value == null ? '' : Number(value).toLocaleString(),
      cellClass: 'text-right',
      headerClass: 'text-right',
      maxWidth: 180,
    },
    {
      headerName: '',
      colId: 'actions',
      maxWidth: 140,
      cellRenderer: actionCellRenderer(isAuthed, onEdit),
    },
  ];
}
