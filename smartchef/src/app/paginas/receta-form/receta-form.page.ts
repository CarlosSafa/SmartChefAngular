import { Component, OnInit, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonButton, IonContent, IonList, IonItem,
  IonInput, IonTextarea, IonSelect, IonSelectOption, IonSegment, IonSegmentButton, IonLabel, IonToggle,
  IonChip, IonIcon, IonRouterLink } from '@ionic/angular';
import { RECETAS, TEXTOS_CATEGORIA, TEXTOS_ETIQUETA, guardarReceta, siguienteIdReceta } from '../../datos/recetas';
import { GRUPOS_ALIMENTOS } from '../../datos/historial';
import { SESION, esGestor } from '../../datos/sesion';
import { Categoria, Etiqueta, Receta } from '../../modelos/receta';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

// Las fotos que se pueden elegir (las de src/assets/fotos)
const FOTOS = [
  { ruta: 'assets/fotos/bowl-pollo.jpg', nombre: 'Bowl' },
  { ruta: 'assets/fotos/shakshuka.jpg', nombre: 'Sartén con huevos' },
  { ruta: 'assets/fotos/pasta-fria.jpg', nombre: 'Ensalada de pasta' },
  { ruta: 'assets/fotos/brochetas.jpg', nombre: 'Brochetas' },
  { ruta: 'assets/fotos/macarrones-atun.jpg', nombre: 'Pasta con tomate' },
  { ruta: 'assets/fotos/arroz-salteado.jpg', nombre: 'Arroz' },
  { ruta: 'assets/fotos/ensalada-palta.jpg', nombre: 'Ensalada' },
  { ruta: 'assets/fotos/lentejas.jpg', nombre: 'Guiso' },
  { ruta: 'assets/fotos/salmon.jpg', nombre: 'Pescado' },
  { ruta: 'assets/fotos/yogur.jpg', nombre: 'Postre' },
];

// Crear (/app/perfil/recetas/nueva) o editar (/app/perfil/recetas/3/editar) una receta
@Component({
  selector: 'app-receta-form',
  templateUrl: './receta-form.page.html',
  styleUrls: ['./receta-form.page.scss'],
  imports: [FormsModule, RouterLink, IonRouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle,
    IonButton, IonContent, IonList, IonItem, IonInput, IonTextarea, IonSelect, IonSelectOption, IonSegment,
    IonSegmentButton, IonLabel, IonToggle, IonChip, IonIcon, EstadoVacioComponent],
})
export class RecetaFormPage implements OnInit {
  id = input<string>(); // si llega, estamos editando; si no, es una receta nueva

  esGestor = esGestor;
  fotos = FOTOS;
  grupos = GRUPOS_ALIMENTOS;
  textosCategoria = TEXTOS_CATEGORIA;
  categorias: Categoria[] = ['VERDULERIA', 'DESPENSA', 'LACTEOS', 'CARNICERIA', 'PESCADERIA'];
  etiquetas: { valor: Etiqueta; texto: string }[] = [
    { valor: 'VEGETARIANO', texto: TEXTOS_ETIQUETA.VEGETARIANO },
    { valor: 'SIN_GLUTEN', texto: TEXTOS_ETIQUETA.SIN_GLUTEN },
    { valor: 'RAPIDO', texto: TEXTOS_ETIQUETA.RAPIDO },
    { valor: 'ECONOMICO', texto: TEXTOS_ETIQUETA.ECONOMICO },
  ];

  // El formulario trabaja sobre una COPIA de la receta: si cancela, no se cambia nada
  form!: Receta; // la ! le dice a TypeScript que se rellena en ngOnInit
  publicar = true;
  noEncontrada = false;

  get editando(): boolean {
    return this.id() !== undefined;
  }

  ngOnInit() {
    if (this.editando) {
      const original = RECETAS().find(r => r.id === Number(this.id()));
      if (!original) {
        this.noEncontrada = true;
        return;
      }
      // Copiamos también las listas de dentro, para no tocar la original mientras escribe
      this.form = {
        ...original,
        etiquetas: [...original.etiquetas],
        grupos: [...original.grupos],
        ingredientes: original.ingredientes.map(i => ({ ...i })),
        pasos: [...original.pasos],
      };
      this.publicar = original.estado === 'PUBLICADA';
    } else {
      this.form = {
        id: siguienteIdReceta(), nombre: '', subtitulo: '', enfoque: 'Variado', foto: FOTOS[0].ruta,
        tiempoMin: 20, dificultad: 'FACIL', calorias: 400, proteinaG: 20, raciones: 2, costeRacion: 2,
        etiquetas: [], grupos: [], ingredientes: [{ nombre: '', cantidad: '', categoria: 'VERDULERIA' }],
        pasos: [''], favorita: false, autor: SESION().nombre, estado: 'BORRADOR', vistas: 0, guardados: 0,
      };
      this.publicar = false;
    }
  }

  // ── Listas que crecen: ingredientes y pasos ──
  anadirIngrediente() {
    this.form.ingredientes.push({ nombre: '', cantidad: '', categoria: 'VERDULERIA' });
  }

  quitarIngrediente(posicion: number) {
    this.form.ingredientes.splice(posicion, 1);
  }

  anadirPaso() {
    this.form.pasos.push('');
  }

  quitarPaso(posicion: number) {
    this.form.pasos.splice(posicion, 1);
  }

  alternarEtiqueta(etiqueta: Etiqueta) {
    const lista = this.form.etiquetas;
    this.form.etiquetas = lista.includes(etiqueta) ? lista.filter(e => e !== etiqueta) : [...lista, etiqueta];
  }

  alternarGrupo(grupo: string) {
    const lista = this.form.grupos;
    this.form.grupos = lista.includes(grupo) ? lista.filter(g => g !== grupo) : [...lista, grupo];
  }

  // ── Validación: lo que falta para poder guardar ──
  get errores(): string[] {
    const errores: string[] = [];
    if (this.form.nombre.trim().length < 3) errores.push('Ponle un nombre (mínimo 3 letras).');
    if (Number(this.form.tiempoMin) <= 0) errores.push('El tiempo tiene que ser mayor que 0.');
    if (Number(this.form.raciones) <= 0) errores.push('Tiene que ser para 1 persona o más.');
    if (!this.form.ingredientes.some(i => i.nombre.trim() !== '')) errores.push('Añade al menos un ingrediente.');
    if (!this.form.pasos.some(p => p.trim() !== '')) errores.push('Añade al menos un paso.');
    return errores;
  }

  guardar() {
    if (this.errores.length > 0) {
      return;
    }
    guardarReceta({
      ...this.form,
      nombre: this.form.nombre.trim(),
      // los campos numéricos pueden llegar como texto desde el input: los pasamos a número
      tiempoMin: Number(this.form.tiempoMin),
      raciones: Number(this.form.raciones),
      calorias: Number(this.form.calorias),
      proteinaG: Number(this.form.proteinaG),
      costeRacion: Number(this.form.costeRacion),
      // quitamos las filas que se quedaron vacías
      ingredientes: this.form.ingredientes.filter(i => i.nombre.trim() !== ''),
      pasos: this.form.pasos.filter(p => p.trim() !== ''),
      estado: this.publicar ? 'PUBLICADA' : (this.form.estado === 'RETIRADA' ? 'RETIRADA' : 'BORRADOR'),
    });
  }
}
