// src/app/modules/dashboard/models/dashboard.model.ts
export interface DashboardStats {
  totalPacientes: number;
  atencionesHoy: number;
  citasPendientes: number;
  doctoresActivos: number;
}

export interface DashboardActivity {
  id: string;
  type: 'paciente' | 'cita' | 'pago';
  title: string;
  description: string;
  date: Date;
  status?: string;
}
