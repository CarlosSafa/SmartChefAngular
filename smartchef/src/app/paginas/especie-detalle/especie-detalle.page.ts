import { Component, input } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton } from
    '@ionic/angular';
@Component({
  selector: 'app-especie-detalle',
  templateUrl: './especie-detalle.page.html',
  styleUrls: ['./especie-detalle.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton],
})
export class EspecieDetallePage {
  id = input<string>(); // recibe el ":id" de la dirección
}
