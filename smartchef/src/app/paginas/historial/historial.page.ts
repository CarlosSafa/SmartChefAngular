import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonSegment, IonSegmentButton, IonLabel, IonList, IonItem, IonItemSliding,
  IonItemOptions, IonItemOption, IonIcon, IonFab, IonFabButton, IonButton } from '@ionic/angular';
import { GRUPOS_ALIMENTOS, borrarRegistro, caloriasDe, registrosDeSemana } from '../../datos/historial';
import { hoyISO, lunesDe, sumarDias, textoDia, textoFecha } from '../../datos/fechas';
import { SESION } from '../../datos/sesion';
import { RegistroComida } from '../../modelos/historial';
import { CabeceraPaginaComponent } from '../../componentes/cabecera-pagina/cabecera-pagina.component';

// Un día de la semana con lo que se comió y sus calorías
interface DiaSemana {
  fecha: string;
  registros: RegistroComida[];
  calorias: number;
}

@Component({
  selector: 'app-historial',
  templateUrl: './historial.page.html',
  styleUrls: ['./historial.page.scss'],
  imports: [FormsModule, RouterLink, IonContent, IonSegment, IonSegmentButton, IonLabel, IonList,
    IonItem, IonItemSliding, IonItemOptions, IonItemOption, IonIcon, IonFab, IonFabButton, IonButton,
    CabeceraPaginaComponent],
})
export class HistorialPage {
  sesion = SESION;
  textoDia = textoDia;
  textoFecha = textoFecha;
  hoy = hoyISO();
  filtro = 'TODAS';  // TODAS, COMIDA o CENA
  semana = 0;        // 0 = esta semana, -1 = la anterior…

  get lunes(): string {
    return sumarDias(lunesDe(this.hoy), this.semana * 7);
  }

  get domingo(): string {
    return sumarDias(this.lunes, 6);
  }

  // Lo de esta semana (sin el filtro de comida/cena, para el resumen)
  get registrosSemana(): RegistroComida[] {
    return registrosDeSemana(this.lunes);
  }

  // Los 7 días de la semana, cada uno con sus platos y sus calorías
  get dias(): DiaSemana[] {
    const dias: DiaSemana[] = [];
    for (let i = 0; i < 7; i++) {
      const fecha = sumarDias(this.lunes, i);
      const registros = this.registrosSemana.filter(r =>
        r.fecha === fecha && (this.filtro === 'TODAS' || r.momento === this.filtro));
      dias.push({ fecha, registros, calorias: caloriasDe(registros) });
    }
    return dias;
  }

  get caloriasSemana(): number {
    return caloriasDe(this.registrosSemana);
  }

  // Media diaria contando solo los días en que apuntó algo
  get mediaDiaria(): number {
    const diasConAlgo = this.dias.filter(d => d.registros.length > 0).length;
    return diasConAlgo === 0 ? 0 : Math.round(this.caloriasSemana / diasConAlgo);
  }

  get gruposSemana(): string[] {
    const grupos: string[] = [];
    for (const r of this.registrosSemana) {
      for (const g of r.receta.grupos) {
        if (!grupos.includes(g)) grupos.push(g);
      }
    }
    return grupos;
  }

  get gruposQueFaltan(): string[] {
    return GRUPOS_ALIMENTOS.filter(g => !this.gruposSemana.includes(g));
  }

  semanaAnterior() {
    this.semana--;
  }

  semanaSiguiente() {
    if (this.semana < 0) this.semana++; // no dejamos ir al futuro
  }

  borrar(registro: RegistroComida) {
    borrarRegistro(registro.id);
  }
}
