import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonInput, IonButton, IonRouterLink, IonInputPasswordToggle, IonIcon } from '@ionic/angular';
import { iniciarSesion } from '../../datos/sesion';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [FormsModule, IonContent, IonInput, IonButton, RouterLink, IonRouterLink, IonInputPasswordToggle,
    IonIcon],
})
export class LoginPage {
  correo = '';
  contrasena = '';

  // Una comprobación sencilla: que tenga arroba y punto (la de verdad llegará con la API)
  get correoValido(): boolean {
    return this.correo.includes('@') && this.correo.includes('.');
  }

  // Solo marcamos el error cuando ya ha escrito algo (no al abrir la pantalla)
  get correoMal(): boolean {
    return this.correo !== '' && !this.correoValido;
  }

  get formularioListo(): boolean {
    return this.correoValido && this.contrasena !== '';
  }

  // Guarda quién ha entrado (y con qué rol) antes de ir a la app
  entrar() {
    iniciarSesion(this.correo);
  }
}
