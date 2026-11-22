import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonButton, IonContent, IonList,
  IonItem, IonLabel, IonSelect, IonSelectOption, IonDatetimeButton, IonModal, IonDatetime, IonSegment,
  IonSegmentButton, IonToggle, IonTextarea, IonRouterLink } from '@ionic/angular';
import { RECETAS, recetasPublicadas } from '../../datos/recetas';
import { registrarComida } from '../../datos/historial';

@Component({
  selector: 'app-registro-comida',
  templateUrl: './registro-comida.page.html',
  styleUrls: ['./registro-comida.page.scss'],
  imports: [FormsModule, RouterLink, IonRouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton,
    IonTitle, IonButton, IonContent, IonList, IonItem, IonLabel, IonSelect, IonSelectOption,
    IonDatetimeButton, IonModal, IonDatetime, IonSegment, IonSegmentButton, IonToggle, IonTextarea],
})
export class RegistroComidaPage {
  recetas = recetasPublicadas; // la función: en la plantilla, recetas()
  hoy = new Date().toISOString(); // la fecha de hoy en el formato que entiende ion-datetime

  // Los campos del formulario, unidos con [(ngModel)]
  recetaId = RECETAS()[0].id;
  fecha = this.hoy;
  momento: 'COMIDA' | 'CENA' = 'COMIDA';
  repetiria = true;
  nota = '';

  guardar() {
    const receta = RECETAS().find(r => r.id === this.recetaId);
    if (receta) {
      registrarComida(receta, this.momento, this.repetiria, this.nota, this.fecha.slice(0, 10));
    }
  }
}
