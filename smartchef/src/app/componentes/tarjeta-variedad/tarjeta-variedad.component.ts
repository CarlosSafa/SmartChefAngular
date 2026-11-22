import { Component, input } from '@angular/core';
import { IonProgressBar } from '@ionic/angular';

@Component({
  selector: 'app-tarjeta-variedad',
  templateUrl: './tarjeta-variedad.component.html',
  styleUrls: ['./tarjeta-variedad.component.scss'],
  imports: [IonProgressBar],
})
export class TarjetaVariedadComponent {
  consumidos = input.required<number>(); // grupos de alimentos comidos esta semana
  total = input(12);

  // Porcentaje entero: 8 de 12 → 67
  get porcentaje(): number {
    return Math.round(this.consumidos() / this.total() * 100);
  }

  get nivel(): string {
    if (this.porcentaje >= 60) return 'Muy buena';
    if (this.porcentaje >= 40) return 'Buena';
    return 'Mejorable';
  }
}
