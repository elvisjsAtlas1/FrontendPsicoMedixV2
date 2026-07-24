import {PsicoAnamnesisHistoria} from '../psico-anamnesis-historia.model';
import {PsicoSomaticoVegetativo} from '../psico-somatico-vegetativo.model';
import {PsicoEscalasAnimo} from '../psico-escalas-animo.model';
import {PsicoDesarrolloPsicosocial} from '../psico-desarrollo-psicosocial.model';
import {PsicoEvaluacionCognitiva} from '../psico-evaluacion-cognitiva.model';
import {PsicoDiagnosticoCierre} from '../psico-diagnostico-cierre.model';


export interface RegistrarAtencionDto {
  // ✅ Nombres en PascalCase como en el backend
  PacienteId: string;
  DoctorId: string;
  ServicioClinicoId: string;
  CitaId?: string | null;
  HistorialClinicoId?: string | null;
  CostoFinal: number;
  ObservacionesIniciales?: string | null;

  // Módulos clínicos
  AnamnesisHistoria?: PsicoAnamnesisHistoria | null;
  SomaticoVegetativo?: PsicoSomaticoVegetativo | null;
  EscalasAnimo?: PsicoEscalasAnimo | null;
  DesarrolloPsicosocial?: PsicoDesarrolloPsicosocial | null;
  EvaluacionCognitiva?: PsicoEvaluacionCognitiva | null;
  DiagnosticoCierre?: PsicoDiagnosticoCierre | null;
}
