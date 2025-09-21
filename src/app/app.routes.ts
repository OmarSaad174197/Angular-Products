import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth/auth.service';
import { map, take } from 'rxjs';
import { Router } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'products',
    loadComponent: () => import('./products/product-list.component').then(m => m.ProductListComponent),
    canActivate: [() => {
      const authService = inject(AuthService);
      const router = inject(Router);
      return authService.isAuthenticated$.pipe(
        take(1),
        map(isAuth => {
          if (!isAuth) {
            router.navigate(['/login']);
            return false;
          }
          return true;
        })
      );
    }]
  },
  { path: '**', redirectTo: '/login' }
];
