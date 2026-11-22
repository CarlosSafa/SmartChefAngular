import { signal } from '@angular/core';
import { RegistroComida } from '../modelos/historial';
import { Receta } from '../modelos/receta';
import { RECETAS } from './recetas';
import { hoyISO, sumarDias } from './fechas';

// Los 12 grupos de alimentos que miramos para medir la variedad de la semana
export const GRUPOS_ALIMENTOS: string[] = [
  'Cereales', 'Legumbres', 'Verduras', 'Frutas', 'Carne', 'Pescado',
  'Huevos', 'Lácteos', 'Frutos secos', 'Grasas saludables', 'Tubérculos', 'Hierbas y especias',
];

const R = RECETAS(); // las recetas de partida, para montar los datos de ejemplo
const HOY = hoyISO();

// Lo que Julián ha cocinado (el más reciente, el primero). Fechas calculadas desde hoy.
export const HISTORIAL = signal<RegistroComida[]>([
  { id: 1, fecha: sumarDias(HOY, -1), momento: 'CENA', receta: R[6], repetiria: true },
  { id: 2, fecha: sumarDias(HOY, -2), momento: 'COMIDA', receta: R[5], repetiria: true },
  { id: 3, fecha: sumarDias(HOY, -3), momento: 'CENA', receta: R[1], repetiria: true,
    nota: 'Con un poco de comino queda mejor.' },
  { id: 4, fecha: sumarDias(HOY, -4), momento: 'COMIDA', receta: R[0], repetiria: true },
  { id: 5, fecha: sumarDias(HOY, -4), momento: 'CENA', receta: R[9], repetiria: true },
  { id: 6, fecha: sumarDias(HOY, -5), momento: 'COMIDA', receta: R[4], repetiria: false },
  { id: 7, fecha: sumarDias(HOY, -6), momento: 'CENA', receta: R[3], repetiria: true },
  { id: 8, fecha: sumarDias(HOY, -8), momento: 'COMIDA', receta: R[4], repetiria: true },
  { id: 9, fecha: sumarDias(HOY, -9), momento: 'CENA', receta: R[7], repetiria: true },
  { id: 10, fecha: sumarDias(HOY, -10), momento: 'COMIDA', receta: R[0], repetiria: true },
  { id: 11, fecha: sumarDias(HOY, -12), momento: 'CENA', receta: R[4], repetiria: true },
  { id: 12, fecha: sumarDias(HOY, -16), momento: 'COMIDA', receta: R[1], repetiria: true },
]);

// Apunta una comida en el historial (la pone la primera, porque es la más reciente)
export function registrarComida(receta: Receta, momento: 'COMIDA' | 'CENA', repetiria: boolean,
                                nota = '', fecha = hoyISO()) {
  const registro: RegistroComida = { id: Date.now(), fecha: fecha.slice(0, 10), momento, receta, repetiria, nota };
  HISTORIAL.update(lista => [registro, ...lista]); // el nuevo, delante de los demás
}

export function borrarRegistro(id: number) {
  HISTORIAL.update(lista => lista.filter(r => r.id !== id));
}

// Lo registrado en la semana que empieza ese lunes (como GET /registros/semana?fecha=)
export function registrosDeSemana(lunes: string): RegistroComida[] {
  const domingo = sumarDias(lunes, 6);
  return HISTORIAL().filter(r => r.fecha >= lunes && r.fecha <= domingo); // las fechas ISO se comparan como texto
}

export function caloriasDe(registros: RegistroComida[]): number {
  let total = 0;
  for (const r of registros) {
    total += r.receta.calorias;
  }
  return total;
}

// Los grupos distintos que ha comido en los últimos 7 días
export function gruposCubiertos(): string[] {
  const desde = sumarDias(hoyISO(), -6);
  const cubiertos: string[] = [];
  for (const registro of HISTORIAL().filter(r => r.fecha >= desde)) {
    for (const grupo of registro.receta.grupos) {
      if (!cubiertos.includes(grupo)) {
        cubiertos.push(grupo);
      }
    }
  }
  return cubiertos;
}

// Veces que se ha cocinado cada receta entre dos fechas (para el informe de populares)
export function vecesCocinada(recetaId: number, desde: string, hasta: string): number {
  return HISTORIAL().filter(r => r.receta.id === recetaId && r.fecha >= desde && r.fecha <= hasta).length;
}
