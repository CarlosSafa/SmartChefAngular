import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonIcon, IonSearchbar, IonChip, IonLabel } from '@ionic/angular';
import { TEXTOS_ETIQUETA, recetasPublicadas } from '../../datos/recetas';
import { FILTRO_ETIQUETAS, FILTRO_INGREDIENTES, alternarFiltroEtiqueta, alternarFiltroIngrediente,
  quitarFiltros } from '../../datos/filtros';
import { caducanPronto, faltan, textoCaducidad } from '../../datos/despensa';
import { gruposCubiertos } from '../../datos/historial';
import { SESION, esGestor } from '../../datos/sesion';
import { IngredienteCasa } from '../../modelos/despensa';
import { Etiqueta, Receta } from '../../modelos/receta';
import { CabeceraPaginaComponent } from '../../componentes/cabecera-pagina/cabecera-pagina.component';
import { TarjetaVariedadComponent } from '../../componentes/tarjeta-variedad/tarjeta-variedad.component';
import { TarjetaRecetaComponent } from '../../componentes/tarjeta-receta/tarjeta-receta.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

const POR_PAGINA = 4; // recetas que se cargan cada vez (paginación)

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [FormsModule, RouterLink, IonContent, IonButton, IonIcon, IonSearchbar, IonChip, IonLabel,
    CabeceraPaginaComponent, TarjetaVariedadComponent, TarjetaRecetaComponent, EstadoVacioComponent],
})
export class InicioPage {
  busqueda = '';                            // lo que escribe el usuario en el buscador
  filtroIngredientes = FILTRO_INGREDIENTES; // signals compartidos con "Seleccionar preferencias"
  filtroEtiquetas = FILTRO_ETIQUETAS;
  textosEtiqueta = TEXTOS_ETIQUETA;
  textoCaducidad = textoCaducidad;
  sesion = SESION;
  esGestor = esGestor;
  cuantas = POR_PAGINA;                     // cuántas recetas se ven ahora mismo

  // Para la tarjeta de variedad: cuántos grupos de alimentos lleva esta semana
  get numGrupos(): number {
    return gruposCubiertos().length;
  }

  // Lo que caduca en 3 días o menos: hay que gastarlo
  get usaPronto(): IngredienteCasa[] {
    return caducanPronto();
  }

  get hayFiltros(): boolean {
    return this.filtroIngredientes().length > 0 || this.filtroEtiquetas().length > 0;
  }

  // Todas las que cumplen los filtros (se recalcula sola cada vez que la pantalla se redibuja)
  get recetasFiltradas(): Receta[] {
    const texto = this.busqueda.toLowerCase();
    const ingredientes = this.filtroIngredientes();
    const etiquetas = this.filtroEtiquetas();
    return recetasPublicadas()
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

  // Paginación: solo enseñamos las "cuantas" primeras
  get recetasVisibles(): Receta[] {
    return this.recetasFiltradas.slice(0, this.cuantas);
  }

  get hayMas(): boolean {
    return this.cuantas < this.recetasFiltradas.length;
  }

  // Botón "Cargar más": enseñamos la siguiente página
  cargarMas() {
    this.cuantas += POR_PAGINA;
  }

  // Al buscar volvemos a la primera página
  alBuscar() {
    this.cuantas = POR_PAGINA;
  }

  // "Usar pronto": filtra por los ingredientes que van a caducar
  usarLoQueCaduca() {
    quitarFiltros();
    for (const i of this.usaPronto) {
      alternarFiltroIngrediente(i.nombre);
    }
    this.cuantas = POR_PAGINA;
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
