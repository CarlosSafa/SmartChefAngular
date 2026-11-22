import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonIcon, IonRouterLink } from '@ionic/angular';
import { TarjetaVentajaComponent } from '../../componentes/tarjeta-ventaja/tarjeta-ventaja.component';

@Component({
  selector: 'app-bienvenida',
  templateUrl: './bienvenida.page.html',
  styleUrls: ['./bienvenida.page.scss'],
  imports: [IonContent, IonButton, IonIcon, RouterLink, IonRouterLink, TarjetaVentajaComponent],
})
export class BienvenidaPage {
  ventajas = [
    { icono: 'search-outline', titulo: 'Descubre recetas',
      texto: 'Recetas basadas en lo que ya tienes en tu despensa y en tus preferencias.' },
    { icono: 'cart-outline', titulo: 'Planifica y ahorra',
      texto: 'Listas de la compra automáticas para no desperdiciar ingredientes.' },
    { icono: 'restaurant-outline', titulo: 'Cocina sin estrés',
      texto: 'Paso a paso sencillo y un historial para comer más variado cada semana.' },
  ];
}
