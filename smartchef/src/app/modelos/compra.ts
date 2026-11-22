import { Categoria } from './receta';

// Una línea de la lista de la compra
export interface ItemCompra {
  nombre: string;
  cantidad: string;
  categoria: Categoria;
  comprado: boolean;
}
