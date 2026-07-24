import {Paciente} from '../../pacientes/models/paciente.model';

export interface HistorialClinico {
  id: string;
  codigoHistorial: string;
  pacienteId: string;
  pacienteNombre?: string;  // ✅ Agregar (viene del backend)
  pacienteDni?: string;     // ✅ Agregar (viene del backend)
  fechaApertura: string;
  estado: number;           // ✅ Cambiar de string a number
  detalles?: any[];         // ✅ Agregar (opcional)
}

export interface FichaRegistrada {
  id: string;
  nombre: string;
  porcentaje: number;
  completado: boolean;
  fechaRegistro?: string;
}

export interface HistorialClinicoResponse {
  historial: HistorialClinico;
  paciente: Paciente;
  doctor?: {
    id: string;
    nombres: string;
    apellidos: string;
    especialidad?: string;
  };
  recepcionadoPor?: {
    id: string;
    nombre: string;
  };
  fichas: {
    atencionSaludMental: FichaRegistrada | null;
    evaluacionPsicologicaClinica: FichaRegistrada | null;
  };
  familiares?: any[];
}

export interface ListaHistorialesResponse {
  exitoso: boolean;
  mensaje: string;
  codigo: number;
  data: HistorialClinico[];
  errores: string[];
  fecha: string;
}
