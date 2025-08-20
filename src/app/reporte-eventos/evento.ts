import { MatDatepickerModule, MatDatepickerInputEvent } from '@angular/material/datepicker';
export class Evento{

    /******* Variables ********/

    private _FechaInicialSeleccionada: string | null = null;
    private _FechaFinalSeleccionada: string | null =  null;
    private _PaisSeleccionado: string | null = null;
    private _ArregloDeFechasDeEventos:  string [] = [];
    private _ValidarZona: string | null = null;
    private _resultadosPorEvento: string [] = [];


    /***** Fin varibles *******/


    /*************** Metodos **************/

     static formatoDeFecha(date: Date): string {
   return date.toISOString().split('T')[0];
  }

   


  /**************** Fin metodos ***********/


    /*** Inicio Setters y Getters Fecha *****/


    //Metodos para obtener el pais.
    set Set_PaisSeleccionado(value: string | null)
    {
        this._PaisSeleccionado = value;
    }
    get Get_PaisSeleccionado(): string | null
    {
        return this._PaisSeleccionado;
    }
    //Fin de los metodos para obtener las fechas




    set Set_FechaInicialSeleccionada(value: string | null) {
        this._FechaInicialSeleccionada = value;
    }
    get Get_FechaInicialSeleccionada(): string | null {

        return this._FechaInicialSeleccionada;
    }


    set Set_FechaFinalSeleccionada(value: string | null) {
        this._FechaFinalSeleccionada = value;
    }

    get Get_FechaFinalSeleccionada(): string | null {
        return this._FechaFinalSeleccionada;
    }



    set Set_ArregloDeFechasDeEventos(value: string)
    {
        this._ArregloDeFechasDeEventos.push(value);
    }

    get Get_ArregloDeFechasDeEventos(): string[]
    {
        return this._ArregloDeFechasDeEventos;
    }




    set Set_ValidarZona(value: string)
    {
        this._ValidarZona = value;
    }

    get Get_ValidarZona(): string | null{
        
        return this._ValidarZona;
    }


    set Set_ObtenerResultados(value: string) {

        this._resultadosPorEvento.push(value);


    }

    get Get_resultadosPorEvento(): string[] {
        return this._resultadosPorEvento;
    }






    


    /**** Fin setters y Getter Fecha ******/










}