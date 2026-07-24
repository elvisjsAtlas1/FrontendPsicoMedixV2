import {PsicoDiagnosticoCierre} from '../psico-diagnostico-cierre.model';


export interface CerrarAtencionDto {
  DiagnosticoCierre: PsicoDiagnosticoCierre;
  ObservacionesFinales?: string | null;
}
