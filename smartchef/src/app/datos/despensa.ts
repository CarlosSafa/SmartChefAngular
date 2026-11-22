import { signal } from '@angular/core';
import { IngredienteCasa } from '../modelos/despensa';
import { IngredienteReceta, Receta } from '../modelos/receta';

// Lo que Julián tiene ahora mismo en la cocina (un signal: ver la explicación en recetas.ts)
export const DESPENSA = signal<IngredienteCasa[]>([
  { id: 1, nombre: 'Pechuga de pollo', cantidad: '500 g' },
  { id: 2, nombre: 'Tomates cherry', cantidad: '200 g' },
  { id: 3, nombre: 'Palta', cantidad: '2 ud' },
  { id: 4, nombre: 'Pasta integral', cantidad: '1 paquete' },
  { id: 5, nombre: 'Aceite de oliva', cantidad: 'Al gusto' },
  { id: 6, nombre: 'Arroz integral', cantidad: '1 kg' },
  { id: 7, nombre: 'Huevos', cantidad: '6 ud' },
  { id: 8, nombre: 'Tomate frito', cantidad: '1 bote' },
]);

// Botones de "añadir rápido" en la pantalla de despensa
export const SUGERENCIAS_RAPIDAS: string[] = [
  'Cebolla', 'Atún en lata', 'Zanahoria', 'Calabacín', 'Limón', 'Ajo', 'Lentejas', 'Patata',
];

// ── Comparar nombres de ingredientes ──────────────────────────
// La gente no escribe igual que las recetas: "pollo" en vez de "Pechuga de pollo",
// "atun" sin tilde, "huevo" en singular o "aguacate" en vez de "palta".

// Palabras distintas que significan lo mismo
const SINONIMOS: Record<string, string> = {
  aguacate: 'palta',
  papa: 'patata',
  jitomate: 'tomate',
};

// Palabras que no aportan nada al comparar
const PALABRAS_VACIAS = ['de', 'del', 'en', 'la', 'el', 'con', 'y'];

// "Atún en Lata" → ['atun', 'lata'] : minúsculas, sin tildes, en singular y sin palabras vacías
function palabras(nombre: string): string[] {
  return nombre
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '') // quita las tildes: "atún" → "atun"
    .split(' ')
    .filter(p => p !== '' && !PALABRAS_VACIAS.includes(p))
    .map(p => p.endsWith('s') && p.length > 3 ? p.slice(0, -1) : p) // "huevos" → "huevo"
    .map(p => SINONIMOS[p] ?? p);
}

// Dos nombres coinciden si todas las palabras del más corto están en el más largo:
// "pollo" ↔ "Pechuga de pollo" sí; "Tomate frito" ↔ "Tomates cherry" no
export function mismoIngrediente(a: string, b: string): boolean {
  const pa = palabras(a);
  const pb = palabras(b);
  if (pa.length === 0 || pb.length === 0) {
    return false;
  }
  const [corto, largo] = pa.length <= pb.length ? [pa, pb] : [pb, pa];
  return corto.every(p => largo.includes(p));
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

// ── Cambios en la despensa ────────────────────────────────────
export function anadirIngrediente(nombre: string, cantidad = '') {
  if (nombre.trim() === '' || tengo(nombre)) {
    return;
  }
  const nuevo = { id: Date.now(), nombre: conMayuscula(nombre), cantidad: cantidad.trim() };
  DESPENSA.update(lista => [nuevo, ...lista]); // el nuevo, el primero: así se ve nada más añadirlo
}

export function quitarIngrediente(id: number) {
  DESPENSA.update(lista => lista.filter(i => i.id !== id)); // todos menos ese
}

export function vaciarDespensa() {
  DESPENSA.set([]);
}
