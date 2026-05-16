import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [

  // Rutas públicas
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
  { path: 'booking', loadChildren: () => import('./features/booking/booking.routes').then(m => m.BOOKING_ROUTES) },

  // Administrador
  {
    path: 'admin',
    canActivate: [authGuard],
    loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES),
  },

  // Auth
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },
];
