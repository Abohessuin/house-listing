import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  constructor(private snack: MatSnackBar) {}

  success(msg: string) {
    this.snack.open(msg, 'OK', {
      duration: 2500,
      panelClass: ['bg-green-600', 'text-white'],
    });
  }
  error(msg: string) {
    this.snack.open(msg, 'OK', {
      duration: 3500,
      panelClass: ['bg-red-600', 'text-white'],
    });
  }
  info(msg: string) {
    this.snack.open(msg, 'OK', { duration: 2500 });
  }
}
