import { signal } from '@angular/core';
import { Usuario } from '../modelos/usuario';

// Quién ha iniciado sesión. De momento lo decidimos por el correo (en la entrega 2 lo dirá la API):
//   chef@...   → CHEF  (Lucía, que publica recetas)
//   admin@...  → ADMIN (puede gestionar todas las recetas)
//   cualquier otro → USUARIO
export const SESION = signal<Usuario>({ nombre: 'Carlos', correo: 'carlos@smartchef.es', rol: 'USUARIO' });

export function iniciarSesion(correo: string) {
  const limpio = correo.trim().toLowerCase();
  if (limpio.startsWith('chef@')) {
    SESION.set({ nombre: 'Lucía', correo: limpio, rol: 'CHEF' });
  } else if (limpio.startsWith('admin@')) {
    SESION.set({ nombre: 'Admin', correo: limpio, rol: 'ADMIN' });
  } else {
    SESION.set({ nombre: 'Carlos', correo: limpio, rol: 'USUARIO' });
  }
}

export function registrarse(nombre: string, correo: string) {
  SESION.set({ nombre: nombre.trim(), correo: correo.trim().toLowerCase(), rol: 'USUARIO' });
}

// ¿Puede entrar en la zona del chef?
export function esGestor(): boolean {
  const rol = SESION().rol;
  return rol === 'CHEF' || rol === 'ADMIN';
}

export const TEXTOS_ROL = { USUARIO: 'Usuario', CHEF: 'Chef', ADMIN: 'Administrador' };
