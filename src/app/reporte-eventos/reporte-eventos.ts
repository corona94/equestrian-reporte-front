import { Component, computed, Inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MatDatepickerModule, MatDatepickerInputEvent } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule, provideNativeDateAdapter } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { Evento } from './evento';
import { HttpClient } from '@angular/common/http';
import { sign } from 'node:crypto';
import { CommonModule } from '@angular/common';
import { response } from 'express';
import { map } from 'rxjs';
import { it } from 'node:test';
import { forEachChild } from 'typescript';
import { log } from 'node:console';
//import { console } from 'node:inspector';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {SelectionModel} from '@angular/cdk/collections';

import { AfterViewInit, ViewChild } from '@angular/core';


interface IEvento{
  club: string;
  fin: string;
  id: string;
  inicio: string;
  nombre: string;
  zona: string;
  resultados: IResultadoPrueba;
}

interface IResultadoPrueba
{
  id: string;
  resultados: Contadores;
}
interface Contadores {
  contadorWD: string;
  contadorE: string;
  contadorR: string;
  contadorNumeros: string;
  contadorHC: string;
  contadorDNS: string;
  contadorDNP: string;
  contadorSin: string;
  total: string;
}





interface IEventoTemporalTabla
{
   club: string;
   nombre: string;
  fin: string;
  inicio: string;
  resultados: string;
}

/***************************** */
// export interface PeriodicElement {
//   name: string;
//   position: number;
//   weight: number;
//   symbol: string;
// }

// const ELEMENT_DATA: PeriodicElement[] = [
//   {position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H'},
//   {position: 2, name: 'Helium', weight: 4.0026, symbol: 'He'},
//   {position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li'},
//   {position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be'},
//   {position: 5, name: 'Boron', weight: 10.811, symbol: 'B'},
//   {position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C'},
//   {position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N'},
//   {position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O'},
//   {position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F'},
//   {position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne'},
//   {position: 11, name: 'Boron', weight: 10.811, symbol: 'B'},
//   {position: 12, name: 'Carbon', weight: 12.0107, symbol: 'C'},
//   {position: 13, name: 'Nitrogen', weight: 14.0067, symbol: 'N'},
//   {position: 14, name: 'Oxygen', weight: 15.9994, symbol: 'O'},
//   {position: 15, name: 'Fluorine', weight: 18.9984, symbol: 'F'},
//   {position: 16, name: 'Neon', weight: 20.1797, symbol: 'Ne'},
//   {position: 17, name: 'Boron', weight: 10.811, symbol: 'B'},
//   {position: 18, name: 'Carbon', weight: 12.0107, symbol: 'C'},
//   {position: 19, name: 'Nitrogen', weight: 14.0067, symbol: 'N'},
//   {position: 20, name: 'Oxygen', weight: 15.9994, symbol: 'O'},
//   {position: 21, name: 'Fluorine', weight: 18.9984, symbol: 'F'},
//   {position: 22, name: 'Neon', weight: 20.1797, symbol: 'Ne'},
//   {position: 23, name: 'Boron', weight: 10.811, symbol: 'B'},
//   {position: 24, name: 'Carbon', weight: 12.0107, symbol: 'C'},
//   {position: 25, name: 'Nitrogen', weight: 14.0067, symbol: 'N'},
//   {position: 26, name: 'Oxygen', weight: 15.9994, symbol: 'O'},
//   {position: 27, name: 'Fluorine', weight: 18.9984, symbol: 'F'},
//   {position: 28, name: 'Neon', weight: 20.1797, symbol: 'Ne'},
// ];






@Component({
  selector: 'app-reporte-eventos',
  standalone: true,

  imports: [
    ReactiveFormsModule,
    FormsModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
    MatButtonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSelectModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule, 
    FormsModule


  ],

  templateUrl: './reporte-eventos.html',
  styleUrls: ['./reporte-eventos.css'],
  providers: [provideNativeDateAdapter()],
  host: {
    'ngSkipHydration': 'true' // Desactiva hidratación para este componente
  }

})





export class ReporteEventos {

  constructor(private http: HttpClient) {}

 
displayedColumns: string[] = ['select', 'club', 'nombre', 'fin', 'participantes'];


  dataSource = new MatTableDataSource<IEventoTemporalTabla>();
  selection = new SelectionModel<IEventoTemporalTabla>(true, []);
//  @ViewChild(MatPaginator) paginator: MatPaginator;
   @ViewChild(MatPaginator, { static: false }) paginator!: MatPaginator;


  ngAfterViewInit()
  {
    this.dataSource.paginator = this.paginator;
  }


  isAllSelected()
  {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }


  masterToggle()
  {
    this.isAllSelected() ?
    this.selection.clear() :
    this.dataSource.data.forEach(row => this.selection.select(row));
  }

  logSelection()
  {
    this.selection.selected.forEach(s => console.log(s.nombre))
  }











  miEvento = new Evento();// Instancia de la clase
  PaisSeleccionado = signal<string | null>(null); // PaisSeleccionado

  //obtenerEventosSenal = signal<IEvento[]>([]);//Señal pára la tabla
 
  obtenerEventosSenal = signal<IEventoTemporalTabla[]>([]);

  LimpiarFechaSeleccionadaInicio: Date | null = null;
  LimpiarFechaSeleccionadaFinal: Date | null = null;
  LimpiarPaisSeleccionado: string | null = null;




  //Metodo para el dropdown de seleccionar pais
  onSelectionChange(event: { value: string }) {
    this.PaisSeleccionado.set(event.value);
    this.miEvento.Set_PaisSeleccionado = event.value;
    console.log("Se selecciono pais: ", this.miEvento.Get_PaisSeleccionado)

  }


  //Metodos para obtener las fechas y cambiar de formato
  fechaInicialSeleccionada(event: MatDatepickerInputEvent<Date>): void {
    const selectedDate = event.value;
    if (selectedDate instanceof Date) {
      this.miEvento.Set_FechaInicialSeleccionada = Evento.formatoDeFecha(selectedDate);
    }
  }

  fechaFinalSeleccionada(event: MatDatepickerInputEvent<Date>): void {
    const selectedDate = event.value;
    if (selectedDate instanceof Date) {
      const fechaFormateada = Evento.formatoDeFecha(selectedDate);
      this.miEvento.Set_FechaFinalSeleccionada = fechaFormateada;
    }
  }
  //Fin de los metodos













  LimpiarDatos(): void {
    this.PaisSeleccionado.set(null);
    this.miEvento.Set_PaisSeleccionado = null;
    this.miEvento.Set_FechaFinalSeleccionada = null;
    this.miEvento.Set_FechaInicialSeleccionada = null;

  
    this.LimpiarFechaSeleccionadaInicio = null;
    this.LimpiarFechaSeleccionadaFinal = null;



   this.dataSource.data = ([]);

// Si usas paginator
if (this.paginator) {
  this.dataSource.paginator = null;
}


    this.LimpiarCalendarioIncio();
    this.LimpiarCalendarioFinal();
    this.LimpiarPaisSeleccionad();


  }

  LimpiarCalendarioIncio(): void {
    this.LimpiarFechaSeleccionadaInicio = null;


  }
  LimpiarCalendarioFinal(): void {
    this.LimpiarFechaSeleccionadaFinal = null;
  }

  LimpiarPaisSeleccionad(): void {
    this.LimpiarPaisSeleccionado = null;

  }










  /*********************************  PRUEBAS ******************** */



obtenerEventos(): void {
  const body = {
     fechaInicio: this.miEvento.Get_FechaInicialSeleccionada,
    fechaFin: this.miEvento.Get_FechaFinalSeleccionada,
    zona: this.miEvento.Get_PaisSeleccionado
  };

  console.log("Se valida en: 0", body.zona)

  const url = 'http://localhost:3000/api/v1/reporte-get/por-fecha-zona';

fetch(url, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(body), 
})
.then(response => response.json())
.then(data => {


const obtenerEventos: IEventoTemporalTabla[] = data.map((evento: IEvento) => ({
  club: evento.club,
  nombre: evento.nombre,
  inicio: evento.inicio.toString().split('T')[0],
  fin: evento.fin.toString().split('T')[0],
  resultados: evento.resultados.resultados.total.toString()  // solo el total como string
}));



this.dataSource.data = obtenerEventos;

this.dataSource.filterPredicate = (data: IEventoTemporalTabla, filter: string) => {
  const search = filter.trim().toLowerCase();

  const fechaFin = new Date(data.fin).toISOString().split('T')[0];
  const fechaInicio = new Date(data.inicio).toISOString().split('T')[0];

  return data.nombre.toLowerCase().includes(search) ||
         data.club.toLowerCase().includes(search) ||
         fechaFin.includes(search) ||
         fechaInicio.includes(search);
};

if (this.paginator) {
  this.dataSource.paginator = this.paginator;
}

  console.log(obtenerEventos);
 this.obtenerEventosSenal.set(obtenerEventos);


})
.catch(error => console.error('Error:', error));

}


applyFilter(event: Event) {
  const filterValue = (event.target as HTMLInputElement).value;
  this.dataSource.filter = filterValue.trim().toLowerCase(); // <-- importante

  if (this.dataSource.paginator) {
    this.dataSource.paginator.firstPage();
  }
}





}/*** Fin clase */













