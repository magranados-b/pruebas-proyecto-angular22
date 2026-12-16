import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { guestGuard } from './guards/guest-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then((m) => m.Login),
    canActivate: [guestGuard]
  },
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout').then((m) => m.MainLayout),
    canActivate: [authGuard],
    children: [
      {
        path: 'home',
        loadComponent: () => import('./pages/home/home').then((m) => m.Home),
      },
      {
        path: 'users',
        loadComponent: () => import('./pages/usuarios/lista-usuarios/lista-usuarios').then((m) => m.ListaUsuarios),
      },
      {
        path: 'users/new',
        loadComponent: () => import('./pages/usuarios/agregar-usuario/agregar-usuario').then((m) => m.AgregarUsuario),
      },
      {
        path: 'users/edit/:id',
        loadComponent: () => import('./pages/usuarios/detalle-usuario/detalle-usuario').then((m) => m.DetalleUsuario),
      },
      {
        path: 'users/:id',
        loadComponent: () => import('./pages/usuarios/detalle-usuario/detalle-usuario').then((m) => m.DetalleUsuario),
      },
      {
        path: 'products',
        loadComponent: () => import('./pages/productos/pages/lista-productos/lista-productos').then((m) => m.ListaProductos),
      },
    ]
  },
  {
    path: '**',
    redirectTo: '/home'
  }
];
