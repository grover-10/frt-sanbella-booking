import { Routes }   from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    children: [
      { path: 'users',        loadComponent: () => import('./user-management/user-list/user-list.component').then(m => m.UserListComponent) },
      { path: 'users/new',    loadComponent: () => import('./user-management/user-form/user-form.component').then(m => m.UserFormComponent) },
      { path: 'users/edit/:id', loadComponent: () => import('./user-management/user-form/user-form.component').then(m => m.UserFormComponent) },
      { path: '', redirectTo: 'users', pathMatch: 'full' },
    ]
  }
];
