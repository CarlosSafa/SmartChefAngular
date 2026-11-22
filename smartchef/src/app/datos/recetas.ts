import { signal } from '@angular/core';
import { EstadoReceta, Receta } from '../modelos/receta';

// Textos bonitos a partir de los valores técnicos (como textosAgua en AquaPedia)
export const TEXTOS_DIFICULTAD = { FACIL: 'Fácil', MEDIA: 'Media', DIFICIL: 'Difícil' };

export const TEXTOS_ESTADO = { PUBLICADA: 'Publicada', BORRADOR: 'Borrador', RETIRADA: 'Retirada' };

export const TEXTOS_ETIQUETA = {
  VEGETARIANO: 'Vegetariano',
  SIN_GLUTEN: 'Sin gluten',
  RAPIDO: 'Rápido (<20 min)',
  ECONOMICO: 'Económico',
};

export const TEXTOS_CATEGORIA = {
  VERDULERIA: 'Verdulería',
  DESPENSA: 'Despensa y básicos',
  CARNICERIA: 'Carnicería',
  PESCADERIA: 'Pescadería',
  LACTEOS: 'Lácteos y huevos',
};

// ¿Por qué signal()?
// Nuestro proyecto de Angular no usa zone.js, así que Angular solo vuelve a pintar una pantalla
// cuando cambia un signal (o cuando tocas algo en esa misma pantalla). Si una página cambia
// estos datos y otra los está mostrando, con una lista normal la segunda no se enteraría.
// Se lee igual que un input(): RECETAS() ; y se cambia con .set(...) o .update(...).

// Las carpetas en las que se organizan las favoritas
export const COLECCIONES = signal<string[]>(['Llenas de hidratos', 'Comidas que te llenan', 'Cenas ligeras']);

const DATOS_RECETAS: Receta[] = [
  {
    id: 1, nombre: 'Bowl de Pollo, Palta y Arroz Integral', subtitulo: 'Cena ligera y rápida',
    enfoque: 'Proteína + verduras', foto: 'assets/fotos/bowl-pollo.jpg',
    tiempoMin: 20, dificultad: 'FACIL', calorias: 340, proteinaG: 32, raciones: 1, costeRacion: 3.20,
    etiquetas: ['SIN_GLUTEN'],
    grupos: ['Carne', 'Cereales', 'Verduras', 'Grasas saludables'],
    ingredientes: [
      { nombre: 'Pechuga de pollo', cantidad: '200 g', categoria: 'CARNICERIA' },
      { nombre: 'Tomates cherry', cantidad: '150 g', categoria: 'VERDULERIA' },
      { nombre: 'Aceite de oliva', cantidad: '1 cda', categoria: 'DESPENSA' },
      { nombre: 'Arroz integral', cantidad: '200 g', categoria: 'DESPENSA' },
      { nombre: 'Palta', cantidad: '50 g', categoria: 'VERDULERIA' },
    ],
    pasos: [
      'Cocina el arroz integral y asa una pechuga de pollo a la plancha con tus especias favoritas hasta que esté dorada.',
      'Corta el pollo en tiras, rebana la palta y parte los tomates cherry por la mitad.',
      'Monta el bowl: arroz en la base, el pollo encima y la palta y los tomates alrededor.',
      'Aliña con un chorrito de aceite de oliva y una pizca de sal.',
    ],
    favorita: true, coleccion: 'Comidas que te llenan',
    autor: 'Lucía', estado: 'PUBLICADA', vistas: 1248, guardados: 312,
  },
  {
    id: 2, nombre: 'Shakshuka Express con Huevos y Tomate', subtitulo: 'Desayuno o cena en una sartén',
    enfoque: 'Proteína', foto: 'assets/fotos/shakshuka.jpg',
    tiempoMin: 15, dificultad: 'FACIL', calorias: 290, proteinaG: 18, raciones: 2, costeRacion: 1.60,
    etiquetas: ['VEGETARIANO', 'SIN_GLUTEN', 'RAPIDO', 'ECONOMICO'],
    grupos: ['Huevos', 'Verduras', 'Hierbas y especias'],
    ingredientes: [
      { nombre: 'Huevos', cantidad: '3 ud', categoria: 'LACTEOS' },
      { nombre: 'Tomate frito', cantidad: '200 g', categoria: 'DESPENSA' },
      { nombre: 'Cebolla', cantidad: '½ ud', categoria: 'VERDULERIA' },
      { nombre: 'Aceite de oliva', cantidad: '1 cda', categoria: 'DESPENSA' },
    ],
    pasos: [
      'Pocha la cebolla picada en una sartén amplia con el aceite durante 5 minutos.',
      'Añade el tomate frito y deja que se caliente hasta que burbujee.',
      'Haz pequeños huecos en la salsa y casca un huevo en cada uno.',
      'Tapa la sartén y cocina 5–6 minutos, hasta que la clara cuaje y la yema siga jugosa.',
    ],
    favorita: true, coleccion: 'Comidas que te llenan',
    autor: 'Lucía', estado: 'PUBLICADA', vistas: 982, guardados: 280,
  },
  {
    id: 3, nombre: 'Pasta fría con Pollo Desmenuzado y Cherry', subtitulo: 'Perfecta para llevar al trabajo',
    enfoque: 'Carbohidratos', foto: 'assets/fotos/pasta-fria.jpg',
    tiempoMin: 25, dificultad: 'FACIL', calorias: 450, proteinaG: 30, raciones: 2, costeRacion: 2.40,
    etiquetas: ['ECONOMICO'],
    grupos: ['Cereales', 'Carne', 'Verduras', 'Hierbas y especias'],
    ingredientes: [
      { nombre: 'Pasta integral', cantidad: '150 g', categoria: 'DESPENSA' },
      { nombre: 'Pechuga de pollo', cantidad: '150 g', categoria: 'CARNICERIA' },
      { nombre: 'Tomates cherry', cantidad: '150 g', categoria: 'VERDULERIA' },
      { nombre: 'Aceite de oliva', cantidad: '1 cda', categoria: 'DESPENSA' },
      { nombre: 'Albahaca fresca', cantidad: 'Para decorar', categoria: 'VERDULERIA' },
    ],
    pasos: [
      'Hierve la pasta, escúrrela y pásala bajo agua fría para cortar la cocción.',
      'Cuece la pechuga en agua con sal 12 minutos y desmenúzala con dos tenedores.',
      'Mezcla la pasta, el pollo y los tomates cherry partidos por la mitad.',
      'Aliña con aceite de oliva y decora con hojas de albahaca fresca.',
    ],
    favorita: true, coleccion: 'Llenas de hidratos',
    autor: 'Lucía', estado: 'PUBLICADA', vistas: 756, guardados: 198,
  },
  {
    id: 4, nombre: 'Brochetas Rápidas de Pollo y Vegetales', subtitulo: 'Cena proteica y ligera',
    enfoque: 'Proteína + verduras', foto: 'assets/fotos/brochetas.jpg',
    tiempoMin: 15, dificultad: 'FACIL', calorias: 440, proteinaG: 38, raciones: 2, costeRacion: 3.50,
    etiquetas: ['SIN_GLUTEN', 'RAPIDO'],
    grupos: ['Carne', 'Verduras'],
    ingredientes: [
      { nombre: 'Pechuga de pollo', cantidad: '200 g', categoria: 'CARNICERIA' },
      { nombre: 'Pimiento rojo', cantidad: '50 g', categoria: 'VERDULERIA' },
      { nombre: 'Cebolla', cantidad: '50 g', categoria: 'VERDULERIA' },
      { nombre: 'Calabacín', cantidad: '½ ud', categoria: 'VERDULERIA' },
      { nombre: 'Aceite de oliva', cantidad: '1 cda', categoria: 'DESPENSA' },
    ],
    pasos: [
      'Corta el pollo, el pimiento, la cebolla y el calabacín en dados de tamaño parecido.',
      'Ensarta los ingredientes en los palillos, alternando pollo y verdura.',
      'Pinta las brochetas con aceite y cocínalas a la plancha 4 minutos por cada lado.',
    ],
    favorita: false,
    autor: 'Lucía', estado: 'PUBLICADA', vistas: 640, guardados: 151,
  },
  {
    id: 5, nombre: 'Macarrones Express con Atún y Tomate', subtitulo: 'El clásico que nunca falla',
    enfoque: 'Carbohidratos', foto: 'assets/fotos/macarrones-atun.jpg',
    tiempoMin: 15, dificultad: 'FACIL', calorias: 480, proteinaG: 28, raciones: 2, costeRacion: 1.70,
    etiquetas: ['RAPIDO', 'ECONOMICO'],
    grupos: ['Cereales', 'Pescado', 'Verduras'],
    ingredientes: [
      { nombre: 'Pasta integral', cantidad: '150 g', categoria: 'DESPENSA' },
      { nombre: 'Atún en lata', cantidad: '2 latas', categoria: 'DESPENSA' },
      { nombre: 'Tomate frito', cantidad: '150 g', categoria: 'DESPENSA' },
      { nombre: 'Ajo', cantidad: '1 diente', categoria: 'VERDULERIA' },
      { nombre: 'Albahaca fresca', cantidad: 'Para decorar', categoria: 'VERDULERIA' },
    ],
    pasos: [
      'Hierve la pasta en agua con sal el tiempo que indique el paquete.',
      'Mientras, dora el ajo picado en una sartén y añade el tomate frito.',
      'Incorpora el atún escurrido y deja que se caliente 2 minutos.',
      'Mezcla la salsa con la pasta escurrida y sirve con albahaca.',
    ],
    favorita: true, coleccion: 'Llenas de hidratos',
    autor: 'Equipo SmartChef', estado: 'PUBLICADA', vistas: 1530, guardados: 420,
  },
  {
    id: 6, nombre: 'Arroz Salteado con Verduras', subtitulo: 'Aprovecha lo que queda en la nevera',
    enfoque: 'Variado', foto: 'assets/fotos/arroz-salteado.jpg',
    tiempoMin: 20, dificultad: 'FACIL', calorias: 380, proteinaG: 9, raciones: 2, costeRacion: 1.40,
    etiquetas: ['VEGETARIANO', 'ECONOMICO'],
    grupos: ['Cereales', 'Verduras', 'Huevos'],
    ingredientes: [
      { nombre: 'Arroz integral', cantidad: '200 g', categoria: 'DESPENSA' },
      { nombre: 'Zanahoria', cantidad: '1 ud', categoria: 'VERDULERIA' },
      { nombre: 'Calabacín', cantidad: '½ ud', categoria: 'VERDULERIA' },
      { nombre: 'Huevos', cantidad: '1 ud', categoria: 'LACTEOS' },
      { nombre: 'Salsa de soja', cantidad: '2 cdas', categoria: 'DESPENSA' },
    ],
    pasos: [
      'Cuece el arroz y déjalo enfriar (si es del día anterior, mejor).',
      'Saltea la zanahoria y el calabacín en tiras a fuego fuerte.',
      'Aparta las verduras, cuaja el huevo revuelto en el hueco y mézclalo todo.',
      'Añade el arroz y la salsa de soja y saltea 3 minutos más.',
    ],
    favorita: false,
    autor: 'Equipo SmartChef', estado: 'PUBLICADA', vistas: 410, guardados: 96,
  },
  {
    id: 7, nombre: 'Ensalada de Palta y Atún', subtitulo: 'Fresca y lista en 10 minutos',
    enfoque: 'Proteína + verduras', foto: 'assets/fotos/ensalada-palta.jpg',
    tiempoMin: 10, dificultad: 'FACIL', calorias: 350, proteinaG: 25, raciones: 1, costeRacion: 3.10,
    etiquetas: ['SIN_GLUTEN', 'RAPIDO'],
    grupos: ['Pescado', 'Verduras', 'Grasas saludables', 'Frutas'],
    ingredientes: [
      { nombre: 'Palta', cantidad: '1 ud', categoria: 'VERDULERIA' },
      { nombre: 'Atún en lata', cantidad: '1 lata', categoria: 'DESPENSA' },
      { nombre: 'Tomates cherry', cantidad: '100 g', categoria: 'VERDULERIA' },
      { nombre: 'Limón', cantidad: '½ ud', categoria: 'VERDULERIA' },
    ],
    pasos: [
      'Corta la palta en dados y riégala con el zumo de limón para que no se oscurezca.',
      'Añade los tomates cherry partidos y el atún escurrido.',
      'Mezcla con cuidado, sala al gusto y sirve en el momento.',
    ],
    favorita: false,
    autor: 'Equipo SmartChef', estado: 'PUBLICADA', vistas: 520, guardados: 133,
  },
  {
    id: 8, nombre: 'Lentejas Estofadas con Verduras', subtitulo: 'Cuchara para toda la semana',
    enfoque: 'Legumbres', foto: 'assets/fotos/lentejas.jpg',
    tiempoMin: 40, dificultad: 'MEDIA', calorias: 420, proteinaG: 22, raciones: 4, costeRacion: 1.10,
    etiquetas: ['VEGETARIANO', 'SIN_GLUTEN', 'ECONOMICO'],
    grupos: ['Legumbres', 'Verduras', 'Tubérculos', 'Hierbas y especias'],
    ingredientes: [
      { nombre: 'Lentejas', cantidad: '300 g', categoria: 'DESPENSA' },
      { nombre: 'Zanahoria', cantidad: '2 ud', categoria: 'VERDULERIA' },
      { nombre: 'Cebolla', cantidad: '1 ud', categoria: 'VERDULERIA' },
      { nombre: 'Patata', cantidad: '1 ud', categoria: 'VERDULERIA' },
      { nombre: 'Pimentón', cantidad: '1 cdta', categoria: 'DESPENSA' },
    ],
    pasos: [
      'Sofríe la cebolla y la zanahoria picadas en una olla con un poco de aceite.',
      'Añade el pimentón, remueve 10 segundos y agrega las lentejas lavadas.',
      'Cubre con agua, añade la patata en trozos y cocina 30 minutos a fuego medio.',
      'Rectifica de sal y guarda en táperes: aguantan 4 días en la nevera.',
    ],
    favorita: false,
    autor: 'Equipo SmartChef', estado: 'PUBLICADA', vistas: 870, guardados: 265,
  },
  {
    id: 9, nombre: 'Salmón al Horno con Patatas', subtitulo: 'Para un día especial sin complicarse',
    enfoque: 'Proteína', foto: 'assets/fotos/salmon.jpg',
    tiempoMin: 35, dificultad: 'MEDIA', calorias: 520, proteinaG: 34, raciones: 2, costeRacion: 5.20,
    etiquetas: ['SIN_GLUTEN'],
    grupos: ['Pescado', 'Tubérculos', 'Frutas', 'Grasas saludables'],
    ingredientes: [
      { nombre: 'Salmón', cantidad: '2 lomos', categoria: 'PESCADERIA' },
      { nombre: 'Patata', cantidad: '2 ud', categoria: 'VERDULERIA' },
      { nombre: 'Limón', cantidad: '1 ud', categoria: 'VERDULERIA' },
      { nombre: 'Aceite de oliva', cantidad: '2 cdas', categoria: 'DESPENSA' },
    ],
    pasos: [
      'Precalienta el horno a 200 °C y corta las patatas en rodajas finas.',
      'Hornea las patatas con aceite y sal durante 20 minutos.',
      'Coloca el salmón encima con rodajas de limón y hornea 12 minutos más.',
    ],
    favorita: false,
    autor: 'Equipo SmartChef', estado: 'PUBLICADA', vistas: 690, guardados: 174,
  },
  {
    id: 10, nombre: 'Yogur con Frutos Rojos y Nueces', subtitulo: 'Merienda sin encender el fuego',
    enfoque: 'Lácteos + fruta', foto: 'assets/fotos/yogur.jpg',
    tiempoMin: 5, dificultad: 'FACIL', calorias: 210, proteinaG: 12, raciones: 1, costeRacion: 1.90,
    etiquetas: ['VEGETARIANO', 'SIN_GLUTEN', 'RAPIDO'],
    grupos: ['Lácteos', 'Frutas', 'Frutos secos'],
    ingredientes: [
      { nombre: 'Yogur natural', cantidad: '1 ud', categoria: 'LACTEOS' },
      { nombre: 'Frutos rojos', cantidad: '80 g', categoria: 'VERDULERIA' },
      { nombre: 'Nueces', cantidad: '1 puñado', categoria: 'DESPENSA' },
    ],
    pasos: [
      'Pon el yogur en un cuenco.',
      'Añade los frutos rojos lavados y las nueces troceadas por encima.',
    ],
    favorita: false,
    autor: 'Equipo SmartChef', estado: 'PUBLICADA', vistas: 300, guardados: 88,
  },
  {
    id: 11, nombre: 'Tortilla de Calabacín al Horno', subtitulo: 'Sin darle la vuelta a nada',
    enfoque: 'Proteína + verduras', foto: 'assets/fotos/shakshuka.jpg',
    tiempoMin: 30, dificultad: 'FACIL', calorias: 260, proteinaG: 16, raciones: 2, costeRacion: 1.30,
    etiquetas: ['VEGETARIANO', 'SIN_GLUTEN', 'ECONOMICO'],
    grupos: ['Huevos', 'Verduras'],
    ingredientes: [
      { nombre: 'Huevos', cantidad: '4 ud', categoria: 'LACTEOS' },
      { nombre: 'Calabacín', cantidad: '1 ud', categoria: 'VERDULERIA' },
      { nombre: 'Cebolla', cantidad: '½ ud', categoria: 'VERDULERIA' },
    ],
    pasos: [
      'Ralla el calabacín y escúrrelo bien.',
      'Bate los huevos con el calabacín y la cebolla picada.',
      'Hornea en un molde a 180 °C durante 20 minutos.',
    ],
    favorita: false,
    autor: 'Lucía', estado: 'BORRADOR', vistas: 0, guardados: 0,
  },
];

export const RECETAS = signal<Receta[]>(DATOS_RECETAS);

// El catálogo público: solo las publicadas (los borradores y las retiradas no salen)
export function recetasPublicadas(): Receta[] {
  return RECETAS().filter(r => r.estado === 'PUBLICADA');
}

// ── Cambios en las recetas ────────────────────────────────────
// update() recibe la lista actual y devuelve la nueva. map() crea una lista nueva en la que
// cambiamos solo la receta que coincide; { ...r, favorita: … } copia la receta cambiando un campo.

export function alternarFavorita(id: number) {
  RECETAS.update(lista => lista.map(r =>
    r.id === id
      ? { ...r, favorita: !r.favorita, coleccion: r.favorita ? undefined : r.coleccion }
      : r
  ));
}

export function cambiarColeccion(id: number, coleccion: string) {
  RECETAS.update(lista => lista.map(r => r.id === id ? { ...r, coleccion } : r));
}

// Alta o modificación: si ya existe una receta con ese id la sustituye; si no, la añade
export function guardarReceta(receta: Receta) {
  const existe = RECETAS().some(r => r.id === receta.id);
  if (existe) {
    RECETAS.update(lista => lista.map(r => r.id === receta.id ? receta : r));
  } else {
    RECETAS.update(lista => [receta, ...lista]);
  }
}

export function siguienteIdReceta(): number {
  return Date.now(); // un número distinto cada milisegundo: nos vale como id
}

// Baja lógica: no se borra, cambia de estado (así no se pierde el historial de quien la cocinó)
export function cambiarEstadoReceta(id: number, estado: EstadoReceta) {
  RECETAS.update(lista => lista.map(r => r.id === id ? { ...r, estado } : r));
}

export function crearColeccion(nombre: string) {
  COLECCIONES.update(lista => [...lista, nombre]); // [...lista, x] = la lista de antes más x
}
