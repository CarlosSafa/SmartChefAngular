// Funciones pequeñas para trabajar con fechas "AAAA-MM-DD" (el formato que usará la API)

// "2026-11-22" → objeto Date (a las 00:00 de ese día, en la hora de España)
export function aFecha(iso: string): Date {
  const [anio, mes, dia] = iso.slice(0, 10).split('-').map(Number);
  return new Date(anio, mes - 1, dia); // en JavaScript los meses empiezan en 0
}

// Date → "2026-11-22"
export function aISO(fecha: Date): string {
  const mes = String(fecha.getMonth() + 1).padStart(2, '0'); // padStart: "5" → "05"
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `${fecha.getFullYear()}-${mes}-${dia}`;
}

export function hoyISO(): string {
  return aISO(new Date());
}

// sumarDias("2026-11-22", 3) → "2026-11-25" (con números negativos, resta)
export function sumarDias(iso: string, dias: number): string {
  const fecha = aFecha(iso);
  fecha.setDate(fecha.getDate() + dias);
  return aISO(fecha);
}

// Días que faltan desde hoy hasta esa fecha (0 = hoy, 1 = mañana, -2 = hace dos días)
export function diasHasta(iso: string): number {
  const unDia = 24 * 60 * 60 * 1000;
  return Math.round((aFecha(iso).getTime() - aFecha(hoyISO()).getTime()) / unDia);
}

// El lunes de la semana de esa fecha
export function lunesDe(iso: string): string {
  const diaSemana = aFecha(iso).getDay(); // 0 = domingo, 1 = lunes…
  const atras = diaSemana === 0 ? 6 : diaSemana - 1;
  return sumarDias(iso, -atras);
}

// "2026-11-16" → "Lun"
export function textoDia(iso: string): string {
  const texto = aFecha(iso).toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', '');
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// "2026-11-16" → "16 nov"
export function textoFecha(iso: string): string {
  return aFecha(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }).replace('.', '');
}

// 3.2 → "3,20 €"
export function euros(cantidad: number): string {
  return cantidad.toFixed(2).replace('.', ',') + ' €';
}
