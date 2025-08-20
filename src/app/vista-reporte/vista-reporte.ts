import { Component, OnInit, signal, computed  } from '@angular/core';
import { MatDatepickerInputEvent, MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule, provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerToggle } from '@angular/material/datepicker';
import {MatButtonModule} from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { FechasManejo } from './clase-fecha';
import { HttpClient } from '@angular/common/http';
import { response } from 'express';
import {AfterViewInit, ViewChild} from '@angular/core';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';


@Component({
  selector: 'app-vista-reporte',
   imports: [
    ReactiveFormsModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
    MatDatepickerToggle,
    MatButtonModule,
    MatTableModule,
     MatPaginatorModule,
  ],
   providers: [provideNativeDateAdapter()],
  templateUrl: './vista-reporte.html',
  styleUrl: './vista-reporte.css'
})


export class VistaReporte  {

   miFechaManejo = new FechasManejo();
     
      fechaInicial(event: MatDatepickerInputEvent<Date>): void {
        const selectedDate = event.value;
        if (selectedDate instanceof Date) {
          const fechaFormateada = FechasManejo.formatoDeFecha(selectedDate);
          //console.log('Fecha inicial desde metodo:', fechaFormateada);

          this.miFechaManejo.SetfechaInicial = fechaFormateada;
          console.log('Fecha inicial desde getter:', this.miFechaManejo.getFechaInicial);
        }
      }

       fechaFinal(event: MatDatepickerInputEvent<Date>): void {
        const selectedDate = event.value;
        if (selectedDate instanceof Date) {
          const fechaFormateada = FechasManejo.formatoDeFecha(selectedDate);
         this.miFechaManejo.SetfechaFinal = fechaFormateada;
         console.log("Fecha final desde getter" ,this.miFechaManejo.getFechaFinal);
        }
      }



 
      constructor(private http: HttpClient){
       
      }
 
     NombrePrueba = signal<string | null>(null);

      obtenerEventos()
      {
       this.http.get<any>('http://localhost:3000/api/v1/reporte-get/eventos')
  .subscribe({
    next: (response) => {
      const eventos = response.data; // Aquí está el arreglo
      if (Array.isArray(eventos)) {
        const primerInicio = eventos.length > 0 ? eventos[0].inicio : null;

        this.miFechaManejo.setFechaIncioEvento = primerInicio;
       
       this.ObetenerResultadosPorClase();
        this.FunccionEventos();
        
         

      } else {
        console.error('La propiedad data no es un arreglo');
      }
    },
    error: (err) => {
      console.error('Error al obtener eventos:', err);
    }
    
  });
}

 ObetenerResultadosPorClase() {

   
  this.http.get<any>(`http://localhost:3000/api/v1/reporte-get/clases`)
  .subscribe({
    next: (response) => {
      if (!response?.data) {
        console.warn('La respuesta no contiene datos');
        return;
      }

      const eventos = response.data;
      
      if (!Array.isArray(eventos)) {
        console.warn('Los eventos no son un array');
        return;
      }
     

      for (const evento of eventos) {
        // Validación de objeto evento
        if (!evento || typeof evento !== 'object') {
          console.warn('Evento inválido', evento);
          continue;
        }

        const nombrePrueba = evento.fullname || 'Prueba sin nombre';
       this.NombrePrueba.set(nombrePrueba);
        // Validación de resultados
        if (!Array.isArray(evento.results)) {
          console.log(`${nombrePrueba}: No hay resultados disponibles`);
          continue;
        }

        
        // Si hay resultados
        let ParticiPantes: string [] = [];
        for (const resultado of evento.results) {
          // Validación de objeto resultado
          if (!resultado || typeof resultado !== 'object') {
            console.warn('Resultado inválido en prueba', nombrePrueba);
            continue;
          }

          // Mostrar result1 si existe, sino mensaje alternativo
          const resultadoMostrar = resultado.result1 !== undefined 
            ? resultado.result1 
            : 'Sin resultado';
            
       
       //     console.log(` ${nombrePrueba}: ${resultadoMostrar}`);
         

    // Mostramos el resultado completo (opcional)
    
         this.miFechaManejo.SetObtenerResultados = resultadoMostrar;

         
         

        }
      }
    },
    error: (err) => {
      console.error('Error al obtener los eventos:', err);

      
    }

    
  });

  

}

total = signal(0);
 FechaEvento = signal<string | null>(null); 

   FunccionEventos = () =>
  {



              var countfilteredWD = this.miFechaManejo.GetresultadosPorEvento.filter(function(element){
              return element == 'WD';
          }).length

          var countfilteredE = this.miFechaManejo.GetresultadosPorEvento.filter(function(element){
              return element == 'E';
          }).length

          var countfilteredR = this.miFechaManejo.GetresultadosPorEvento.filter(function(element){
              return element == 'R';
          }).length

          var countfilteredRE = this.miFechaManejo.GetresultadosPorEvento.filter(function(element){
              return element != 'R' && element != 'WD' && element != 'E';
          }).length

          console.log("Total WD: ",countfilteredWD);
          console.log("Total copn E: ", countfilteredE);
          console.log("Total con R: ", countfilteredR);
          console.log("Total participantes:", countfilteredRE + countfilteredE + countfilteredR );
         
    const totalParticipantes = countfilteredRE + countfilteredE + countfilteredR;
    console.log("Total participantes:", totalParticipantes);

    // Actualizar el signal
    this.total.set(totalParticipantes);


   // console.log(this.miFechaManejo.GetresultadosPorEvento);
     
    const FechaComparador: string | null = this.miFechaManejo.getfechaInicioEvento
    ? this.miFechaManejo.getfechaInicioEvento.substring(0,9).toString()
    : null;
this.FechaEvento.set(FechaComparador);




  }
      

/***********Table************* */




}/*****Fin clase****** */


