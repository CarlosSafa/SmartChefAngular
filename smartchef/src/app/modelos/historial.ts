import { Receta } from './receta';

// Lo que Julián cocinó un día concreto
export interface RegistroComida {
  id: number;
  dia: string;        // "Lun", "Mar"…
  fecha: string;      // "16 nov"
  momento: 'COMIDA' | 'CENA';
  receta: Receta;     // la receta completa, como los habitantes de AquaPedia
  repetiria: boolean;
  nota?: string;
}
