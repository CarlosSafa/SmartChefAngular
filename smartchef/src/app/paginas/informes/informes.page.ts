import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonItem, IonLabel,
  IonDatetimeButton, IonDatetime, IonModal, IonSegment, IonSegmentButton, IonButton } from '@ionic/angular';
import { recetasPublicadas } from '../../datos/recetas';
import { vecesCocinada } from '../../datos/historial';
import { hoyISO, sumarDias, textoFecha } from '../../datos/fechas';
import { esGestor } from '../../datos/sesion';
import { Receta } from '../../modelos/receta';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

// Una fila del ranking
interface Puesto {
  receta: Receta;
  valor: number;
}

// Informe de recetas populares (solo chef y administrador)
@Component({
  selector: 'app-informes',
  templateUrl: './informes.page.html',
  styleUrls: ['./informes.page.scss'],
  imports: [FormsModule, RouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent,
    IonList, IonItem, IonLabel, IonDatetimeButton, IonDatetime, IonModal, IonSegment, IonSegmentButton,
    IonButton, EstadoVacioComponent],
})
export class InformesPage {
  esGestor = esGestor;
  textoFecha = textoFecha;
  hoy = hoyISO();
  desde = sumarDias(hoyISO(), -30); // por defecto, el último mes
  hasta = hoyISO();
  tipo = 'COCINADAS';               // COCINADAS o GUARDADAS

  // El ranking: ordenado de mayor a menor y solo los 5 primeros
  get ranking(): Puesto[] {
    const desde = this.desde.slice(0, 10);
    const hasta = this.hasta.slice(0, 10);
    return recetasPublicadas()
      .map(receta => ({
        receta,
        valor: this.tipo === 'COCINADAS'
          ? vecesCocinada(receta.id, desde, hasta)
          : receta.guardados + (receta.favorita ? 1 : 0), // las de todos los usuarios + la mía
      }))
      .filter(p => p.valor > 0)
      .sort((a, b) => b.valor - a.valor)
      .slice(0, 5);
  }

  // Para dibujar las barras: el primero ocupa el 100 %
  ancho(valor: number): number {
    const maximo = this.ranking[0]?.valor ?? 1;
    return Math.round(valor / maximo * 100);
  }
}
