import { signal } from '@angular/core';
import { Etiqueta } from '../modelos/receta';

// Los filtros que elige Julián en "Seleccionar preferencias".
// Son signals: la pantalla de inicio se actualiza sola al volver.
export const FILTRO_INGREDIENTES = signal<string[]>([]); // "quiero usar hoy…"
export const FILTRO_ETIQUETAS = signal<Etiqueta[]>([]);  // vegetariano, sin gluten…

// Si estaba elegido lo quita, y si no, lo añade
export function alternarFiltroIngrediente(nombre: string) {
  FILTRO_INGREDIENTES.update(lista =>
    lista.includes(nombre) ? lista.filter(n => n !== nombre) : [...lista, nombre]);
}

export function alternarFiltroEtiqueta(etiqueta: Etiqueta) {
  FILTRO_ETIQUETAS.update(lista =>
    lista.includes(etiqueta) ? lista.filter(e => e !== etiqueta) : [...lista, etiqueta]);
}

export function quitarFiltros() {
  FILTRO_INGREDIENTES.set([]);
  FILTRO_ETIQUETAS.set([]);
}
