import { signal } from '@angular/core';
import { IngredienteCasa } from '../modelos/despensa';
import { IngredienteReceta, Receta } from '../modelos/receta';
import { diasHasta, hoyISO, sumarDias } from './fechas';

const HOY = hoyISO();

// Lo que Julián tiene ahora mismo en la cocina (un signal: ver la explicación en recetas.ts).
// Las caducidades se calculan desde hoy para que la demo funcione cualquier día.
export const DESPENSA = signal<IngredienteCasa[]>([
  { id: 1, nombre: 'Pechuga de pollo', cantidad: 500, unidad: 'g', caduca: sumarDias(HOY, 1) },
  { id: 2, nombre: 'Tomates cherry', cantidad: 200, unidad: 'g', caduca: sumarDias(HOY, 2) },
  { id: 3, nombre: 'Palta', cantidad: 2, unidad: 'ud', caduca: sumarDias(HOY, 4) },
  { id: 4, nombre: 'Pasta integral', cantidad: 1, unidad: 'paquete', caduca: sumarDias(HOY, 180) },
  { id: 5, nombre: 'Aceite de oliva', cantidad: 750, unidad: 'ml' },
  { id: 6, nombre: 'Arroz integral', cantidad: 1, unidad: 'kg', caduca: sumarDias(HOY, 240) },
  { id: 7, nombre: 'Huevos', cantidad: 6, unidad: 'ud', caduca: sumarDias(HOY, 12) },
  { id: 8, nombre: 'Tomate frito', cantidad: 1, unidad: 'bote', caduca: sumarDias(HOY, 90) },
]);

// Botones de "añadir rápido" en la pantalla de despensa
export const SUGERENCIAS_RAPIDAS: string[] = [
  'Cebolla', 'Atún en lata', 'Zanahoria', 'Calabacín', 'Limón', 'Ajo', 'Lentejas', 'Patata',
];

// ── Comparar nombres de ingredientes ──────────────────────────
// Dos nombres coinciden si uno contiene al otro, sin mirar mayúsculas:
// "pollo" ↔ "Pechuga de pollo" sí; "huevo" ↔ "Huevos" sí; "Tomate frito" ↔ "Tomates cherry" no
export function mismoIngrediente(a: string, b: string): boolean {
  const x = a.trim().toLowerCase();
  const y = b.trim().toLowerCase();
  if (x.length < 3 || y.length < 3) {
    return x === y; // con nombres muy cortos solo vale si son iguales ("c" no es "Cebolla")
  }
  return x.includes(y) || y.includes(x);
}

// El ingrediente de la despensa que coincide con ese nombre (o undefined si no lo tengo)
export function buscarEnDespensa(nombre: string): IngredienteCasa | undefined {
  return DESPENSA().find(i => mismoIngrediente(i.nombre, nombre));
}

// ¿Tengo este ingrediente en casa?
export function tengo(nombre: string): boolean {
  return buscarEnDespensa(nombre) !== undefined;
}

// Los ingredientes de una receta que NO tengo
export function faltan(receta: Receta): IngredienteReceta[] {
  return receta.ingredientes.filter(i => !tengo(i.nombre));
}

// "cebolla morada" → "Cebolla morada"
export function conMayuscula(texto: string): string {
  const limpio = texto.trim();
  return limpio.charAt(0).toUpperCase() + limpio.slice(1);
}

// ── Caducidad ─────────────────────────────────────────────────
// La despensa ordenada como la pide la API: primero lo que caduca antes; lo que no caduca, al final
export function despensaPorCaducidad(): IngredienteCasa[] {
  return [...DESPENSA()].sort((a, b) => {   // [...lista] = una copia, para no desordenar el signal
    if (!a.caduca) return 1;
    if (!b.caduca) return -1;
    return a.caduca < b.caduca ? -1 : 1;     // "2026-11-23" va antes que "2026-11-30"
  });
}

// Lo que caduca en 3 días o menos (o ya ha caducado)
export function caducanPronto(): IngredienteCasa[] {
  return despensaPorCaducidad().filter(i => i.caduca !== undefined && diasHasta(i.caduca) <= 3);
}

// "Caduca mañana", "Caducó hace 2 días"…
export function textoCaducidad(caduca: string): string {
  const dias = diasHasta(caduca);
  if (dias < 0) return dias === -1 ? 'Caducó ayer' : `Caducó hace ${-dias} días`;
  if (dias === 0) return 'Caduca hoy';
  if (dias === 1) return 'Caduca mañana';
  return `Caduca en ${dias} días`;
}

// ── Cambios en la despensa ────────────────────────────────────
// Si ya lo tengo, suma la cantidad (si la unidad es la misma); si no, lo añade el primero
export function anadirIngrediente(nombre: string, cantidad = 1, unidad = 'ud', caduca?: string) {
  if (nombre.trim() === '' || cantidad <= 0) {
    return;
  }
  const existente = buscarEnDespensa(nombre);
  if (existente) {
    if (existente.unidad === unidad) {
      actualizarIngrediente(existente.id, existente.cantidad + cantidad, unidad, caduca ?? existente.caduca);
    }
    return;
  }
  const nuevo: IngredienteCasa = { id: Date.now(), nombre: conMayuscula(nombre), cantidad, unidad, caduca };
  DESPENSA.update(lista => [nuevo, ...lista]);
}

// Cambiar cantidad y caducidad. Con cantidad 0 se elimina (como hará la API)
export function actualizarIngrediente(id: number, cantidad: number, unidad: string, caduca?: string) {
  if (cantidad <= 0) {
    quitarIngrediente(id);
    return;
  }
  DESPENSA.update(lista => lista.map(i => i.id === id ? { ...i, cantidad, unidad, caduca } : i));
}

export function quitarIngrediente(id: number) {
  DESPENSA.update(lista => lista.filter(i => i.id !== id)); // todos menos ese
}

export function vaciarDespensa() {
  DESPENSA.set([]);
}
