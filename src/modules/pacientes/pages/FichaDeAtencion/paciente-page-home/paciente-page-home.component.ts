// src/app/modules/atenciones/pages/paciente-page-home/paciente-page-home.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { switchMap, map, catchError, startWith } from 'rxjs/operators';
import { PacienteService } from '../../../services/paciente.service';
import { Paciente } from '../../../models/paciente.model';
import {MainLayoutComponent} from '../../../../../app/modules/shared/layouts/main-layout/main-layout.component';


@Component({
  selector: 'app-paciente-page-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, MainLayoutComponent],
  templateUrl: './paciente-page-home.component.html',
  styleUrls: ['./paciente-page-home.component.css']
})
export class PacientePageHomeComponent implements OnInit {
  // ✅ BehaviorSubject para manejar la paginación y búsqueda

  today: Date = new Date();

  private readonly paramsSubject = new BehaviorSubject<{
    page: number;
    limit: number;
    search: string;
  }>({
    page: 1,
    limit: 10,
    search: ''
  });

  // ✅ Observable que se actualiza automáticamente cuando cambian los parámetros
  pacientesData$: Observable<{
    items: Paciente[];
    totalItems: number;
    totalPages: number;
    loading: boolean;
    error: string | null;
  }> = this.paramsSubject.pipe(
    switchMap((params) => {
      return this.pacienteService
        .getAll({
          page: params.page,
          limit: params.limit,
          search: params.search || undefined
        })
        .pipe(
          map((response) => {
            console.log('✅ Respuesta del backend:', response);

            if (response.exitoso) {
              let rawItems: any[] = [];
              let totalItems = 0;

              // Manejar diferentes estructuras de datos
              if (Array.isArray(response.data)) {
                rawItems = response.data;
                totalItems = rawItems.length;
              } else if (response.data && response.data.items) {
                rawItems = response.data.items;
                totalItems = response.data.totalCount || rawItems.length;
              } else if (response.data) {
                rawItems = [response.data];
                totalItems = 1;
              }

              // ✅ MAPEAR de camelCase (backend) a PascalCase (frontend)
              const items: Paciente[] = rawItems.map((item: any) => ({
                Id: item.id,
                CodigoPaciente: item.codigoPaciente,
                DNI: item.dni,
                FechaAtencion: item.fechaAtencion,
                TieneInformante: item.tieneInformante,
                InformanteNombre: item.informanteNombre,
                InformanteParentesco: item.informanteParentesco,
                InformanteOcupacion: item.informanteOcupacion,
                InformanteEstadoCivil: item.informanteEstadoCivil,
                InformanteEdad: item.informanteEdad,
                InformanteCelular: item.informanteCelular,
                PrimeraAtencionPsicologia: item.primeraAtencionPsicologia,
                Nombres: item.nombres,
                Apellidos: item.apellidos,
                Genero: item.genero,
                EdadAnos: item.edadAnos,
                EdadMeses: item.edadMeses,
                Celular: item.celular,
                FechaNacimiento: item.fechaNacimiento,
                EstadoCivil: item.estadoCivil,
                LugarNacimiento: item.lugarNacimiento,
                Ocupacion: item.ocupacion,
                GradoInstruccion: item.gradoInstruccion,
                GradoSemestreCiclo: item.gradoSemestreCiclo,
                Carrera: item.carrera,
                Familiares: item.familiaresDirectos?.map((f: any) => ({
                  Parentesco: f.parentesco,
                  Nombres: f.nombres,
                  Edad: f.edad,
                  Ocupacion: f.ocupacion,
                  VivenJuntos: f.vivenJuntos
                })),
                TieneMasHermanosHijos: item.tieneMasHermanosHijos,
                TieneMediosHermanosPadrastros: item.tieneMediosHermanosPadrastros,
                IntegrantesFamilia: item.integrantesFamilia,
                Religion: item.religion,
                PesoKg: item.pesoKg,
                TallaMetros: item.tallaMetros,
                IMC: item.imc,
                DoctorId: item.doctorId,
                OtrasEspecialidadesRequeridas: item.otrasEspecialidadesRequeridas,
                ConsultaAsuntosLegales: item.consultaAsuntosLegales,
                MotivoConsulta: item.motivoConsulta,
                RecepcionadoPorId: item.recepcionadoPorId,
                Estado: item.estado,
                UsuarioId: item.usuarioId,
                FechaRegistro: item.fechaRegistro
              }));

              const totalPages = Math.ceil(totalItems / params.limit) || 1;

              console.log('📋 Items mapeados a PascalCase:', items);

              return {
                items: items,
                totalItems: totalItems,
                totalPages: totalPages,
                loading: false,
                error: null
              };
            } else {
              return {
                items: [],
                totalItems: 0,
                totalPages: 0,
                loading: false,
                error: response.mensaje || 'Error al cargar pacientes'
              };
            }
          }),
          catchError((error) => {
            console.error('❌ Error en la petición:', error);
            return of({
              items: [],
              totalItems: 0,
              totalPages: 0,
              loading: false,
              error: error.message || 'Error de conexión'
            });
          }),
          startWith({
            items: [],
            totalItems: 0,
            totalPages: 0,
            loading: true,
            error: null
          })
        );
    })
  );

  // ✅ Variables para el template
  page = 1;
  limit = 10;
  searchTerm = '';
  Math = Math;

  constructor(
    private readonly pacienteService: PacienteService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    console.log('🔄 PacientePageHomeComponent inicializado');
  }

  // ✅ Método para buscar
  buscar(): void {
    console.log('🔍 Buscando:', this.searchTerm);
    this.page = 1;
    this.actualizarParams();
  }

  // ✅ Método para cambiar de página
  cambiarPagina(pagina: number): void {
    if (pagina < 1) return;
    this.page = pagina;
    this.actualizarParams();
  }

  // ✅ Actualizar los parámetros
  private actualizarParams(): void {
    this.paramsSubject.next({
      page: this.page,
      limit: this.limit,
      search: this.searchTerm
    });
  }

  // ✅ Navegación
  irANuevo(): void {
    this.router.navigate(['/pacientes/nuevo']);
  }

  irAEditar(id: string): void {
    this.router.navigate(['/pacientes/editar', id]);
  }

  verHistorial(pacienteId: string): void {
    this.router.navigate(['/historial/paciente', pacienteId]);
  }

  // ✅ Eliminar paciente
  eliminarPaciente(id: string): void {
    if (confirm('¿Está seguro de eliminar este paciente?')) {
      this.pacienteService.delete(id).subscribe({
        next: (response) => {
          if (response.exitoso) {
            this.actualizarParams();
          } else {
            console.error('Error al eliminar:', response.mensaje);
          }
        },
        error: (error) => {
          console.error('Error al eliminar:', error);
        }
      });
    }
  }
}
