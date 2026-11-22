import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonSegment, IonSegmentButton, IonLabel, IonList, IonItem, IonItemSliding,
  IonItemOptions, IonItemOption, IonIcon, IonFab, IonFabButton, IonButton } from '@ionic/angular';
import { GRUPOS_ALIMENTOS, HISTORIAL, borrarRegistro, gruposCubiertos } from '../../datos/historial';
import { RegistroComida } from '../../modelos/historial';
import { CabeceraPaginaComponent } from '../../componentes/cabecera-pagina/cabecera-pagina.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-historial',
  templateUrl: './historial.page.html',
  styleUrls: ['./historial.page.scss'],
  imports: [FormsModule, RouterLink, IonContent, IonSegment, IonSegmentButton, IonLabel, IonList,
    IonItem, IonItemSliding, IonItemOptions, IonItemOption, IonIcon, IonFab, IonFabButton, IonButton,
    CabeceraPaginaComponent, EstadoVacioComponent],
})
export class HistorialPage {
  historial = HISTORIAL; // el signal: en la plantilla, historial()
  filtro = 'TODAS'; // TODAS, COMIDA o CENA

  get visibles(): RegistroComida[] {
    const todos = this.historial();
    return this.filtro === 'TODAS' ? todos : todos.filter(r => r.momento === this.filtro);
  }

  // Los grupos que aún no ha comido esta semana: sirven para darle un consejo
  get gruposQueFaltan(): string[] {
    const cubiertos = gruposCubiertos();
    return GRUPOS_ALIMENTOS.filter(g => !cubiertos.includes(g));
  }

  get numCubiertos(): number {
    return gruposCubiertos().length;
  }

  borrar(registro: RegistroComida) {
    borrarRegistro(registro.id);
  }
}
