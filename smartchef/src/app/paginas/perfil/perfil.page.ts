import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonList, IonItem, IonIcon, IonToggle, IonLabel, IonRouterLink, IonModal, IonButton,
  IonAvatar, IonNote, ToggleCustomEvent } from '@ionic/angular';
import { RECETAS } from '../../datos/recetas';
import { HISTORIAL } from '../../datos/historial';
import { DESPENSA } from '../../datos/despensa';
import { CREDITOS } from '../../datos/creditos';
import { SESION, TEXTOS_ROL, esGestor } from '../../datos/sesion';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [IonContent, IonList, IonItem, IonIcon, IonToggle, IonLabel, RouterLink, IonRouterLink, IonModal,
    IonButton, IonAvatar, IonNote],
})
export class PerfilPage {
  creditos = CREDITOS;
  sesion = SESION;
  textosRol = TEXTOS_ROL;
  esGestor = esGestor;
  creditosAbiertos = false; // ¿se ve la ventana "Acerca de y créditos"?

  // Para que el interruptor salga encendido si el modo oscuro ya estaba puesto
  oscuro = document.documentElement.classList.contains('ion-palette-dark');

  // Estadísticas calculadas con los datos de la app
  get numFavoritas(): number {
    return RECETAS().filter(r => r.favorita).length;
  }

  get numCocinadas(): number {
    return HISTORIAL().length;
  }

  get numDespensa(): number {
    return DESPENSA().length;
  }

  cambiarTema(evento: ToggleCustomEvent) {
    const activado = evento.detail.checked; // true si el interruptor está encendido
    this.oscuro = activado;
    document.documentElement.classList.toggle('ion-palette-dark', activado);
  }
}
