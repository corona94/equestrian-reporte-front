export class FechasManejo {


    private _fechaInicial: string | null = null;
    private _fechaFinal: string | null = null;
    private _fechaInicialEvento: string | null = null;
    private _fechaFinalEvento: string | null = null;
    private _resultadosPorEvento: string [] = [];
     private _countfilteredWD: number = 0;
    private _countfilteredE: number = 0;
    private _countfilteredR: number = 0;
    private _OrganizadorEvento: string  | null = null;

  static formatoDeFecha(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}/${month}/${day}`;
  }



  set SetOrganizadorEvento(value:string | null)
  {
    this._fechaInicial = value;
  }
  
   get SetFechaInicial(): string | null {
    return this._fechaInicial;
  }

  /*Metodos Setters */
  set SetfechaInicial(value:string | null)
  {
    this._fechaInicial = value;
  }

  set SetfechaFinal(value: string | null)
  {
    this._fechaFinal = value;
  }

  /**Metodos Getters */
  get getFechaInicial(): string | null {
    return this._fechaInicial;
  }
  get getFechaFinal(): string | null
  {
    return this._fechaFinal;
  }


  /**Metodos para obtener la fecha inicial del evento */

  set setFechaIncioEvento(value: string | null){

    this._fechaInicialEvento = value;

  }

  get getfechaInicioEvento() : string | null
  {
    return this._fechaInicialEvento;
  }

  /**** */

   set setFechaFinalEvento(value: string | null){

    this._fechaInicialEvento = value;

  }

  get getfechaFinalEvento() : string | null
  {
    return this._fechaInicialEvento;
  }

  /******+++++++++++++ *****/



set SetObtenerResultados(value: string)
{
   
    this._resultadosPorEvento.push(value);
  

}

get GetresultadosPorEvento(): string[] {
  return this._resultadosPorEvento;
}







    public get GetcountfilteredWD(): number {
        return this._countfilteredWD;
    }

    public get countfilteredE(): number {
        return this._countfilteredE;
    }

    public get countfilteredR(): number {
        return this._countfilteredR;
    }

    public get totalParticipantes(): number {
        return this._countfilteredWD + this._countfilteredE + this._countfilteredR;
    }

    // SETTERS
    public set SetcountfilteredWD(value: number) {
        this._countfilteredWD = value;
    }

    public set countfilteredE(value: number) {
        this._countfilteredE = value;
    }

    public set countfilteredR(value: number) {
        this._countfilteredR = value;
    }
}
  

