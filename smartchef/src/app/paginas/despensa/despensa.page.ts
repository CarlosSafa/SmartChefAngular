import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonInput, IonButton, IonIcon,
  IonChip, IonLabel, IonList, IonItem } from '@ionic/angular';
import { DESPENSA, SUGERENCIAS_RAPIDAS, anadirIngrediente, buscarEnDespensa, conMayuscula,
  quitarIngrediente, tengo, vaciarDespensa } from '../../datos/despensa';
import { CabeceraPaginaComponent } from '../../componentes/cabecera-pagina/cabecera-pagina.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-despensa',
  templateUrl: './despensa.page.html',
  styleUrls: ['./despensa.page.scss'],
  imports: [FormsModule, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonInput,
    IonButton, IonIcon, IonChip, IonLabel, IonList, IonItem,
    CabeceraPaginaComponent, EstadoVacioComponent],
})
export class DespensaPage {
  despensa = DESPENSA; // el signal: en la plantilla se lee con despensa()
  nuevo = '';          // lo que se escribe en "Añadir nuevo ingrediente"
  cantidad = '';       // opcional: "500 g", "2 ud"…
  ultimoAnadido = '';  // para el mensaje "Añadido: …"

  // Solo enseñamos las sugerencias que todavía no están en la despensa
  get sugerencias(): string[] {
    return SUGERENCIAS_RAPIDAS.filter(s => !tengo(s));
  }

  // Si lo que escribe ya lo tiene (aunque lo escriba distinto), devuelve el nombre que tiene guardado
  get yaLoTengo(): string {
    if (this.nuevo.trim() === '') {
      return '';
    }
    return buscarEnDespensa(this.nuevo)?.nombre ?? '';
  }

  anadir(nombre: string) {
    if (nombre.trim() === '' || tengo(nombre)) {
      return;
    }
    anadirIngrediente(nombre, this.cantidad);
    this.ultimoAnadido = conMayuscula(nombre);
    this.nuevo = '';
    this.cantidad = '';
  }

  quitar(id: number) {
    quitarIngrediente(id);
    this.ultimoAnadido = '';
  }

  vaciar() {
    vaciarDespensa();
    this.ultimoAnadido = '';
  }
}
