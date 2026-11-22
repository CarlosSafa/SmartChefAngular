import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton, IonIcon, IonChip,
  IonLabel, IonRouterLink } from '@ionic/angular';
import { DESPENSA } from '../../datos/despensa';
import { FILTRO_ETIQUETAS, FILTRO_INGREDIENTES, alternarFiltroEtiqueta, alternarFiltroIngrediente,
  quitarFiltros } from '../../datos/filtros';
import { TEXTOS_ETIQUETA, recetasPublicadas } from '../../datos/recetas';
import { Etiqueta } from '../../modelos/receta';
import { CabeceraPaginaComponent } from '../../componentes/cabecera-pagina/cabecera-pagina.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-preferencias',
  templateUrl: './preferencias.page.html',
  styleUrls: ['./preferencias.page.scss'],
  imports: [RouterLink, IonRouterLink, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent,
    IonButton, IonIcon, IonChip, IonLabel, CabeceraPaginaComponent, EstadoVacioComponent],
})
export class PreferenciasPage {
  despensa = DESPENSA;
  filtroIngredientes = FILTRO_INGREDIENTES;
  filtroEtiquetas = FILTRO_ETIQUETAS;

  etiquetas: { valor: Etiqueta; texto: string; icono: string }[] = [
    { valor: 'VEGETARIANO', texto: TEXTOS_ETIQUETA.VEGETARIANO, icono: 'leaf-outline' },
    { valor: 'SIN_GLUTEN', texto: TEXTOS_ETIQUETA.SIN_GLUTEN, icono: 'ban-outline' },
    { valor: 'RAPIDO', texto: TEXTOS_ETIQUETA.RAPIDO, icono: 'timer-outline' },
    { valor: 'ECONOMICO', texto: TEXTOS_ETIQUETA.ECONOMICO, icono: 'wallet-outline' },
  ];

  // Cuántas recetas saldrán con lo elegido (para el texto del botón)
  get numResultados(): number {
    const ingredientes = this.filtroIngredientes();
    const etiquetas = this.filtroEtiquetas();
    return recetasPublicadas().filter(r =>
      etiquetas.every(e => r.etiquetas.includes(e)) &&
      (ingredientes.length === 0 || r.ingredientes.some(i => ingredientes.includes(i.nombre)))
    ).length;
  }

  get hayFiltros(): boolean {
    return this.filtroIngredientes().length > 0 || this.filtroEtiquetas().length > 0;
  }

  alternarIngrediente(nombre: string) {
    alternarFiltroIngrediente(nombre);
  }

  alternarEtiqueta(etiqueta: Etiqueta) {
    alternarFiltroEtiqueta(etiqueta);
  }

  limpiar() {
    quitarFiltros();
  }
}
