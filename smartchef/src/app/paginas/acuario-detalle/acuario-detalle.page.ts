import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-acuario-detalle',
  templateUrl: './acuario-detalle.page.html',
  styleUrls: ['./acuario-detalle.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule],
})
export class AcuarioDetallePage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
