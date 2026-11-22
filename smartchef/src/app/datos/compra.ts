import { signal } from '@angular/core';
import { ItemCompra } from '../modelos/compra';
import { Categoria, Receta } from '../modelos/receta';
import { anadirIngrediente, conMayuscula, faltan, mismoIngrediente } from './despensa';

// La lista de la compra. Se rellena desde una receta con «Generar lista de la compra» o a mano.
export const LISTA_COMPRA = signal<ItemCompra[]>([
  { nombre: 'Albahaca fresca', cantidad: '200 g', categoria: 'VERDULERIA', comprado: false },
  { nombre: 'Ajo', cantidad: '1 ud', categoria: 'VERDULERIA', comprado: true },
  { nombre: 'Carne de cerdo picada', cantidad: '500 g', categoria: 'CARNICERIA', comprado: false },
  { nombre: 'Filete de atún', cantidad: '100 g', categoria: 'PESCADERIA', comprado: false },
]);

// ¿Ya está apuntado en la lista? (usa la misma comparación flexible que la despensa)
export function estaEnLaLista(nombre: string): boolean {
  return LISTA_COMPRA().some(item => mismoIngrediente(item.nombre, nombre));
}

// Añade a la lista lo que me falta para una receta (sin repetir lo que ya está apuntado).
// Devuelve cuántos ingredientes nuevos ha apuntado.
export function generarListaCompra(receta: Receta): number {
  const nuevos = faltan(receta)
    .filter(i => !estaEnLaLista(i.nombre))
    .map(i => ({ ...i, comprado: false })); // ...copia sus campos y añade "comprado"
  LISTA_COMPRA.update(lista => [...lista, ...nuevos]);
  return nuevos.length;
}

// Apuntar algo a mano desde la pantalla de la compra
export function anadirALaLista(nombre: string, cantidad: string, categoria: Categoria) {
  if (nombre.trim() === '' || estaEnLaLista(nombre)) {
    return;
  }
  const item: ItemCompra = { nombre: conMayuscula(nombre), cantidad: cantidad.trim(), categoria, comprado: false };
  LISTA_COMPRA.update(lista => [...lista, item]);
}

export function alternarComprado(nombre: string) {
  LISTA_COMPRA.update(lista => lista.map(i => i.nombre === nombre ? { ...i, comprado: !i.comprado } : i));
}

export function borrarDeLaLista(nombre: string) {
  LISTA_COMPRA.update(lista => lista.filter(i => i.nombre !== nombre));
}

// Cerrar la lista: lo comprado pasa a la despensa (sumando si ya había) y sale de la lista
export function guardarCompraEnDespensa() {
  for (const item of LISTA_COMPRA().filter(i => i.comprado)) {
    // "200 g" → número 200 y unidad "g" (si no hay número, 1 ud)
    const partes = item.cantidad.split(' ');
    const cantidad = parseFloat(partes[0]) || 1;
    const unidad = partes[1] ?? 'ud';
    anadirIngrediente(item.nombre, cantidad, unidad);
  }
  LISTA_COMPRA.update(lista => lista.filter(i => !i.comprado));
}
