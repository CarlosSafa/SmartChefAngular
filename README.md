# SmartChef 🍳

App móvil de recetas y alimentación saludable hecha con **Angular + Ionic** (2º DAM).

> Julián vive solo y quiere comer mejor: SmartChef le propone recetas con lo que tiene en casa,
> le prepara la lista de la compra, le avisa de lo que va a caducar y le ayuda a llevar un
> registro semanal de lo que cocina.

El proyecto está en la carpeta **`smartchef/`**.

## Cómo arrancarlo

Necesitas **Node.js** (versión LTS).

```bash
cd smartchef
npm install
npm start          # equivale a ng serve
```

Se abre en **http://localhost:4200**. También funciona `ionic serve` si tienes instalado `@ionic/cli`.

El fichero `smartchef/proxy.conf.json` redirige las peticiones `/api/...` a `http://localhost:8080`
(el backend de Spring Boot de la entrega 2). Ya está configurado en `angular.json`.

## Usuarios de prueba

En el login sirve cualquier contraseña. El rol se decide por el correo:

| Correo | Rol | Qué puede hacer |
|---|---|---|
| cualquier correo (p. ej. `carlos@smartchef.es`) | Usuario | Despensa, búsquedas, lista de la compra, favoritos e historial |
| `chef@smartchef.es` | Chef (Lucía) | Además: crear, editar, publicar y retirar **sus** recetas, ver el informe de populares |
| `admin@smartchef.es` | Administrador | Gestionar **todas** las recetas y ver el informe |

## Funcionalidades

- **Buscar recetas** por nombre y según los ingredientes de la despensa (primero las que necesitan menos cosas).
- **Filtros**: vegetariano, sin gluten, rápido y económico.
- **Despensa** con cantidad, unidad y fecha de caducidad (ordenada por lo que caduca antes) y aviso «Úsalo pronto».
- **Lista de la compra** generada desde una receta con lo que falta, o a mano; lo comprado pasa a la despensa.
- **Favoritos** organizados en colecciones.
- **Historial semanal**: lo cocinado cada día con sus calorías, y variedad de grupos de alimentos.
- **Modo cocina**: los pasos de una receta uno a uno, a pantalla completa.
- **Zona del chef**: alta, edición, publicación y retirada (baja lógica) de recetas, e informe de recetas populares.
- **Modo oscuro**, fotos de los platos y créditos.

## Diseño

| | |
|---|---|
| Verde principal | `#2f6b4a` |
| Fondo crema | `#f7f5f0` |
| Coral (lista de la compra) | `#e2725b` |
| Títulos | Playfair Display |
| Textos | Lato |

Los colores y fuentes están en `src/theme/variables.scss` y los estilos generales en `src/global.scss`.

## Estructura

```
smartchef/src/app
├── app.routes.ts        rutas de la app
├── modelos/             interfaces: Receta, IngredienteCasa, ItemCompra, RegistroComida, Usuario
├── datos/               datos de maqueta y funciones que los cambian (signals)
├── componentes/         piezas reutilizables
└── paginas/             una carpeta por pantalla
```

### Rutas

```
/bienvenida  /login  /registro          (fuera del menú)
/cocinar/:id                            (pantalla completa, sin menú)
/app                                    (menú inferior con 5 pestañas)
 ├── inicio  ·  inicio/despensa  ·  inicio/preferencias  ·  inicio/receta/:id
 ├── favoritos
 ├── compra
 ├── historial  ·  historial/nuevo
 └── perfil  ·  perfil/recetas  ·  perfil/recetas/nueva  ·  perfil/recetas/:id/editar  ·  perfil/informes
/**                                     (página 404)
```

### Componentes propios

| Componente | Para qué |
|---|---|
| `tarjeta-receta` | Tarjeta con foto, datos y corazón de favorita |
| `chip-ingredientes` | «¡Tienes todo!» / «Te falta 1 ingrediente» (`@switch`) |
| `estado-vacio` | Mensaje cuando una lista está vacía, con hueco para un botón (`ng-content`) |
| `tarjeta-variedad` | Grupos de alimentos comidos esta semana |
| `cabecera-pagina` | Título, subtítulo y avatar |
| `tarjeta-ventaja` | Tarjetas de la pantalla de bienvenida |

## Notas técnicas

- Los datos compartidos entre pantallas (`datos/`) usan **`signal()`**: el proyecto no usa `zone.js`,
  y así una pantalla se repinta cuando otra cambia los datos (por ejemplo, marcar una favorita).
- Los datos de ejemplo calculan sus fechas desde el día de hoy, para que la demo funcione cualquier día.
- Los permisos por rol se comprueban dentro de cada pantalla; los *guards* llegarán con la API.

## Créditos

Las fotos son de Wikimedia Commons; autores y licencias en [`smartchef/CREDITOS.md`](smartchef/CREDITOS.md)
y dentro de la app (Perfil → Acerca de y créditos).
