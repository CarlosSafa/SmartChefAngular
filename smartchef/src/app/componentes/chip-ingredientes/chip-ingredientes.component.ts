import { Component, input } from '@angular/core';
import { Receta } from '../../modelos/receta';
import { faltan } from '../../datos/despensa';

@Component({
  selector: 'app-chip-ingredientes',
  templateUrl: './chip-ingredientes.component.html',
  styleUrls: ['./chip-ingredientes.component.scss'],
})
export class ChipIngredientesComponent {
  receta = input.required<Receta>();

  // Cuántos ingredientes de la receta no tengo en la despensa
  get numFaltan(): number {
    return faltan(this.receta()).length;
  }
}
