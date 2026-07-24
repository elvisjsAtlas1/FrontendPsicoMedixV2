import { EstadoAtencion } from './enums.model';
import { PsicoAnamnesisHistoria } from './psico-anamnesis-historia.model';
import { PsicoSomaticoVegetativo } from './psico-somatico-vegetativo.model';
import { PsicoEscalasAnimo } from './psico-escalas-animo.model';
import { PsicoDesarrolloPsicosocial } from './psico-desarrollo-psicosocial.model';
import { PsicoEvaluacionCognitiva } from './psico-evaluacion-cognitiva.model';
import { PsicoDiagnosticoCierre } from './psico-diagnostico-cierre.model';

export interface Atencion {
  Id?: string;
  CodigoAtencion?: string;

  // Relaciones Core
  PacienteId: string;
  PacienteNombre?: string;
  DoctorId: string;
  DoctorNombre?: string;
  HistorialClinicoId?: string | null;
  ServicioClinicoId: string;
  ServicioNombre?: string;
  CitaId?: string | null;

  // Tiempos y Flujo
  FechaInicio: string;
  FechaCierre?: string | null;
  Estado: EstadoAtencion;
  ObservacionesIniciales?: string | null;

  // Módulos Clínicos (Opcionales)
  AnamnesisHistoria?: PsicoAnamnesisHistoria | null;
  SomaticoVegetativo?: PsicoSomaticoVegetativo | null;
  EscalasAnimo?: PsicoEscalasAnimo | null;
  DesarrolloPsicosocial?: PsicoDesarrolloPsicosocial | null;
  EvaluacionCognitiva?: PsicoEvaluacionCognitiva | null;
  DiagnosticoCierre?: PsicoDiagnosticoCierre | null;

  // Financiero (opcional para esta ficha)
  CostoFinal?: number;
  MontoPagado?: number;
  SaldoPendiente?: number;
}
