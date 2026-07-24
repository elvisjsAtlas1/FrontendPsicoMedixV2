import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HistorialService } from '../../services/historial.service';
import { PacienteService } from '../../../pacientes/services/paciente.service';
import { Paciente } from '../../../pacientes/models/paciente.model';
import { MainLayoutComponent } from '../../../../app/modules/shared/layouts/main-layout/main-layout.component';
// ✅ Ruta corregida (sin espacios)
import { AtencionService } from '../../../atenciones/EvaluacionPsicologicaClinica/services/atencion.service';
import {RegistrarAtencionDto} from '../../../atenciones/EvaluacionPsicologicaClinica/models/dto/registrar-atencion.dto';
import {Atencion} from '../../../atenciones/EvaluacionPsicologicaClinica/models/atencion.model';
import {EstadoAtencion} from '../../../atenciones/EvaluacionPsicologicaClinica/models/enums.model';


// ✅ Constantes fuera de la clase
const SERVICIO_CLINICO_ID = '4423a3cb-2222-4d63-b37b-2902d24581dc'; // Evaluación Psicológica Completa
const COSTO_ATENCION = 120;

@Component({
  selector: 'app-historial-clinico-page',
  standalone: true,
  imports: [CommonModule, RouterModule, MainLayoutComponent],
  templateUrl: './historial-clinico-page.component.html',
  styleUrls: ['./historial-clinico-page.component.css']
})
export class HistorialClinicoPageComponent implements OnInit {
  pacienteId: string | null = null;
  paciente: Paciente | null = null;
  historial: any = null;
  loading = true;
  errorMessage = '';
  Math = Math;

  tieneInformante = false;
  informanteData: any = null;
  familiares: any[] = [];

  atenciones: Atencion[] = [];
  porcentajeEvaluacion = 0;

  atencionActivaId: string | null = null;  // ✅ Nuevo: guarda el ID de la atención activa
  atencionCerradaId: string | null = null; // ✅ Nuevo: guarda el ID de la atención más reciente cerrada


  fichas = [
    {
      id: 'ficha-1',
      nombre: 'Atención en Salud Mental',
      porcentaje: 100,
      completado: true,
      fechaRegistro: null,
      ruta: '/pacientes/editar',
      color: 'indigo'
    },
    {
      id: 'ficha-2',
      nombre: 'Evaluación Psicológica Clínica',
      porcentaje: 0,
      completado: false,
      fechaRegistro: null,
      ruta: '/atenciones/evaluacion',
      color: 'emerald'
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private historialService: HistorialService,
    private pacienteService: PacienteService,
    private atencionService: AtencionService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.pacienteId = this.route.snapshot.paramMap.get('id');
    if (this.pacienteId) {
      this.cargarDatos(this.pacienteId);
    } else {
      this.loading = false;
      this.errorMessage = 'ID de paciente no proporcionado';
      this.cdr.detectChanges();
    }
  }

  cargarDatos(pacienteId: string): void {
    this.loading = true;
    console.log('📥 Cargando datos del paciente:', pacienteId);

    this.pacienteService.getById(pacienteId).subscribe({
      next: (response) => {
        console.log('📋 Respuesta de getById:', response);
        if (response.exitoso && response.data) {
          const data = response.data as any;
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

          this.paciente = pacienteMapeado;
          console.log('📋 Paciente mapeado:', this.paciente);

          this.tieneInformante = this.paciente.TieneInformante || false;
          if (this.tieneInformante) {
            this.informanteData = {
              nombre: this.paciente.InformanteNombre,
              parentesco: this.paciente.InformanteParentesco,
              ocupacion: this.paciente.InformanteOcupacion,
              estadoCivil: this.paciente.InformanteEstadoCivil,
              edad: this.paciente.InformanteEdad,
              celular: this.paciente.InformanteCelular
            };
          }

          if (this.paciente.Familiares && this.paciente.Familiares.length > 0) {
            this.familiares = this.paciente.Familiares;
          }

          this.cdr.detectChanges();
        } else {
          console.error('❌ Error: No se pudo obtener el paciente');
          this.errorMessage = response.mensaje || 'Error al cargar paciente';
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('❌ Error al cargar paciente:', error);
        this.errorMessage = error.message || 'Error de conexión';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });

    this.historialService.getHistorialByPaciente(pacienteId).subscribe({
      next: (response) => {
        console.log('📋 Historial cargado:', response);
        if (response.exitoso) {
          this.historial = response.data;
        } else {
          this.errorMessage = response.mensaje || 'Error al cargar historial';
        }
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('❌ Error al cargar historial:', error);
        this.errorMessage = error.message || 'Error de conexión';
        this.cdr.detectChanges();
      }
    });

    this.atencionService.getByPaciente(pacienteId).subscribe({
      next: (response) => {
        console.log('📋 RESPONDIO getByPaciente:', response);

        if (response.exitoso) {
          // ✅ Función para mapear camelCase a PascalCase
          const mapearModulo = (modulo: any) => {
            if (!modulo) return null;
            const nuevoModulo: any = {};
            Object.keys(modulo).forEach(key => {
              const newKey = key.charAt(0).toUpperCase() + key.slice(1);
              nuevoModulo[newKey] = modulo[key];
            });
            return nuevoModulo;
          };

          // ✅ MAPEAR las atenciones
          this.atenciones = (response.data || []).map((item: any) => ({
            Id: item.id,
            CodigoAtencion: item.codigoAtencion,
            PacienteId: item.pacienteId,
            PacienteNombre: item.pacienteNombre,
            DoctorId: item.doctorId,
            DoctorNombre: item.doctorNombre,
            ServicioClinicoId: item.servicioClinicoId,
            ServicioNombre: item.servicioNombre,
            CitaId: item.citaId,
            HistorialClinicoId: item.historialClinicoId,
            FechaInicio: item.fechaInicio,
            FechaCierre: item.fechaCierre,
            Estado: item.estado === 'Abierta' ? 1 :
              item.estado === 'Cerrada' ? 2 :
                item.estado === 'Anulada' ? 3 : 4,
            ObservacionesIniciales: item.observacionesIniciales,
            CostoFinal: item.costoFinal,
            MontoPagado: item.montoPagado,
            SaldoPendiente: item.saldoPendiente,
            // ✅ Mapear módulos
            AnamnesisHistoria: mapearModulo(item.anamnesisHistoria),
            SomaticoVegetativo: mapearModulo(item.somaticoVegetativo),
            EscalasAnimo: mapearModulo(item.escalasAnimo),
            DesarrolloPsicosocial: mapearModulo(item.desarrolloPsicosocial),
            EvaluacionCognitiva: mapearModulo(item.evaluacionCognitiva),
            DiagnosticoCierre: mapearModulo(item.diagnosticoCierre)
          }));

          console.log('📋 Cantidad de atenciones:', this.atenciones.length);
          console.log('📋 Primera atención mapeada:', this.atenciones[0]);

          this.calcularPorcentajeEvaluacion();
        }
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('❌ Error en getByPaciente:', error);
      }
    });

  }

  calcularPorcentajeEvaluacion(): void {
    console.log('📊 calcularPorcentajeEvaluacion - INICIO');

    if (!this.atenciones || this.atenciones.length === 0) {
      this.porcentajeEvaluacion = 0;
      this.fichas[1].porcentaje = 0;
      this.fichas[1].completado = false;
      return;
    }

    // Buscar atención activa (abierta) primero
    let atencion = this.atenciones.find(a => a.Estado === 1);
    if (!atencion) {
      atencion = this.atenciones[this.atenciones.length - 1];
    }

    if (!atencion) {
      this.porcentajeEvaluacion = 0;
      this.fichas[1].porcentaje = 0;
      this.fichas[1].completado = false;
      return;
    }

    // ✅ Guardar el ID
    if (atencion.Estado === 1) {
      this.atencionActivaId = atencion.Id!;
    } else {
      this.atencionCerradaId = atencion.Id!;
    }

    // ✅ Calcular porcentaje basado en campos llenos de cada módulo
    let totalCampos = 0;
    let camposLlenos = 0;

    // ✅ Función para contar campos de texto no vacíos
    const contarCampos = (obj: any): { total: number; llenos: number } => {
      if (!obj || typeof obj !== 'object') return { total: 0, llenos: 0 };

      let total = 0;
      let llenos = 0;

      Object.keys(obj).forEach(key => {
        // Ignorar propiedades internas
        if (key === 'Id' || key === 'AtencionId') return;

        const value = obj[key];
        total++;

        // Considerar lleno si tiene valor (no null, undefined, string vacío)
        if (value !== null && value !== undefined && value !== '') {
          llenos++;
        }
      });

      return { total, llenos };
    };

    // ✅ Contar campos en cada módulo
    const modulos = [
      atencion.AnamnesisHistoria,
      atencion.SomaticoVegetativo,
      atencion.EscalasAnimo,
      atencion.DesarrolloPsicosocial,
      atencion.EvaluacionCognitiva,
      atencion.DiagnosticoCierre
    ];

    modulos.forEach(modulo => {
      if (modulo) {
        const resultado = contarCampos(modulo);
        totalCampos += resultado.total;
        camposLlenos += resultado.llenos;
      }
    });

    // ✅ Calcular porcentaje (si no hay campos, 0%)
    this.porcentajeEvaluacion = totalCampos > 0 ? Math.round((camposLlenos / totalCampos) * 100) : 0;

    this.fichas[1].porcentaje = this.porcentajeEvaluacion;
    this.fichas[1].completado = this.porcentajeEvaluacion === 100;

    console.log('📊 Total campos:', totalCampos);
    console.log('📊 Campos llenos:', camposLlenos);
    console.log('📊 Porcentaje de evaluación:', this.porcentajeEvaluacion);
    this.cdr.detectChanges();
  }

  getDoctorNombre(): string {
    if (this.paciente && (this.paciente as any).doctorNombre) {
      return (this.paciente as any).doctorNombre;
    }
    return 'No asignado';
  }

  getRecepcionadoPorNombre(): string {
    if (this.paciente && (this.paciente as any).recepcionadoPorNombre) {
      return (this.paciente as any).recepcionadoPorNombre;
    }
    return 'No registrado';
  }

  verFichaAtencionSaludMental(): void {
    if (this.pacienteId) {
      this.router.navigate(['/pacientes/editar', this.pacienteId]);
    }
  }

  verFichaEvaluacion(): void {
    console.log('🔍 verFichaEvaluacion - INICIO');
    console.log('🔍 pacienteId:', this.pacienteId);
    console.log('🔍 atenciones:', this.atenciones);

    if (!this.pacienteId) {
      this.errorMessage = 'No se pudo identificar al paciente.';
      console.warn('⚠️ No hay pacienteId');
      return;
    }

    let atencionId = null;

    // ✅ Buscar una atención abierta (Estado = 1)
    if (this.atenciones && this.atenciones.length > 0) {
      const atencionAbierta = this.atenciones.find(a => a.Estado === 1);
      if (atencionAbierta) {
        atencionId = atencionAbierta.Id!;
        console.log('🔍 Encontrada atención ABIERTA:', atencionId);
      } else {
        // Si no hay abierta, usar la última (más reciente)
        const ultimaAtencion = this.atenciones[this.atenciones.length - 1];
        if (ultimaAtencion && ultimaAtencion.Id) {
          atencionId = ultimaAtencion.Id;
          console.log('🔍 Usando la última atención disponible:', atencionId);
        }
      }
    }

    if (atencionId) {
      console.log('✅ Redirigiendo a evaluación con ID:', atencionId);
      this.router.navigate(['/atenciones/evaluacion', atencionId]);
    } else {
      this.errorMessage = 'No se encontró una atención para este paciente.';
      console.warn('⚠️ No hay atención disponible');
    }
  }

  // ✅ Método iniciarAtencionClinica() usando las constantes declaradas fuera de la clase
  iniciarAtencionClinica(): void {
    if (!this.pacienteId || !this.paciente) {
      this.errorMessage = 'No se pudo identificar al paciente.';
      return;
    }

    const doctorId = this.paciente.DoctorId;
    const historialId = this.historial?.id;

    if (!doctorId) {
      this.errorMessage = 'El paciente no tiene un doctor asignado.';
      return;
    }

    if (!historialId) {
      this.errorMessage = 'No se encontró el historial clínico del paciente.';
      return;
    }

    const dto: RegistrarAtencionDto = {
      PacienteId: this.pacienteId,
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

    console.log('📤 Enviando DTO al backend:', dto);

    this.atencionService.crear(dto).subscribe({
      next: (response) => {
        console.log('📦 Respuesta COMPLETA del backend:', response);
        if (response.exitoso) {
          console.log('📦 response.data:', response.data);

          // ✅ CORREGIDO: Usar directamente response.data.id
          const atencionId = response.data?.id;

          console.log('✅ Atención creada con ID:', atencionId);

          if (atencionId) {
            this.router.navigate(['/atenciones/evaluacion', atencionId]);
          } else {
            this.errorMessage = 'No se pudo obtener el ID de la atención creada.';
          }
        } else {
          this.errorMessage = response.mensaje || 'Error al crear la atención';
        }
      },
      error: (error) => {
        console.error('❌ Error al crear atención:', error);
        this.errorMessage = error.message || 'Error de conexión';
      }
    });
  }


  volverAPacientes(): void {
    this.router.navigate(['/pacientes']);
  }

  getColorClasses(color: string): string {
    const colors: Record<string, string> = {
      indigo: 'bg-indigo-100 text-indigo-600',
      emerald: 'bg-emerald-100 text-emerald-600',
      blue: 'bg-blue-100 text-blue-600',
      purple: 'bg-purple-100 text-purple-600'
    };
    return colors[color] || colors['indigo'];
  }

  getBadgeColorClasses(color: string): string {
    const colors: Record<string, string> = {
      indigo: 'bg-indigo-100 text-indigo-800',
      emerald: 'bg-emerald-100 text-emerald-800',
      blue: 'bg-blue-100 text-blue-800',
      purple: 'bg-purple-100 text-purple-800'
    };
    return colors[color] || colors['indigo'];
  }
}
