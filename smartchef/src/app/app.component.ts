import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  add, addCircle, addCircleOutline, alarmOutline, alertCircleOutline, barChartOutline, banOutline, basketOutline, bulbOutline, calendar, calendarOutline, cart, cartOutline, checkbox,
  checkmark, checkmarkCircle, checkmarkCircleOutline, checkmarkDoneOutline, chevronBack, chevronForward,
  close, ellipseOutline, flameOutline, flashOutline, refreshOutline, folderOpenOutline, folderOutline, heart, heartOutline,
  home, homeOutline, informationCircleOutline, leaf, leafOutline, lockClosedOutline, logOutOutline,
  mailOutline, moonOutline, notificationsOutline, nutrition, optionsOutline, person, personOutline, play,
  removeCircleOutline, restaurantOutline, sadOutline, searchOutline, sparklesOutline, sunnyOutline,
  timeOutline, timerOutline, trashOutline, walletOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor() {
    // Registramos todos los iconos que usa la app (en el HTML se escriben con guiones)
    addIcons({
      add, addCircle, addCircleOutline, alarmOutline, alertCircleOutline, barChartOutline, banOutline, basketOutline, bulbOutline, calendar, calendarOutline, cart, cartOutline, checkbox,
      checkmark, checkmarkCircle, checkmarkCircleOutline, checkmarkDoneOutline, chevronBack, chevronForward,
      close, ellipseOutline, flameOutline, flashOutline, refreshOutline, folderOpenOutline, folderOutline, heart, heartOutline,
      home, homeOutline, informationCircleOutline, leaf, leafOutline, lockClosedOutline, logOutOutline,
      mailOutline, moonOutline, notificationsOutline, nutrition, optionsOutline, person, personOutline, play,
      removeCircleOutline, restaurantOutline, sadOutline, searchOutline, sparklesOutline, sunnyOutline,
      timeOutline, timerOutline, trashOutline, walletOutline,
    });
  }
}
