import { Receta } from './receta';

export interface RegistroComida {
  id: number;
  fecha: string;      // "AAAA-MM-DD": con la fecha de verdad podemos agrupar por semanas
  momento: 'COMIDA' | 'CENA';
  receta: Receta;
  repetiria: boolean;
  nota?: string;
}
