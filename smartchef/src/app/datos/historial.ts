import { signal } from '@angular/core';
import { RegistroComida } from '../modelos/historial';
import { Receta } from '../modelos/receta';
import { RECETAS } from './recetas';

// Los 12 grupos de alimentos que miramos para medir la variedad de la semana
export const GRUPOS_ALIMENTOS: string[] = [
  'Cereales', 'Legumbres', 'Verduras', 'Frutas', 'Carne', 'Pescado',
  'Huevos', 'Lácteos', 'Frutos secos', 'Grasas saludables', 'Tubérculos', 'Hierbas y especias',
];

const R = RECETAS(); // las recetas de partida, para montar los datos de ejemplo

// Lo que Julián ha cocinado esta semana (el más reciente, el primero)
export const HISTORIAL = signal<RegistroComida[]>([
  { id: 6, dia: 'Sáb', fecha: '21 nov', momento: 'CENA', receta: R[6], repetiria: true },
  { id: 5, dia: 'Vie', fecha: '20 nov', momento: 'COMIDA', receta: R[5], repetiria: true },
  { id: 4, dia: 'Jue', fecha: '19 nov', momento: 'CENA', receta: R[1], repetiria: true,
    nota: 'Con un poco de comino queda mejor.' },
  { id: 3, dia: 'Mié', fecha: '18 nov', momento: 'COMIDA', receta: R[0], repetiria: true },
  { id: 2, dia: 'Mar', fecha: '17 nov', momento: 'COMIDA', receta: R[4], repetiria: false },
  { id: 1, dia: 'Lun', fecha: '16 nov', momento: 'CENA', receta: R[3], repetiria: true },
]);

// Apunta una comida en el historial (la pone la primera, porque es la más reciente)
export function registrarComida(receta: Receta, momento: 'COMIDA' | 'CENA', repetiria: boolean,
                                nota = '', fecha = new Date()) {
  // toLocaleDateString con 'es-ES' da los nombres en español: "dom", "22 nov"…
  const dia = fecha.toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', '');
  const registro: RegistroComida = {
    id: Date.now(),
    dia: dia.charAt(0).toUpperCase() + dia.slice(1), // "dom" → "Dom"
    fecha: fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }).replace('.', ''),
    momento,
    receta,
    repetiria,
    nota,
  };
  HISTORIAL.update(lista => [registro, ...lista]); // el nuevo, delante de los demás
}

export function borrarRegistro(id: number) {
  HISTORIAL.update(lista => lista.filter(r => r.id !== id));
}

// Los grupos distintos que ha comido esta semana
export function gruposCubiertos(): string[] {
  const cubiertos: string[] = [];
  for (const registro of HISTORIAL()) {
    for (const grupo of registro.receta.grupos) {
      if (!cubiertos.includes(grupo)) {
        cubiertos.push(grupo);
      }
    }
  }
  return cubiertos;
}
