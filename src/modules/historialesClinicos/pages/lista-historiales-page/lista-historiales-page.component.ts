// src/app/modules/historialesClinicos/pages/lista-historiales-page/lista-historiales-page.component.ts

import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PacienteService } from '../../../pacientes/services/paciente.service';
import { HistorialService } from '../../services/historial.service';
import { AtencionService } from '../../../atenciones/EvaluacionPsicologicaClinica/services/atencion.service';


import {MainLayoutComponent} from '../../../../app/modules/shared/layouts/main-layout/main-layout.component';
import {RegistrarAtencionDto} from '../../../atenciones/EvaluacionPsicologicaClinica/models/dto/registrar-atencion.dto';

// ✅ Constantes
const SERVICIO_CLINICO_ID = '4423a3cb-2222-4d63-b37b-2902d24581dc';
const COSTO_ATENCION = 120;

@Component({
  selector: 'app-lista-historiales-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, MainLayoutComponent],
  templateUrl: './lista-historiales-page.component.html',
  styleUrls: ['./lista-historiales-page.component.css']
})
export class ListaHistorialesPageComponent {
  dniBusqueda: string = '';
  pacienteEncontrado: any = null;
  historial: any = null;
  atenciones: any[] = [];
  loading = false;
  buscando = false;
  errorMessage = '';
  creandoAtencion = false;

  // ✅ Para el desplegable
  mostrarOpcionesAtencion = false;

  constructor(
    private router: Router,
    private pacienteService: PacienteService,
    private historialService: HistorialService,
    private atencionService: AtencionService,
    private cdr: ChangeDetectorRef
  ) {}

  buscarPorDNI(): void {
    if (!this.dniBusqueda || this.dniBusqueda.trim().length < 8) {
      this.errorMessage = 'Ingrese un DNI válido (mínimo 8 dígitos)';
      this.pacienteEncontrado = null;
      this.historial = null;
      this.atenciones = [];
      this.loading = false;
      this.buscando = false;
      this.cdr.detectChanges();
      return;
    }

    this.buscando = true;
    this.loading = true;
    this.errorMessage = '';
    this.pacienteEncontrado = null;
    this.historial = null;
    this.atenciones = [];
    this.cdr.detectChanges();

    const dni = this.dniBusqueda.trim();

    this.pacienteService.getByDni(dni).subscribe({
      next: (response) => {
        this.buscando = false;
        this.loading = false;
        this.cdr.detectChanges();

        if (response.exitoso && response.data) {
          const data = response.data as any;

          this.pacienteEncontrado = {
            Id: data.id,
            CodigoPaciente: data.codigoPaciente,
            DNI: data.dni,
            Nombres: data.nombres,
            Apellidos: data.apellidos,
            Genero: data.genero,
            EdadAnos: data.edadAnos,
            Celular: data.celular,
            FechaAtencion: data.fechaAtencion,
            Estado: data.estado,
            DoctorId: data.doctorId,
            DoctorNombre: data.doctorNombre,
            RecepcionadoPorId: data.recepcionadoPorId,
            RecepcionadoPorNombre: data.recepcionadoPorNombre,
            HistorialId: null
          };

          console.log('✅ Paciente encontrado:', this.pacienteEncontrado);
          this.cdr.detectChanges();

          // Cargar historial y atenciones
          this.cargarHistorialYAtendiones(this.pacienteEncontrado.Id);
        } else {
          this.errorMessage = response.mensaje || 'Paciente no encontrado';
          this.cdr.detectChanges();
        }
      },
      error: (error) => {
        this.buscando = false;
        this.loading = false;
        this.errorMessage = error.message || 'Error al buscar paciente';
        this.cdr.detectChanges();
      }
    });
  }

  cargarHistorialYAtendiones(pacienteId: string): void {
    this.loading = true;
    this.cdr.detectChanges();

    // Cargar historial
    this.historialService.getHistorialByPaciente(pacienteId).subscribe({
      next: (response) => {
        if (response.exitoso) {
          this.historial = response.data;
          if (this.pacienteEncontrado) {
            this.pacienteEncontrado.HistorialId = this.historial?.id;
          }
          console.log('📋 Historial cargado:', this.historial);
        }
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar historial:', error);
        this.cdr.detectChanges();
      }
    });

    // Cargar atenciones del paciente
    this.atencionService.getByPaciente(pacienteId).subscribe({
      next: (response) => {
        this.loading = false;
        this.cdr.detectChanges();

        if (response.exitoso) {
          // ✅ Mapear atenciones
          this.atenciones = (response.data || []).map((item: any) => ({
            Id: item.id,
            CodigoAtencion: item.codigoAtencion,
            FechaInicio: item.fechaInicio,
            FechaCierre: item.fechaCierre,
            Estado: item.estado === 'Abierta' ? 1 :
              item.estado === 'Cerrada' ? 2 :
                item.estado === 'Anulada' ? 3 : 4,
            EstadoTexto: item.estado || 'Desconocido',
            DoctorNombre: item.doctorNombre || 'No asignado',
            ServicioNombre: item.servicioNombre || 'No especificado'
          }));

          console.log('📋 Atenciones cargadas:', this.atenciones);
        }
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.loading = false;
        console.error('Error al cargar atenciones:', error);
        this.cdr.detectChanges();
      }
    });
  }

  // ✅ Iniciar Atención Clínica
  iniciarAtencionClinica(): void {
    if (!this.pacienteEncontrado || !this.pacienteEncontrado.HistorialId) {
      this.errorMessage = 'No se encontró el historial clínico del paciente.';
      this.cdr.detectChanges();
      return;
    }

    const doctorId = this.pacienteEncontrado.DoctorId;
    const historialId = this.pacienteEncontrado.HistorialId;

    if (!doctorId) {
      this.errorMessage = 'El paciente no tiene un doctor asignado.';
      this.cdr.detectChanges();
      return;
    }

    this.creandoAtencion = true;
    this.mostrarOpcionesAtencion = false;
    this.cdr.detectChanges();

    const dto: RegistrarAtencionDto = {
      PacienteId: this.pacienteEncontrado.Id,
      DoctorId: doctorId,
      ServicioClinicoId: SERVICIO_CLINICO_ID,
      HistorialClinicoId: historialId,
      CostoFinal: COSTO_ATENCION,
      ObservacionesIniciales: null,
      AnamnesisHistoria: null,
      SomaticoVegetativo: null,
      EscalasAnimo: null,
      DesarrolloPsicosocial: null,
      EvaluacionCognitiva: null,
      DiagnosticoCierre: null
    };

    this.atencionService.crear(dto).subscribe({
      next: (response) => {
        this.creandoAtencion = false;
        this.cdr.detectChanges();

        if (response.exitoso) {
          const atencionId = response.data?.id;
          if (atencionId) {
            console.log('✅ Atención creada con ID:', atencionId);
            // ✅ Redirigir al formulario de evaluación
            this.router.navigate(['/atenciones/evaluacion', atencionId]);
          } else {
            this.errorMessage = 'No se pudo obtener el ID de la atención creada.';
          }
        } else {
          this.errorMessage = response.mensaje || 'Error al crear la atención';
        }
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.creandoAtencion = false;
        console.error('❌ Error al crear atención:', error);
        this.errorMessage = error.message || 'Error de conexión';
        this.cdr.detectChanges();
      }
    });
  }

  // ✅ Ver atención existente
  verAtencion(atencionId: string): void {
    this.router.navigate(['/atenciones/evaluacion', atencionId]);
  }

  // ✅ Toggle del menú desplegable
  toggleOpcionesAtencion(): void {
    this.mostrarOpcionesAtencion = !this.mostrarOpcionesAtencion;
    this.cdr.detectChanges();
  }

  limpiarBusqueda(): void {
    this.dniBusqueda = '';
    this.pacienteEncontrado = null;
    this.historial = null;
    this.atenciones = [];
    this.errorMessage = '';
    this.buscando = false;
    this.loading = false;
    this.mostrarOpcionesAtencion = false;
    this.cdr.detectChanges();
  }

  getEstadoColor(estado: string): string {
    const colores: Record<string, string> = {
      'Activo': 'bg-green-100 text-green-800',
      'Inactivo': 'bg-gray-100 text-gray-800',
      'Bloqueado': 'bg-red-100 text-red-800',
      'Fallecido': 'bg-gray-100 text-gray-800',
      'Eliminado': 'bg-red-100 text-red-800'
    };
    return colores[estado] || 'bg-gray-100 text-gray-800';
  }

  getEstadoAtencionColor(estado: number): string {
    const colores: Record<number, string> = {
      1: 'bg-blue-100 text-blue-800',   // Abierta
      2: 'bg-green-100 text-green-800', // Cerrada
      3: 'bg-red-100 text-red-800',     // Anulada
      4: 'bg-gray-100 text-gray-800'    // Eliminada
    };
    return colores[estado] || 'bg-gray-100 text-gray-800';
  }

  getEstadoAtencionTexto(estado: number): string {
    const textos: Record<number, string> = {
      1: 'Abierta',
      2: 'Cerrada',
      3: 'Anulada',
      4: 'Eliminada'
    };
    return textos[estado] || 'Desconocido';
  }

  formatearFecha(fecha: string): string {
    if (!fecha) return 'N/A';
    return new Date(fecha).toLocaleString('es-PE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
