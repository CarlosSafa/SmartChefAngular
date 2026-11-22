import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonButton, IonIcon, IonContent, IonList,
  IonItem, IonLabel, IonNote, IonSelect, IonSelectOption, IonModal, IonSegment, IonSegmentButton,
  IonToggle, IonTextarea, IonRouterLink, SelectCustomEvent } from '@ionic/angular';
import { COLECCIONES, RECETAS, TEXTOS_DIFICULTAD, TEXTOS_ETIQUETA, alternarFavorita,
  cambiarColeccion } from '../../datos/recetas';
import { faltan, tengo } from '../../datos/despensa';
import { generarListaCompra } from '../../datos/compra';
import { registrarComida } from '../../datos/historial';
import { euros } from '../../datos/fechas';
import { Receta } from '../../modelos/receta';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';
import { ChipIngredientesComponent } from '../../componentes/chip-ingredientes/chip-ingredientes.component';

@Component({
  selector: 'app-receta-detalle',
  templateUrl: './receta-detalle.page.html',
  styleUrls: ['./receta-detalle.page.scss'],
  imports: [FormsModule, RouterLink, IonRouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton,
    IonButton, IonIcon, IonContent, IonList, IonItem, IonLabel, IonNote, IonSelect, IonSelectOption,
    IonModal, IonSegment, IonSegmentButton, IonToggle, IonTextarea,
    EstadoVacioComponent, ChipIngredientesComponent],
})
export class RecetaDetallePage {
  id = input<string>(); // llega de la dirección: /app/inicio/receta/3

  textosDificultad = TEXTOS_DIFICULTAD;
  textosEtiqueta = TEXTOS_ETIQUETA;
  colecciones = COLECCIONES;
  tengo = tengo; // así la plantilla puede usar la función
  euros = euros;

  // Mensajes de confirmación que aparecen tras pulsar un botón
  mensajeLista = '';
  cocinadaHoy = false;

  // La ventana "Marcar como cocinada"
  modalAbierto = false;
  momento: 'COMIDA' | 'CENA' = new Date().getHours() < 17 ? 'COMIDA' : 'CENA';
  repetiria = true;
  nota = '';

  get receta() {
    return RECETAS().find(r => r.id === Number(this.id()));
  }

  numFaltan(receta: Receta): number {
    return faltan(receta).length;
  }

  favorita(receta: Receta) {
    alternarFavorita(receta.id);
  }

  elegirColeccion(receta: Receta, evento: SelectCustomEvent) {
    cambiarColeccion(receta.id, evento.detail.value);
  }

  generarLista(receta: Receta) {
    const anadidos = generarListaCompra(receta);
    if (anadidos === 0) {
      this.mensajeLista = 'Ya tenías todo apuntado en la lista.';
    } else if (anadidos === 1) {
      this.mensajeLista = 'Hemos apuntado 1 ingrediente en tu lista.';
    } else {
      this.mensajeLista = 'Hemos apuntado ' + anadidos + ' ingredientes en tu lista.';
    }
  }

  guardarCocinada(receta: Receta) {
    registrarComida(receta, this.momento, this.repetiria, this.nota);
    this.modalAbierto = false;
    this.nota = '';
    this.cocinadaHoy = true;
  }
}
