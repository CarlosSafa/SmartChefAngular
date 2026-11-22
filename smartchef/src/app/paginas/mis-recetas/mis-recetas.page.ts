import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton, IonIcon, IonChip,
  IonRouterLink } from '@ionic/angular';
import { RECETAS, TEXTOS_ESTADO, cambiarEstadoReceta } from '../../datos/recetas';
import { SESION, esGestor } from '../../datos/sesion';
import { EstadoReceta, Receta } from '../../modelos/receta';
import { CabeceraPaginaComponent } from '../../componentes/cabecera-pagina/cabecera-pagina.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

// Zona del chef: sus recetas (el administrador ve todas)
@Component({
  selector: 'app-mis-recetas',
  templateUrl: './mis-recetas.page.html',
  styleUrls: ['./mis-recetas.page.scss'],
  imports: [RouterLink, IonRouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent,
    IonButton, IonIcon, IonChip, CabeceraPaginaComponent, EstadoVacioComponent],
})
export class MisRecetasPage {
  sesion = SESION;
  esGestor = esGestor;
  textosEstado = TEXTOS_ESTADO;
  filtro: EstadoReceta | 'TODAS' = 'TODAS';

  // El chef ve las suyas; el administrador, todas
  get misRecetas(): Receta[] {
    const sesion = this.sesion();
    return RECETAS().filter(r => sesion.rol === 'ADMIN' || r.autor === sesion.nombre);
  }

  get visibles(): Receta[] {
    return this.filtro === 'TODAS' ? this.misRecetas : this.misRecetas.filter(r => r.estado === this.filtro);
  }

  cuantas(estado: EstadoReceta): number {
    return this.misRecetas.filter(r => r.estado === estado).length;
  }

  get subtitulo(): string {
    return this.sesion().rol === 'ADMIN'
      ? 'Administrador · Todas las recetas de la app'
      : 'Hola, chef ' + this.sesion().nombre + ' · Gestiona tu menú';
  }

  // Baja lógica: la receta no se borra, pasa a "Retirada" y se puede recuperar
  retirar(receta: Receta) {
    cambiarEstadoReceta(receta.id, 'RETIRADA');
  }

  recuperar(receta: Receta) {
    cambiarEstadoReceta(receta.id, 'BORRADOR');
  }

  publicar(receta: Receta) {
    cambiarEstadoReceta(receta.id, 'PUBLICADA');
  }
}
