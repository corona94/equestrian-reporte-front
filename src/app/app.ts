import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { VistaReporte } from "./vista-reporte/vista-reporte";
import { ReporteEventos } from "./reporte-eventos/reporte-eventos";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatSlideToggleModule, ReporteEventos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
