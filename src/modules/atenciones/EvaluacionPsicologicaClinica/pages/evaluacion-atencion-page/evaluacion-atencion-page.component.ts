import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AtencionService } from '../../services/atencion.service';
import { PsicoFormularioService } from '../../services/psico-formulario.service';

import { Atencion } from '../../models/atencion.model';
import { EstadoAtencion } from '../../models/enums.model';
import {MainLayoutComponent} from '../../../../../app/modules/shared/layouts/main-layout/main-layout.component';
import {RegistrarAtencionDto} from '../../models/dto/registrar-atencion.dto';
import {CerrarAtencionDto} from '../../models/dto/cerrar-atencion.dto';

import Swal from 'sweetalert2';

@Component({
  selector: 'app-evaluacion-atencion-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, MainLayoutComponent],
  templateUrl: './evaluacion-atencion-page.component.html',
  styleUrls: ['./evaluacion-atencion-page.component.css']
})
export class EvaluacionAtencionPageComponent implements OnInit {
  atencionId: string | null = null;
  atencion: Atencion | null = null;
  loading = true;
  saving = false;
  errorMessage = '';
  successMessage = '';

  form!: FormGroup;

  tabs = [
    { id: 'somatico', label: '1-4. Somático' },
    { id: 'anamnesis', label: '5-6. Anamnesis' },
    { id: 'escalas', label: '7. Estado de Ánimo' },
    { id: 'desarrollo', label: '8-10. Psicosocial' },
    { id: 'cognitiva', label: '11-13. Cognitiva' },
    { id: 'diagnostico', label: '14-16. Diagnóstico' }
  ];
  tabActiva = 'somatico'; // Para que inicie en el punto 1

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private atencionService: AtencionService,
    private psicoFormularioService: PsicoFormularioService,
    private cdr: ChangeDetectorRef,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.atencionId = this.route.snapshot.paramMap.get('id');
    console.log('📥 ID de atención recibido:', this.atencionId);
    if (this.atencionId) {
      this.cargarAtencion(this.atencionId);
    } else {
      this.errorMessage = 'ID de atención no proporcionado';
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  cargarAtencion(atencionId: string): void {
    this.loading = true;
    console.log('📥 Cargando atención con ID:', atencionId);

    this.atencionService.getById(atencionId).subscribe({
      next: (response) => {
        console.log('📋 Respuesta de getById:', response);
        this.loading = false;

        if (response.exitoso && response.data) {
          const data = response.data as any;

          // ✅ Función auxiliar para mapear camelCase a PascalCase
          const mapearModulo = (modulo: any) => {
            if (!modulo) return null;
            const nuevoModulo: any = {};
            Object.keys(modulo).forEach(key => {
              // Convertir la primera letra a mayúscula
              const newKey = key.charAt(0).toUpperCase() + key.slice(1);
              nuevoModulo[newKey] = modulo[key];
            });
            return nuevoModulo;
          };

          // ✅ MAPEAR correctamente todos los datos
          this.atencion = {
            Id: data.id,
            CodigoAtencion: data.codigoAtencion,
            PacienteId: data.pacienteId,
            PacienteNombre: data.pacienteNombre,
            DoctorId: data.doctorId,
            DoctorNombre: data.doctorNombre,
            ServicioClinicoId: data.servicioClinicoId,
            ServicioNombre: data.servicioNombre,
            CitaId: data.citaId,
            HistorialClinicoId: data.historialClinicoId,
            FechaInicio: data.fechaInicio,
            FechaCierre: data.fechaCierre,
            Estado: data.estado === 'Abierta' ? 1 : 2,
            ObservacionesIniciales: data.observacionesIniciales,
            CostoFinal: data.costoFinal,
            MontoPagado: data.montoPagado,
            SaldoPendiente: data.saldoPendiente,
            // ✅ Mapear módulos de camelCase a PascalCase
            AnamnesisHistoria: mapearModulo(data.anamnesisHistoria),
            SomaticoVegetativo: mapearModulo(data.somaticoVegetativo),
            EscalasAnimo: mapearModulo(data.escalasAnimo),
            DesarrolloPsicosocial: mapearModulo(data.desarrolloPsicosocial),
            EvaluacionCognitiva: mapearModulo(data.evaluacionCognitiva),
            DiagnosticoCierre: mapearModulo(data.diagnosticoCierre)
          };

          console.log('📋 Atención mapeada (con módulos en PascalCase):', this.atencion);
          console.log('📋 AnamnesisHistoria mapeada:', this.atencion.AnamnesisHistoria);
          this.inicializarFormulario();
          this.cdr.detectChanges();
        } else {
          this.errorMessage = response.mensaje || 'Error al cargar atención';
          this.cdr.detectChanges();
        }
      },
      error: (error) => {
        this.loading = false;
        console.error('❌ Error al cargar atención:', error);
        this.errorMessage = error.message || 'Error de conexión';
        this.cdr.detectChanges();
      }
    });
  }

  // 1. Nueva alerta para Guardar Progreso
  confirmarGuardar() {
    Swal.fire({
      title: '¿Guardar progreso?',
      text: 'Podrás continuar editando la evaluación más tarde.',
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#0B4371', // Azul oscuro del diseño
      cancelButtonColor: '#94a3b8',  // Gris slate
      confirmButtonText: 'Sí, guardar',
      cancelButtonText: 'Cancelar',
      customClass: {
        popup: 'rounded-3xl' // Esto es lo que le da el borde redondeado al estilo de tus tarjetas
      }
    }).then((result) => {
      if (result.isConfirmed) {
        // Aquí llamas a tu función original
        this.guardarProgreso();
      }
    });
  }

  // 2. Nueva alerta para Cerrar Atención
  confirmarCerrar() {
    Swal.fire({
      title: '¿Cerrar Atención Clínica?',
      text: 'Una vez cerrada, no podrás modificar esta evaluación. ¿Estás seguro?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#059669', // Esmeralda para acción de cerrar/finalizar
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Sí, cerrar atención',
      cancelButtonText: 'Cancelar',
      customClass: {
        popup: 'rounded-3xl'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        // Aquí llamas a tu función original
        this.cerrarAtencion();
      }
    });
  }


  inicializarFormulario(): void {
    const a = this.atencion;
    console.log('📋 Inicializando formulario con datos:', a);

    this.form = this.fb.group({
      ObservacionesIniciales: [a?.ObservacionesIniciales || ''], // ✅ AGREGAR ESTA LÍNEA
      // ============================================================
      // SECCIÓN 1: ANAMNESIS E HISTORIA
      // ============================================================
      AnamnesisHistoria: this.fb.group({
        SustanciasNotasGenerales: [a?.AnamnesisHistoria?.SustanciasNotasGenerales || ''],
        SustanciasLegales: [a?.AnamnesisHistoria?.SustanciasLegales || ''],
        ConsumoOH: [a?.AnamnesisHistoria?.ConsumoOH || ''],
        CigarrillosVape: [a?.AnamnesisHistoria?.CigarrillosVape || ''],
        SustanciasNoLegales: [a?.AnamnesisHistoria?.SustanciasNoLegales || ''],
        Medicamentos: [a?.AnamnesisHistoria?.Medicamentos || ''],
        Suplementos: [a?.AnamnesisHistoria?.Suplementos || ''],
        EnfermedadesAccidentesNotasGenerales: [a?.AnamnesisHistoria?.EnfermedadesAccidentesNotasGenerales || ''],
        Enfermedades: [a?.AnamnesisHistoria?.Enfermedades || ''],
        Accidentes: [a?.AnamnesisHistoria?.Accidentes || ''],
        Cirugias: [a?.AnamnesisHistoria?.Cirugias || ''],
        Hospitalizacion: [a?.AnamnesisHistoria?.Hospitalizacion || ''],
        FamiliaresAntecedentesRelacionados: [a?.AnamnesisHistoria?.FamiliaresAntecedentesRelacionados || '']
      }),

      // ============================================================
      // SECCIÓN 2: SOMÁTICO VEGETATIVO
      // ============================================================
      SomaticoVegetativo: this.fb.group({
        // Sueño
        SuenoNotasGenerales: [a?.SomaticoVegetativo?.SuenoNotasGenerales || ''],
        SuenoDuracionInicio: [a?.SomaticoVegetativo?.SuenoDuracionInicio || ''],
        SuenoDuracionFin: [a?.SomaticoVegetativo?.SuenoDuracionFin || ''],
        Ensonaciones: [a?.SomaticoVegetativo?.Ensonaciones || ''],
        Pesadillas: [a?.SomaticoVegetativo?.Pesadillas || ''],
        ApneaSueno: [a?.SomaticoVegetativo?.ApneaSueno || ''],
        Sobresaltos: [a?.SomaticoVegetativo?.Sobresaltos || ''],
        ParalisisSueno: [a?.SomaticoVegetativo?.ParalisisSueno || ''],
        SuenoOtros: [a?.SomaticoVegetativo?.SuenoOtros || ''],
        // Alimentación
        AlimentacionNotasGenerales: [a?.SomaticoVegetativo?.AlimentacionNotasGenerales || ''],
        Peso: [a?.SomaticoVegetativo?.Peso || ''],
        AspectoFisicoActividadFisica: [a?.SomaticoVegetativo?.AspectoFisicoActividadFisica || ''],
        Apetito: [a?.SomaticoVegetativo?.Apetito || ''],
        AntecedentesAlteracionesClinicas: [a?.SomaticoVegetativo?.AntecedentesAlteracionesClinicas || ''],
        // Somatizaciones
        SomatizacionesNotasGenerales: [a?.SomaticoVegetativo?.SomatizacionesNotasGenerales || ''],
        Cefalea: [a?.SomaticoVegetativo?.Cefalea || ''],
        Adormecimientos: [a?.SomaticoVegetativo?.Adormecimientos || ''],
        Sudoracion: [a?.SomaticoVegetativo?.Sudoracion || ''],
        Rubefaccion: [a?.SomaticoVegetativo?.Rubefaccion || ''],
        SomatizacionesOtros: [a?.SomaticoVegetativo?.SomatizacionesOtros || ''],
        // Signos Vitales
        SignosVitalesNotasGenerales: [a?.SomaticoVegetativo?.SignosVitalesNotasGenerales || ''],
        SaturacionOxigeno: [a?.SomaticoVegetativo?.SaturacionOxigeno || null],
        ReflejoPupilar: [a?.SomaticoVegetativo?.ReflejoPupilar || ''],
        FrecuenciaCardiaca: [a?.SomaticoVegetativo?.FrecuenciaCardiaca || null],
        SignosVitalesOtros: [a?.SomaticoVegetativo?.SignosVitalesOtros || '']
      }),

      // ============================================================
      // SECCIÓN 3: ESCALAS DE ÁNIMO
      // ============================================================
      EscalasAnimo: this.fb.group({
        EscalaIrritabilidad: [a?.EscalasAnimo?.EscalaIrritabilidad || null],
        EscalaTristeza: [a?.EscalasAnimo?.EscalaTristeza || null],
        EscalaAnsiedad: [a?.EscalasAnimo?.EscalaAnsiedad || null],
        EscalaPreocupacion: [a?.EscalasAnimo?.EscalaPreocupacion || null],
        EscalaImpulsividad: [a?.EscalasAnimo?.EscalaImpulsividad || null],
        EscalaEstres: [a?.EscalasAnimo?.EscalaEstres || null],
        EscalaFatiga: [a?.EscalasAnimo?.EscalaFatiga || null],
        EscalaDesmotivacion: [a?.EscalasAnimo?.EscalaDesmotivacion || null]
      }),

      // ============================================================
      // SECCIÓN 4: DESARROLLO PSICOSOCIAL
      // ============================================================
      DesarrolloPsicosocial: this.fb.group({
        AutoestimaAutocuidado: [a?.DesarrolloPsicosocial?.AutoestimaAutocuidado || ''],
        AcademicoLaboral: [a?.DesarrolloPsicosocial?.AcademicoLaboral || ''],
        SocializacionFamilia: [a?.DesarrolloPsicosocial?.SocializacionFamilia || ''],
        PersonalidadAutoexpresion: [a?.DesarrolloPsicosocial?.PersonalidadAutoexpresion || '']
      }),

      // ============================================================
      // SECCIÓN 5: EVALUACIÓN COGNITIVA
      // ============================================================
      EvaluacionCognitiva: this.fb.group({
        // Triada de Beck
        BeckPersonal: [a?.EvaluacionCognitiva?.BeckPersonal || ''],
        BeckMundoExterior: [a?.EvaluacionCognitiva?.BeckMundoExterior || ''],
        BeckFuturo: [a?.EvaluacionCognitiva?.BeckFuturo || ''],
        BeckAutolesiones: [a?.EvaluacionCognitiva?.BeckAutolesiones || ''],
        BeckAutolisis: [a?.EvaluacionCognitiva?.BeckAutolisis || ''],
        BeckOtros: [a?.EvaluacionCognitiva?.BeckOtros || ''],
        // Funciones Cognitivas
        FcPensamiento: [a?.EvaluacionCognitiva?.FcPensamiento || ''],
        FcAtencion: [a?.EvaluacionCognitiva?.FcAtencion || ''],
        FcConcentracion: [a?.EvaluacionCognitiva?.FcConcentracion || ''],
        FcLenguaje: [a?.EvaluacionCognitiva?.FcLenguaje || ''],
        FcPercepcion: [a?.EvaluacionCognitiva?.FcPercepcion || ''],
        FcJuicio: [a?.EvaluacionCognitiva?.FcJuicio || ''],
        FcAbstraccion: [a?.EvaluacionCognitiva?.FcAbstraccion || ''],
        FcAprendizaje: [a?.EvaluacionCognitiva?.FcAprendizaje || ''],
        FcMemoria: [a?.EvaluacionCognitiva?.FcMemoria || ''],
        FcMotivacion: [a?.EvaluacionCognitiva?.FcMotivacion || ''],
        FcEmocion: [a?.EvaluacionCognitiva?.FcEmocion || ''],
        FcCalculo: [a?.EvaluacionCognitiva?.FcCalculo || ''],
        FcCoordinacionMotoraFina: [a?.EvaluacionCognitiva?.FcCoordinacionMotoraFina || ''],
        FcCoordinacionMotoraGruesa: [a?.EvaluacionCognitiva?.FcCoordinacionMotoraGruesa || '']
      }),

      // ============================================================
      // SECCIÓN 6: DIAGNÓSTICO Y CIERRE
      // ============================================================
      DiagnosticoCierre: this.fb.group({
        DiagnosticoDiferencial1: [a?.DiagnosticoCierre?.DiagnosticoDiferencial1 || ''],
        DiagnosticoDiferencial2: [a?.DiagnosticoCierre?.DiagnosticoDiferencial2 || ''],
        DiagnosticoDiferencial3: [a?.DiagnosticoCierre?.DiagnosticoDiferencial3 || ''],
        ImpresionDiagnostica: [a?.DiagnosticoCierre?.ImpresionDiagnostica || ''],
        Recomendaciones: [a?.DiagnosticoCierre?.Recomendaciones || '']
      })
    });

    // ✅ Verificar que los datos se cargaron correctamente
    console.log('📋 Formulario inicializado con valores:', this.form.value);
    this.cdr.detectChanges();
  }

  cambiarTab(tabId: string): void {
    this.tabActiva = tabId;
    this.cdr.detectChanges();
  }

  // ✅ CORREGIDO: Enviar objetos vacíos en lugar de null
  guardarProgreso(): void {
    if (!this.atencionId) return;

    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';

    const formValue = this.form.getRawValue();
    console.log('📋 Datos del formulario a guardar:', formValue);

    const dto: RegistrarAtencionDto = {
      PacienteId: this.atencion!.PacienteId,
      DoctorId: this.atencion!.DoctorId,
      ServicioClinicoId: this.atencion!.ServicioClinicoId,
      HistorialClinicoId: this.atencion!.HistorialClinicoId || null,
      CostoFinal: this.atencion!.CostoFinal || 0,
      ObservacionesIniciales: this.atencion!.ObservacionesIniciales || null,

      // ✅ Enviar todos los datos del formulario
      AnamnesisHistoria: formValue.AnamnesisHistoria || {},
      SomaticoVegetativo: formValue.SomaticoVegetativo || {},
      EscalasAnimo: formValue.EscalasAnimo || {},
      DesarrolloPsicosocial: formValue.DesarrolloPsicosocial || {},
      EvaluacionCognitiva: formValue.EvaluacionCognitiva || {},
      DiagnosticoCierre: formValue.DiagnosticoCierre || {}
    };

    console.log('📤 DTO enviado:', dto);

    this.psicoFormularioService.guardarProgreso(this.atencionId, dto).subscribe({
      next: (response) => {
        this.saving = false;
        if (response.exitoso) {
          this.successMessage = '✅ Progreso guardado correctamente';
          setTimeout(() => this.successMessage = '', 3000);
          // ✅ Recargar para ver los datos actualizados
          this.cargarAtencion(this.atencionId!);
        } else {
          this.errorMessage = response.mensaje || 'Error al guardar progreso';
        }
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.saving = false;
        console.error('❌ Error al guardar progreso:', error);
        this.errorMessage = error.message || 'Error de conexión';
        this.cdr.detectChanges();
      }
    });
  }

  cerrarAtencion(): void {
    if (!this.atencionId) return;

    if (!confirm('¿Estás seguro de cerrar esta atención? No podrás modificarla después.')) {
      return;
    }

    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';

    const formValue = this.form.getRawValue();
    const dto: CerrarAtencionDto = {
      DiagnosticoCierre: formValue.DiagnosticoCierre || {},
      ObservacionesFinales: null
    };

    this.atencionService.cerrar(this.atencionId, dto).subscribe({
      next: (response) => {
        this.saving = false;
        if (response.exitoso) {
          this.successMessage = '✅ Atención cerrada correctamente';
          this.cdr.detectChanges();
          setTimeout(() => {
            this.router.navigate(['/atenciones']);
          }, 1500);
        } else {
          this.errorMessage = response.mensaje || 'Error al cerrar atención';
          this.cdr.detectChanges();
        }
      },
      error: (error) => {
        this.saving = false;
        this.errorMessage = error.message || 'Error de conexión';
        console.error('❌ Error al cerrar atención:', error);
        this.cdr.detectChanges();
      }
    });
  }

  volverAHistorial() {
    // Opción A: Si usas router para volver a la lista general de historiales
    this.location.back();

  }

  get estaAbierta(): boolean {
    return this.atencion?.Estado === EstadoAtencion.Abierta;
  }
}
