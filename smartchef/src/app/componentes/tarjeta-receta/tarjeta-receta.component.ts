import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonCard, IonIcon } from '@ionic/angular';
import { Receta } from '../../modelos/receta';
import { TEXTOS_DIFICULTAD, alternarFavorita } from '../../datos/recetas';
import { ChipIngredientesComponent } from '../chip-ingredientes/chip-ingredientes.component';

@Component({
  selector: 'app-tarjeta-receta',
  templateUrl: './tarjeta-receta.component.html',
  styleUrls: ['./tarjeta-receta.component.scss'],
  imports: [IonCard, IonIcon, RouterLink, ChipIngredientesComponent],
})
export class TarjetaRecetaComponent {
  receta = input.required<Receta>(); // la receta que tiene que pintar
  textosDificultad = TEXTOS_DIFICULTAD;

  // El corazón de la foto: marca o desmarca la favorita sin abrir la ficha
  favorita() {
    alternarFavorita(this.receta().id);
  }
}
