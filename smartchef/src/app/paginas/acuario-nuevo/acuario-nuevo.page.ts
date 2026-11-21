import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-acuario-nuevo',
  templateUrl: './acuario-nuevo.page.html',
  styleUrls: ['./acuario-nuevo.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule],
})
export class AcuarioNuevoPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
