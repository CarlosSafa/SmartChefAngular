import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'bienvenida', pathMatch: 'full' },

  // ── Fuera del menú ───────────────────────────────────────────
  { path: 'bienvenida',
    loadComponent: () => import('./paginas/bienvenida/bienvenida.page').then(m => m.BienvenidaPage) },
  { path: 'login',
    loadComponent: () => import('./paginas/login/login.page').then(m => m.LoginPage) },
  { path: 'registro',
    loadComponent: () => import('./paginas/registro/registro.page').then(m => m.RegistroPage) },

  // ── Dentro del menú ──────────────────────────────────────────
  { path: 'app',
    loadComponent: () => import('./paginas/tabs/tabs.page').then(m => m.TabsPage),
    children: [
      // Pestaña Inicio (y lo que se abre desde ella). Las rutas fijas, antes que la de :id
      { path: 'inicio',
        loadComponent: () => import('./paginas/inicio/inicio.page').then(m => m.InicioPage) },
      { path: 'inicio/despensa',
        loadComponent: () => import('./paginas/despensa/despensa.page').then(m => m.DespensaPage) },
      { path: 'inicio/preferencias',
        loadComponent: () => import('./paginas/preferencias/preferencias.page').then(m =>
          m.PreferenciasPage) },
      { path: 'inicio/receta/:id',
        loadComponent: () => import('./paginas/receta-detalle/receta-detalle.page').then(m =>
          m.RecetaDetallePage) },

      { path: 'favoritos',
        loadComponent: () => import('./paginas/favoritos/favoritos.page').then(m => m.FavoritosPage) },

      { path: 'compra',
        loadComponent: () => import('./paginas/compra/compra.page').then(m => m.CompraPage) },

      { path: 'historial',
        loadComponent: () => import('./paginas/historial/historial.page').then(m => m.HistorialPage) },
      { path: 'historial/nuevo',
        loadComponent: () => import('./paginas/registro-comida/registro-comida.page').then(m =>
          m.RegistroComidaPage) },

      { path: 'perfil',
        loadComponent: () => import('./paginas/perfil/perfil.page').then(m => m.PerfilPage) },
      // Zona del chef (dentro de la pestaña Perfil). Las fijas antes de las que llevan :id
      { path: 'perfil/recetas',
        loadComponent: () => import('./paginas/mis-recetas/mis-recetas.page').then(m => m.MisRecetasPage) },
      { path: 'perfil/recetas/nueva',
        loadComponent: () => import('./paginas/receta-form/receta-form.page').then(m => m.RecetaFormPage) },
      { path: 'perfil/recetas/:id/editar',
        loadComponent: () => import('./paginas/receta-form/receta-form.page').then(m => m.RecetaFormPage) },
      { path: 'perfil/informes',
        loadComponent: () => import('./paginas/informes/informes.page').then(m => m.InformesPage) },

      { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    ],
  },

  // ── Pantalla completa, sin menú: modo cocina paso a paso ─────
  { path: 'cocinar/:id',
    loadComponent: () => import('./paginas/modo-cocina/modo-cocina.page').then(m => m.ModoCocinaPage) },

  // ── Cualquier otra dirección: SIEMPRE LA ÚLTIMA ──────────────
  { path: '**',
    loadComponent: () => import('./paginas/no-encontrada/no-encontrada.page').then(m =>
      m.NoEncontradaPage) },
];
