import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonList, IonItem, IonItemSliding, IonItemOptions, IonItemOption, IonCheckbox,
  IonLabel, IonNote, IonButton, IonIcon, IonInput, IonSelect, IonSelectOption } from '@ionic/angular';
import { LISTA_COMPRA, alternarComprado, anadirALaLista, borrarDeLaLista, estaEnLaLista,
  guardarCompraEnDespensa } from '../../datos/compra';
import { buscarEnDespensa } from '../../datos/despensa';
import { buscarEnCatalogo } from '../../datos/ingredientes';
import { IngredienteCatalogo } from '../../modelos/despensa';
import { TEXTOS_CATEGORIA } from '../../datos/recetas';
import { ItemCompra } from '../../modelos/compra';
import { Categoria } from '../../modelos/receta';
import { CabeceraPaginaComponent } from '../../componentes/cabecera-pagina/cabecera-pagina.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-compra',
  templateUrl: './compra.page.html',
  styleUrls: ['./compra.page.scss'],
  imports: [FormsModule, RouterLink, IonContent, IonList, IonItem, IonItemSliding, IonItemOptions,
    IonItemOption, IonCheckbox, IonLabel, IonNote, IonButton, IonIcon, IonInput, IonSelect, IonSelectOption,
    CabeceraPaginaComponent, EstadoVacioComponent],
})
export class CompraPage {
  lista = LISTA_COMPRA; // el signal: en la plantilla, lista()
  textosCategoria = TEXTOS_CATEGORIA;

  // El orden en que se recorre el súper
  categorias: Categoria[] = ['VERDULERIA', 'DESPENSA', 'LACTEOS', 'CARNICERIA', 'PESCADERIA'];

  // El formulario de "Añadir a la lista"
  nuevo = '';
  cantidad = '';
  categoria: Categoria = 'VERDULERIA';

  // Sugerencias del catálogo mientras escribe
  get sugerenciasCatalogo(): IngredienteCatalogo[] {
    return buscarEnCatalogo(this.nuevo).filter(i => i.nombre !== this.nuevo);
  }

  // Al elegir una sugerencia ponemos también su sección del súper
  elegirDelCatalogo(ingrediente: IngredienteCatalogo) {
    this.nuevo = ingrediente.nombre;
    this.categoria = ingrediente.categoria;
  }

  get yaApuntado(): boolean {
    return this.nuevo.trim() !== '' && estaEnLaLista(this.nuevo);
  }

  // Si ya lo tiene en casa, se lo decimos (puede que no le haga falta comprarlo)
  get enDespensa(): string {
    if (this.nuevo.trim() === '') {
      return '';
    }
    return buscarEnDespensa(this.nuevo)?.nombre ?? '';
  }

  anadir() {
    anadirALaLista(this.nuevo, this.cantidad, this.categoria);
    this.nuevo = '';
    this.cantidad = '';
  }

  itemsDe(categoria: Categoria): ItemCompra[] {
    return this.lista().filter(i => i.categoria === categoria);
  }

  get pendientes(): number {
    return this.lista().filter(i => !i.comprado).length;
  }

  get comprados(): number {
    return this.lista().length - this.pendientes;
  }

  marcar(item: ItemCompra) {
    alternarComprado(item.nombre);
  }

  borrar(item: ItemCompra) {
    borrarDeLaLista(item.nombre);
  }

  // Lo que ya está en el carrito pasa a la despensa: así las recetas lo tienen en cuenta
  guardarEnDespensa() {
    guardarCompraEnDespensa();
  }
}
