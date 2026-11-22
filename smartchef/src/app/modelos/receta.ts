// Dónde se compra cada ingrediente (sirve para agrupar la lista de la compra)
export type Categoria = 'VERDULERIA' | 'DESPENSA' | 'CARNICERIA' | 'PESCADERIA' | 'LACTEOS';

// Las preferencias por las que se puede filtrar
export type Etiqueta = 'VEGETARIANO' | 'SIN_GLUTEN' | 'RAPIDO' | 'ECONOMICO';

export interface IngredienteReceta {
  nombre: string;     // tiene que coincidir con el nombre de la despensa para saber si lo tengo
  cantidad: string;   // "200 g", "1 cda"… (texto libre para la maqueta)
  categoria: Categoria;
}

export interface Receta {
  id: number;
  nombre: string;
  subtitulo: string;           // "Cena ligera y rápida"
  enfoque: string;             // "Proteína + verduras" (sale en el historial)
  foto: string;
  tiempoMin: number;
  dificultad: 'FACIL' | 'MEDIA' | 'DIFICIL';
  calorias: number;
  proteinaG: number;
  raciones: number;
  etiquetas: Etiqueta[];
  grupos: string[];            // grupos de alimentos que aporta (para la variedad semanal)
  ingredientes: IngredienteReceta[];
  pasos: string[];
  favorita: boolean;
  coleccion?: string;          // la ? indica que es opcional (solo las favoritas tienen colección)
}
