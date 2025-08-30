import { Routes } from '@angular/router';
import { HousingListPageComponent } from './pages/housing-list-page/housing-list-page.component';

export const routes: Routes = [
  { path: '', component: HousingListPageComponent },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login-page/login-page.component').then(
        (c) => c.LoginPageComponent
      ),
  },
  { path: '**', redirectTo: '' },
];
