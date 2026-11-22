export interface IngredienteCasa {
  id: number;
  nombre: string;
  cantidad: number;   // 500, 2, 1…
  unidad: string;     // "g", "ud", "paquete"…
  caduca?: string;    // fecha "AAAA-MM-DD" (opcional: el aceite o la sal no caducan pronto)
}

// Un ingrediente del catálogo general (para sugerir mientras se escribe)
export interface IngredienteCatalogo {
  nombre: string;
  categoria: 'VERDULERIA' | 'DESPENSA' | 'CARNICERIA' | 'PESCADERIA' | 'LACTEOS';
  unidad: string;
}
