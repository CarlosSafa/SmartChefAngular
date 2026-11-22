import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonIcon, IonSearchbar, IonChip, IonLabel } from '@ionic/angular';
import { RECETAS, TEXTOS_ETIQUETA } from '../../datos/recetas';
import { FILTRO_ETIQUETAS, FILTRO_INGREDIENTES, alternarFiltroEtiqueta, alternarFiltroIngrediente,
  quitarFiltros } from '../../datos/filtros';
import { faltan } from '../../datos/despensa';
import { gruposCubiertos } from '../../datos/historial';
import { Etiqueta, Receta } from '../../modelos/receta';
import { CabeceraPaginaComponent } from '../../componentes/cabecera-pagina/cabecera-pagina.component';
import { TarjetaVariedadComponent } from '../../componentes/tarjeta-variedad/tarjeta-variedad.component';
import { TarjetaRecetaComponent } from '../../componentes/tarjeta-receta/tarjeta-receta.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [FormsModule, RouterLink, IonContent, IonButton, IonIcon, IonSearchbar, IonChip, IonLabel,
    CabeceraPaginaComponent, TarjetaVariedadComponent, TarjetaRecetaComponent, EstadoVacioComponent],
})
export class InicioPage {
  busqueda = '';                        // lo que escribe el usuario en el buscador
  filtroIngredientes = FILTRO_INGREDIENTES; // signals compartidos con "Seleccionar preferencias"
  filtroEtiquetas = FILTRO_ETIQUETAS;
  textosEtiqueta = TEXTOS_ETIQUETA;

  // Para la tarjeta de variedad: cuántos grupos de alimentos lleva esta semana
  get numGrupos(): number {
    return gruposCubiertos().length;
  }

  get hayFiltros(): boolean {
    return this.filtroIngredientes().length > 0 || this.filtroEtiquetas().length > 0;
  }

  // Se recalcula solo cada vez que la pantalla se redibuja
  get recetasVisibles(): Receta[] {
    const texto = this.busqueda.toLowerCase();
    const ingredientes = this.filtroIngredientes();
    const etiquetas = this.filtroEtiquetas();
    return RECETAS()
      .filter(r =>
        r.nombre.toLowerCase().includes(texto) &&
        // tiene TODAS las etiquetas elegidas (vegetariano, rápido…)
        etiquetas.every(e => r.etiquetas.includes(e)) &&
        // usa ALGUNO de los ingredientes que quiero gastar hoy (si he elegido alguno)
        (ingredientes.length === 0 || r.ingredientes.some(i => ingredientes.includes(i.nombre)))
      )
      // primero las que necesitan menos cosas de la compra
      .sort((a, b) => faltan(a).length - faltan(b).length);
  }

  quitarIngrediente(nombre: string) {
    alternarFiltroIngrediente(nombre);
  }

  quitarEtiqueta(etiqueta: Etiqueta) {
    alternarFiltroEtiqueta(etiqueta);
  }

  limpiar() {
    this.busqueda = '';
    quitarFiltros();
  }
}
