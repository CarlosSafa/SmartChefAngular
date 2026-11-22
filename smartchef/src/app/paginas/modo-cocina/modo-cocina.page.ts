import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonIcon, IonProgressBar, IonRouterLink } from '@ionic/angular';
import { RECETAS } from '../../datos/recetas';
import { registrarComida } from '../../datos/historial';
import { Receta } from '../../modelos/receta';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

// Pantalla completa, sin menú: los pasos de la receta uno a uno y en letra grande
@Component({
  selector: 'app-modo-cocina',
  templateUrl: './modo-cocina.page.html',
  styleUrls: ['./modo-cocina.page.scss'],
  imports: [RouterLink, IonRouterLink, IonContent, IonButton, IonIcon, IonProgressBar, EstadoVacioComponent],
})
export class ModoCocinaPage {
  id = input<string>();
  paso = 0; // el paso que se está viendo (empieza en 0, como las listas)

  get receta() {
    return RECETAS().find(r => r.id === Number(this.id()));
  }

  esUltimo(receta: Receta): boolean {
    return this.paso === receta.pasos.length - 1;
  }

  terminar(receta: Receta) {
    // Al acabar, la apuntamos en el historial: antes de las 17:00 es comida; después, cena
    registrarComida(receta, new Date().getHours() < 17 ? 'COMIDA' : 'CENA', true);
    this.paso = 0;
  }
}
