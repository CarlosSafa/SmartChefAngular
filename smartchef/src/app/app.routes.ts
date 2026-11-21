import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'especies', // al abrir la app, vamos a especies
    pathMatch: 'full',

  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'especies',
    loadComponent: () => import('./paginas/especies/especies.page').then((m) => m.EspeciesPage),
  },
  {
    path: 'acuarios',
    loadComponent: () => import('./paginas/acuarios/acuarios.page').then((m) => m.AcuariosPage),
  },
  {
    path: 'salud',
    loadComponent: () => import('./paginas/salud/salud.page').then((m) => m.SaludPage),
  },
  {
    path: 'perfil',
    loadComponent: () => import('./paginas/perfil/perfil.page').then((m) => m.PerfilPage),
  },
];
