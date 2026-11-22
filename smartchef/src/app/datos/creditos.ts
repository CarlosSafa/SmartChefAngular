// Origen de las fotos (lo mismo que CREDITOS.md, para mostrarlo dentro de la app)
export interface Credito {
  foto: string;
  plato: string;
  autor: string;
  licencia: string;
}

export const CREDITOS: Credito[] = [
  { foto: 'assets/fotos/bowl-pollo.jpg', plato: 'Bowl de pollo y palta', autor: 'PizzaMan', licencia: 'CC BY-SA 4.0' },
  { foto: 'assets/fotos/shakshuka.jpg', plato: 'Shakshuka', autor: 'Calliopejen1', licencia: 'CC BY-SA 3.0' },
  { foto: 'assets/fotos/pasta-fria.jpg', plato: 'Pasta fría', autor: 'Brynn', licencia: 'CC BY-SA 3.0' },
  { foto: 'assets/fotos/brochetas.jpg', plato: 'Brochetas de pollo', autor: 'FitTasteTic', licencia: 'CC BY-SA 2.0' },
  { foto: 'assets/fotos/macarrones-atun.jpg', plato: 'Macarrones con atún', autor: 'Daderot', licencia: 'CC0' },
  { foto: 'assets/fotos/arroz-salteado.jpg', plato: 'Arroz salteado', autor: 'Gary Dee', licencia: 'CC BY-SA 4.0' },
  { foto: 'assets/fotos/ensalada-palta.jpg', plato: 'Ensalada de palta y atún', autor: 'Daderot', licencia: 'CC0' },
  { foto: 'assets/fotos/lentejas.jpg', plato: 'Lentejas estofadas', autor: 'Whoisjohngalt', licencia: 'CC BY-SA 4.0' },
  { foto: 'assets/fotos/salmon.jpg', plato: 'Salmón al horno', autor: 'Prayitno', licencia: 'CC BY 2.0' },
  { foto: 'assets/fotos/yogur.jpg', plato: 'Yogur con frutos rojos', autor: 'David Stewart', licencia: 'CC BY 2.0' },
  { foto: 'assets/fotos/login.jpg', plato: 'Portada (inicio de sesión)', autor: 'Ella Olsson', licencia: 'CC BY 2.0' },
];
