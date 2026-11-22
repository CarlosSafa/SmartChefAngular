import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonIcon } from '@ionic/angular';

// El título grande con subtítulo y el avatar redondo que se repite en casi todas las pantallas
@Component({
  selector: 'app-cabecera-pagina',
  templateUrl: './cabecera-pagina.component.html',
  styleUrls: ['./cabecera-pagina.component.scss'],
  imports: [IonIcon, RouterLink],
})
export class CabeceraPaginaComponent {
  titulo = input.required<string>();
  subtitulo = input('');
  conAvatar = input(true); // en algunas pantallas no queremos el avatar
}
