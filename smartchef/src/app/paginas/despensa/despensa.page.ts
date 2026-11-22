import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonInput, IonButton, IonIcon,
  IonChip, IonLabel, IonList, IonItem, IonSelect, IonSelectOption, IonModal, IonToggle } from '@ionic/angular';
import { SUGERENCIAS_RAPIDAS, actualizarIngrediente, anadirIngrediente, buscarEnDespensa, conMayuscula,
  despensaPorCaducidad, quitarIngrediente, tengo, textoCaducidad, vaciarDespensa } from '../../datos/despensa';
import { UNIDADES, buscarEnCatalogo } from '../../datos/ingredientes';
import { diasHasta, hoyISO, sumarDias } from '../../datos/fechas';
import { IngredienteCasa, IngredienteCatalogo } from '../../modelos/despensa';
import { CabeceraPaginaComponent } from '../../componentes/cabecera-pagina/cabecera-pagina.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-despensa',
  templateUrl: './despensa.page.html',
  styleUrls: ['./despensa.page.scss'],
  imports: [FormsModule, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonInput,
    IonButton, IonIcon, IonChip, IonLabel, IonList, IonItem, IonSelect, IonSelectOption,
    IonModal, IonToggle, CabeceraPaginaComponent, EstadoVacioComponent],
})
export class DespensaPage {
  unidades = UNIDADES;
  textoCaducidad = textoCaducidad;
  hoy = hoyISO();

  // ── Formulario de "Añadir" ──
  nuevo = '';           // nombre
  cantidad = 1;
  unidad = 'ud';
  conCaducidad = false; // ¿le ponemos fecha?
  caduca = sumarDias(hoyISO(), 7);
  ultimoAnadido = '';   // para el mensaje "Añadido: …"

  // ── Ventana de "Editar" ──
  editando: IngredienteCasa | undefined; // el ingrediente que se está editando (o ninguno)
  editCantidad = 0;
  editUnidad = 'ud';
  editConCaducidad = false;
  editCaduca = hoyISO();

  // La despensa ordenada: primero lo que caduca antes
  get despensa(): IngredienteCasa[] {
    return despensaPorCaducidad();
  }

  // Lo que sale debajo del campo mientras escribes (catálogo de ingredientes)
  get sugerenciasCatalogo(): IngredienteCatalogo[] {
    return buscarEnCatalogo(this.nuevo).filter(i => i.nombre !== this.nuevo && !tengo(i.nombre));
  }

  // Botones de "añadir rápido": solo los que todavía no tengo
  get sugerencias(): string[] {
    return SUGERENCIAS_RAPIDAS.filter(s => !tengo(s));
  }

  // Si lo que escribe ya lo tiene (aunque lo escriba distinto), el nombre que tiene guardado
  get yaLoTengo(): string {
    return this.nuevo.trim() === '' ? '' : buscarEnDespensa(this.nuevo)?.nombre ?? '';
  }

  // Color de la etiqueta de caducidad: rojo si caduca ya, naranja si es pronto
  colorCaducidad(caduca: string): string {
    const dias = diasHasta(caduca);
    if (dias <= 1) return 'urgente';
    if (dias <= 3) return 'pronto';
    return 'normal';
  }

  elegirDelCatalogo(ingrediente: IngredienteCatalogo) {
    this.nuevo = ingrediente.nombre;
    this.unidad = ingrediente.unidad; // así ya sale la unidad típica (g, ud, bote…)
  }

  anadir(nombre: string) {
    if (nombre.trim() === '' || tengo(nombre)) {
      return;
    }
    anadirIngrediente(nombre, Number(this.cantidad) || 1, this.unidad,
      this.conCaducidad ? this.caduca : undefined); // el campo de fecha ya da "AAAA-MM-DD"
    this.ultimoAnadido = conMayuscula(nombre);
    this.nuevo = '';
    this.cantidad = 1;
    this.unidad = 'ud';
    this.conCaducidad = false;
  }

  abrirEdicion(ingrediente: IngredienteCasa) {
    this.editando = ingrediente;
    this.editCantidad = ingrediente.cantidad;
    this.editUnidad = ingrediente.unidad;
    this.editConCaducidad = ingrediente.caduca !== undefined;
    this.editCaduca = ingrediente.caduca ?? hoyISO();
  }

  // Guardar los cambios. Si la cantidad es 0, actualizarIngrediente lo quita de la despensa
  guardarEdicion() {
    if (this.editando) {
      actualizarIngrediente(this.editando.id, Number(this.editCantidad) || 0, this.editUnidad,
        this.editConCaducidad ? this.editCaduca : undefined);
    }
    this.editando = undefined;
  }

  quitar(id: number) {
    quitarIngrediente(id);
    this.editando = undefined;
    this.ultimoAnadido = '';
  }

  vaciar() {
    vaciarDespensa();
    this.ultimoAnadido = '';
  }
}
