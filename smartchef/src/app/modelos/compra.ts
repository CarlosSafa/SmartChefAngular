import { Categoria } from './receta';


export interface ItemCompra {
  nombre: string;
  cantidad: string;
  categoria: Categoria;
  comprado: boolean;
}
