import { Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';

// Las tarjetas de "Descubre recetas", "Planifica y ahorra"… de la pantalla de bienvenida
@Component({
  selector: 'app-tarjeta-ventaja',
  templateUrl: './tarjeta-ventaja.component.html',
  styleUrls: ['./tarjeta-ventaja.component.scss'],
  imports: [IonIcon],
})
export class TarjetaVentajaComponent {
  icono = input.required<string>();
  titulo = input.required<string>();
  texto = input('');
}
