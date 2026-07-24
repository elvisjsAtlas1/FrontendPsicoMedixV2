// src/app/modules/atenciones/models/paciente-familiar.model.ts
import { ParentescoFamiliar } from './enums.model';

export interface PacienteFamiliar {
  Id?: string;
  PacienteId?: string;
  Parentesco?: ParentescoFamiliar | null;
  Nombres?: string | null;
  Edad?: number | null;
  Ocupacion?: string | null;
  VivenJuntos?: boolean | null;
}
