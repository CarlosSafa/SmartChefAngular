import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonInput, IonButton, IonRouterLink, IonInputPasswordToggle, IonIcon,
  IonCheckbox } from '@ionic/angular';
import { registrarse } from '../../datos/sesion';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  imports: [FormsModule, IonContent, IonInput, IonButton, RouterLink, IonRouterLink,
    IonInputPasswordToggle, IonIcon, IonCheckbox],
})
export class RegistroPage {
  nombre = '';
  correo = '';
  contrasena = '';
  aceptaTerminos = false;

  get correoValido(): boolean {
    return this.correo.includes('@') && this.correo.includes('.');
  }

  get correoMal(): boolean {
    return this.correo !== '' && !this.correoValido;
  }

  crearCuenta() {
    registrarse(this.nombre, this.correo);
  }

  get formularioListo(): boolean {
    return this.nombre.trim() !== '' && this.correoValido && this.contrasena.length >= 6 && this.aceptaTerminos;
  }
}
