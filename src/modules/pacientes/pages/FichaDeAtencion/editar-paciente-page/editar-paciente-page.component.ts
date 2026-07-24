// src/app/modules/atenciones/pages/editar-paciente-page-home/editar-paciente-page-home.component.ts
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { PacienteFormComponent } from '../paciente-form/paciente-form.component';
import {MainLayoutComponent} from '../../../../../app/modules/shared/layouts/main-layout/main-layout.component';
import {Paciente} from '../../../models/paciente.model';
import {PacienteService} from '../../../services/paciente.service';



@Component({
  selector: 'app-editar-paciente-page',
  standalone: true,
  imports: [CommonModule, RouterModule, PacienteFormComponent, MainLayoutComponent],
  templateUrl: './editar-paciente-page.component.html',
  styleUrls: ['./editar-paciente-page.component.css']
})
export class EditarPacientePageComponent implements OnInit {
  paciente: Paciente | null = null;
  loading = true;
  saving = false;
  errorMessage = '';
  pacienteId: string | null = null;
  pacienteCargado = false; // ✅ Bandera para controlar la carga

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly pacienteService: PacienteService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.pacienteId = this.route.snapshot.paramMap.get('id');
    console.log('📥 ID recibido:', this.pacienteId);
    if (this.pacienteId) {
      this.cargarPaciente(this.pacienteId);
    } else {
      this.errorMessage = 'ID de paciente no proporcionado';
      this.loading = false;
      this.pacienteCargado = true;
    }
  }

  cargarPaciente(id: string): void {
    this.loading = true;
    this.errorMessage = '';
    this.pacienteCargado = false;

    console.log('📥 Cargando paciente con ID:', id);

    this.pacienteService.getById(id).subscribe({
      next: (response) => {
        console.log('✅ Paciente cargado:', response);
        if (response.exitoso && response.data) {
          const data = response.data as any;

          // ✅ Mapear de camelCase (backend) a PascalCase (frontend)
          const pacienteMapeado = {
            Id: data.id,
            CodigoPaciente: data.codigoPaciente,
            DNI: data.dni,
            FechaAtencion: data.fechaAtencion,
            TieneInformante: data.tieneInformante,
            InformanteNombre: data.informanteNombre,
            InformanteParentesco: data.informanteParentesco,
            InformanteOcupacion: data.informanteOcupacion,
            InformanteEstadoCivil: data.informanteEstadoCivil,
            InformanteEdad: data.informanteEdad,
            InformanteCelular: data.informanteCelular,
            PrimeraAtencionPsicologia: data.primeraAtencionPsicologia,
            Nombres: data.nombres,
            Apellidos: data.apellidos,
            Genero: data.genero,
            EdadAnos: data.edadAnos,
            EdadMeses: data.edadMeses,
            Celular: data.celular,
            FechaNacimiento: data.fechaNacimiento,
            EstadoCivil: data.estadoCivil,
            LugarNacimiento: data.lugarNacimiento,
            Ocupacion: data.ocupacion,
            GradoInstruccion: data.gradoInstruccion,
            GradoSemestreCiclo: data.gradoSemestreCiclo,
            Carrera: data.carrera,
            Familiares: data.familiaresDirectos?.map((f: any) => ({
              Parentesco: f.parentesco,
              Nombres: f.nombres,
              Edad: f.edad,
              Ocupacion: f.ocupacion,
              VivenJuntos: f.vivenJuntos
            })),
            TieneMasHermanosHijos: data.tieneMasHermanosHijos,
            TieneMediosHermanosPadrastros: data.tieneMediosHermanosPadrastros,
            IntegrantesFamilia: data.integrantesFamilia,
            Religion: data.religion,
            PesoKg: data.pesoKg,
            TallaMetros: data.tallaMetros,
            IMC: data.imc,
            DoctorId: data.doctorId,
            OtrasEspecialidadesRequeridas: data.otrasEspecialidadesRequeridas,
            ConsultaAsuntosLegales: data.consultaAsuntosLegales,
            MotivoConsulta: data.motivoConsulta,
            RecepcionadoPorId: data.recepcionadoPorId,
            Estado: data.estado,
            UsuarioId: data.usuarioId,
            FechaRegistro: data.fechaRegistro
          };

          // ✅ Asignar el paciente
          this.paciente = pacienteMapeado;
          this.pacienteCargado = true;

          // ✅ FORZAR DETECCIÓN DE CAMBIOS
          this.cdr.detectChanges();

          console.log('📋 Paciente mapeado a PascalCase:', this.paciente);
          console.log('📋 ¿paciente.Id existe?', this.paciente.Id);
          console.log('📋 ¿paciente.Nombres existe?', this.paciente.Nombres);
        } else {
          this.errorMessage = response.mensaje || 'Paciente no encontrado';
          this.pacienteCargado = true;
        }
        this.loading = false;
        // ✅ Forzar detección de cambios después de poner loading en false
        this.cdr.detectChanges();
        console.log('🔄 loading establecido a false');
      },
      error: (error) => {
        console.error('❌ Error al cargar paciente:', error);
        this.errorMessage = error.message || 'Error de conexión';
        this.loading = false;
        this.pacienteCargado = true;
        this.cdr.detectChanges();
      }
    });
  }

  onSave(paciente: any): void {
    if (!this.pacienteId) return;

    this.saving = true;
    this.errorMessage = '';

    console.log('📝 Actualizando paciente:', paciente);

    this.pacienteService.update(this.pacienteId, paciente).subscribe({
      next: (response) => {
        this.saving = false;
        console.log('✅ Paciente actualizado:', response);
        if (response.exitoso) {
          this.router.navigate(['/pacientes']);
        } else {
          this.errorMessage = response.mensaje || 'Error al actualizar';
        }
      },
      error: (error) => {
        this.saving = false;
        console.error('❌ Error al actualizar:', error);
        this.errorMessage = error.message || 'Error de conexión';
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/pacientes']);
  }
}
