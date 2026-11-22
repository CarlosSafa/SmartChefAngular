import { IngredienteCatalogo } from '../modelos/despensa';

// Catálogo general de ingredientes (en la API será GET /api/v1/ingredientes?texto=)
export const CATALOGO_INGREDIENTES: IngredienteCatalogo[] = [
  { nombre: 'Aceite de oliva', categoria: 'DESPENSA', unidad: 'ml' },
  { nombre: 'Ajo', categoria: 'VERDULERIA', unidad: 'ud' },
  { nombre: 'Albahaca fresca', categoria: 'VERDULERIA', unidad: 'g' },
  { nombre: 'Arroz integral', categoria: 'DESPENSA', unidad: 'g' },
  { nombre: 'Atún en lata', categoria: 'DESPENSA', unidad: 'lata' },
  { nombre: 'Calabacín', categoria: 'VERDULERIA', unidad: 'ud' },
  { nombre: 'Cebolla', categoria: 'VERDULERIA', unidad: 'ud' },
  { nombre: 'Champiñones', categoria: 'VERDULERIA', unidad: 'g' },
  { nombre: 'Espinacas', categoria: 'VERDULERIA', unidad: 'g' },
  { nombre: 'Frutos rojos', categoria: 'VERDULERIA', unidad: 'g' },
  { nombre: 'Garbanzos', categoria: 'DESPENSA', unidad: 'g' },
  { nombre: 'Huevos', categoria: 'LACTEOS', unidad: 'ud' },
  { nombre: 'Leche', categoria: 'LACTEOS', unidad: 'l' },
  { nombre: 'Lentejas', categoria: 'DESPENSA', unidad: 'g' },
  { nombre: 'Limón', categoria: 'VERDULERIA', unidad: 'ud' },
  { nombre: 'Manzana', categoria: 'VERDULERIA', unidad: 'ud' },
  { nombre: 'Nueces', categoria: 'DESPENSA', unidad: 'g' },
  { nombre: 'Palta', categoria: 'VERDULERIA', unidad: 'ud' },
  { nombre: 'Pan integral', categoria: 'DESPENSA', unidad: 'ud' },
  { nombre: 'Pasta integral', categoria: 'DESPENSA', unidad: 'paquete' },
  { nombre: 'Patata', categoria: 'VERDULERIA', unidad: 'ud' },
  { nombre: 'Pechuga de pollo', categoria: 'CARNICERIA', unidad: 'g' },
  { nombre: 'Pimentón', categoria: 'DESPENSA', unidad: 'g' },
  { nombre: 'Pimiento rojo', categoria: 'VERDULERIA', unidad: 'ud' },
  { nombre: 'Plátano', categoria: 'VERDULERIA', unidad: 'ud' },
  { nombre: 'Queso fresco', categoria: 'LACTEOS', unidad: 'g' },
  { nombre: 'Salmón', categoria: 'PESCADERIA', unidad: 'g' },
  { nombre: 'Salsa de soja', categoria: 'DESPENSA', unidad: 'ml' },
  { nombre: 'Tomate frito', categoria: 'DESPENSA', unidad: 'bote' },
  { nombre: 'Tomates cherry', categoria: 'VERDULERIA', unidad: 'g' },
  { nombre: 'Yogur natural', categoria: 'LACTEOS', unidad: 'ud' },
  { nombre: 'Zanahoria', categoria: 'VERDULERIA', unidad: 'ud' },
];

// Hasta 5 ingredientes del catálogo que contienen lo escrito ("tom" → Tomate frito, Tomates cherry)
export function buscarEnCatalogo(texto: string): IngredienteCatalogo[] {
  const buscado = texto.trim().toLowerCase();
  if (buscado.length < 2) {
    return []; // con una sola letra saldría medio catálogo
  }
  return CATALOGO_INGREDIENTES
    .filter(i => i.nombre.toLowerCase().includes(buscado))
    .slice(0, 5); // slice: solo los 5 primeros
}

export const UNIDADES: string[] = ['g', 'kg', 'ml', 'l', 'ud', 'paquete', 'bote', 'lata'];
