// src/app/modules/atenciones/models/paciente.model.ts
import {
  EstadoCivil,
  GeneroEvaluado,
  GradoInstruccion
} from './enums.model';
import { PacienteFamiliar } from './paciente-familiar.model';

export interface Paciente {
  Id?: string;
  CodigoPaciente?: string;
  DNI?: string | null;

  // SECCIÓN 0: CABECERA
  FechaAtencion?: Date | string | null;

  // SECCIÓN I: INFORMANTE
  TieneInformante?: boolean | null;
  InformanteNombre?: string | null;
  InformanteParentesco?: string | null;
  InformanteOcupacion?: string | null;
  InformanteEstadoCivil?: EstadoCivil | null;
  InformanteEdad?: number | null;
  InformanteCelular?: string | null;

  // SECCIÓN II: EVALUADO
  PrimeraAtencionPsicologia?: boolean | null;
  Nombres?: string | null;
  Apellidos?: string | null;
  Genero?: GeneroEvaluado | null;
  EdadAnos?: number | null;
  EdadMeses?: number | null;
  Celular?: string | null;
  FechaNacimiento?: Date | string | null;
  EstadoCivil?: EstadoCivil | null;
  LugarNacimiento?: string | null;
  Ocupacion?: string | null;
  GradoInstruccion?: GradoInstruccion | null;
  GradoSemestreCiclo?: string | null;
  Carrera?: string | null;

  // SECCIÓN III: FAMILIARES Y ENTORNO
  Familiares?: PacienteFamiliar[] | null;
  TieneMasHermanosHijos?: boolean | null;
  TieneMediosHermanosPadrastros?: boolean | null;
  IntegrantesFamilia?: number | null;
  Religion?: string | null;
  PesoKg?: number | null;
  TallaMetros?: number | null;
  IMC?: number | null;

  // SECCIÓN IV: ASIGNACIÓN Y ATENCIÓN
  DoctorId?: string | null;
  OtrasEspecialidadesRequeridas?: string[] | null;
  ConsultaAsuntosLegales?: boolean | null;
  MotivoConsulta?: string | null;
  RecepcionadoPorId?: string | null;

  // Infraestructura
  Estado?: string;
  UsuarioId?: string;
  FechaRegistro?: Date | string;
}
