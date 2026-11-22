import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonChip, IonButton, IonIcon, IonFab, IonFabButton, IonModal,
  IonInput } from '@ionic/angular';
import { COLECCIONES, RECETAS, crearColeccion } from '../../datos/recetas';
import { Receta } from '../../modelos/receta';
import { CabeceraPaginaComponent } from '../../componentes/cabecera-pagina/cabecera-pagina.component';
import { TarjetaRecetaComponent } from '../../componentes/tarjeta-receta/tarjeta-receta.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.page.html',
  styleUrls: ['./favoritos.page.scss'],
  imports: [FormsModule, RouterLink, IonContent, IonChip, IonButton, IonIcon, IonFab,
    IonFabButton, IonModal, IonInput, CabeceraPaginaComponent, TarjetaRecetaComponent,
    EstadoVacioComponent],
})
export class FavoritosPage {
  colecciones = COLECCIONES;
  elegida = 'TODAS';      // la colección que se está viendo
  modalAbierto = false;   // ¿se ve la ventana "Nueva colección"?
  nuevaColeccion = '';

  // Como RECETAS es un signal, en cuanto cambia una favorita esta lista se repinta sola
  get favoritas(): Receta[] {
    return RECETAS().filter(r => r.favorita && r.estado === 'PUBLICADA');
  }

  // Las colecciones que hay que pintar según el chip elegido
  get coleccionesVisibles(): string[] {
    return this.elegida === 'TODAS' ? this.colecciones() : [this.elegida];
  }

  recetasDe(coleccion: string): Receta[] {
    return this.favoritas.filter(r => r.coleccion === coleccion);
  }

  // Favoritas que todavía no están en ninguna colección
  get sinColeccion(): Receta[] {
    return this.favoritas.filter(r => !r.coleccion);
  }

  get nombreRepetido(): boolean {
    return this.colecciones().includes(this.nuevaColeccion.trim());
  }

  crear() {
    const nombre = this.nuevaColeccion.trim();
    if (nombre !== '' && !this.nombreRepetido) {
      crearColeccion(nombre);
      this.elegida = nombre;
    }
    this.nuevaColeccion = '';
    this.modalAbierto = false;
  }
}
