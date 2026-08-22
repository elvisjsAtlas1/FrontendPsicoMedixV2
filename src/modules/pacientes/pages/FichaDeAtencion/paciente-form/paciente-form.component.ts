// src/app/modules/atenciones/components/paciente-form/paciente-form.component.ts

import { Component, EventEmitter, Input, OnInit, Output, ChangeDetectorRef, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Paciente } from '../../../models/paciente.model';
import { PacienteFamiliar } from '../../../models/paciente-familiar.model';
import {
  EstadoCivil,
  GeneroEvaluado,
  GradoInstruccion,
  ParentescoFamiliar
} from '../../../models/enums.model';

import Swal from 'sweetalert2';

// ✅ Definir constantes
const DOCTOR_ID_DEFAULT = '2af83fb3-02f2-4523-b0bf-d8264146cc05';
const RECEPCIONADO_POR_ID_DEFAULT = 'ca97dec1-1859-4943-9c5a-438408902c1c';

@Component({
  selector: 'app-paciente-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './paciente-form.component.html',
  styleUrls: ['./paciente-form.component.css']
})
export class PacienteFormComponent implements OnInit, OnChanges {
  @Input() paciente: Paciente | null = null;
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  atencionForm!: FormGroup;
  familiares: PacienteFamiliar[] = [];
  isEditing = false;

  estadoCivilOptions = Object.values(EstadoCivil);
  generoOptions = Object.values(GeneroEvaluado);
  gradoInstruccionOptions = Object.values(GradoInstruccion);
  parentescoOptions = Object.values(ParentescoFamiliar);

  // ✅ Mapeo de enums a valores numéricos
  private readonly enumMappings = {
    EstadoCivil: {
      Soltero: 0,
      Casado: 1,
      Divorciado: 2,
      Viudo: 3,
      Conviviente: 4
    },
    GeneroEvaluado: {
      Femenino: 0,
      FemeninoGestante: 1,
      FemeninoLactante: 2,
      Masculino: 3
    },
    GradoInstruccion: {
      SinGradoDeInstruccion: 0,
      InicialIncompleta: 1,
      InicialEnCurso: 2,
      InicialCompleta: 3,
      PrimariaIncompleta: 4,
      PrimariaEnCurso: 5,
      PrimariaCompleta: 6,
      SecundariaIncompleta: 7,
      SecundariaEnCurso: 8,
      SecundariaCompleta: 9,
      SuperiorUniversitariaIncompleta: 10,
      SuperiorUniversitariaEnCurso: 11,
      SuperiorUniversitariaCompleta: 12,
      SuperiorTecnicoIncompleta: 13,
      SuperiorTecnicoEnCurso: 14,
      SuperiorTecnicoCompleto: 15
    },
    ParentescoFamiliar: {
      Padre: 0,
      Madre: 1,
      ParejaEsposo: 2,
      HijoHermano1: 3,
      HijoHermano2: 4,
      HijoHermano3: 5,
      HijoHermano4: 6
    }
  };

  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('🔄 ngOnInit - formulario iniciado');
    this.buildForm();

    // Si hay paciente al iniciar, cargarlo
    if (this.paciente) {
      console.log('📋 Paciente en ngOnInit:', this.paciente);
      setTimeout(() => {
        this.cargarDatosPaciente();
      }, 50);
    } else {
      this.addFamiliar();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('🔄 ngOnChanges - formulario - cambios:', changes);

    if (changes['paciente']) {
      const currentValue = changes['paciente'].currentValue;
      const previousValue = changes['paciente'].previousValue;

      console.log('📋 paciente previo:', previousValue);
      console.log('📋 paciente actual:', currentValue);

      // ✅ Solo cargar si el paciente cambió y tiene datos
      if (currentValue && currentValue !== previousValue) {
        console.log('📋 Nuevo paciente detectado en ngOnChanges:', currentValue);
        setTimeout(() => {
          this.cargarDatosPaciente();
        }, 50);
      }
    }
  }

  buildForm(): void {
    this.atencionForm = this.fb.group({
      FechaAtencion: [new Date().toISOString().split('T')[0], Validators.required],
      DNI: ['', [Validators.required, Validators.minLength(8)]],

      TieneInformante: [false],
      InformanteNombre: [''],
      InformanteParentesco: [''],
      InformanteOcupacion: [''],
      InformanteEstadoCivil: [''],
      InformanteEdad: [null],
      InformanteCelular: [''],

      PrimeraAtencionPsicologia: [false],
      Nombres: ['', Validators.required],
      Apellidos: ['', Validators.required],
      Genero: ['', Validators.required],
      EdadAnos: [null, [Validators.required, Validators.min(0)]],
      EdadMeses: [null],
      Celular: ['', [Validators.required, Validators.minLength(7)]],
      FechaNacimiento: ['', Validators.required],
      EstadoCivil: [''],
      LugarNacimiento: [''],
      Ocupacion: [''],
      GradoInstruccion: [''],
      GradoSemestreCiclo: [''],
      Carrera: [''],

      TieneMasHermanosHijos: [false],
      TieneMediosHermanosPadrastros: [false],
      IntegrantesFamilia: [null],
      Religion: [''],
      PesoKg: [null],
      TallaMetros: [null],
      IMC: [{ value: null, disabled: true }],

      DoctorId: [DOCTOR_ID_DEFAULT, Validators.required],
      OtrasEspecialidadesRequeridas: [''],
      ConsultaAsuntosLegales: [false],
      MotivoConsulta: ['', Validators.required],
      RecepcionadoPorId: [RECEPCIONADO_POR_ID_DEFAULT]
    });

    this.atencionForm.get('PesoKg')?.valueChanges.subscribe(() => this.calcularIMC());
    this.atencionForm.get('TallaMetros')?.valueChanges.subscribe(() => this.calcularIMC());
  }

  // ==========================================
  // ✅ NUEVAS ALERTAS SWEETALERT2
  // ==========================================

  confirmarGuardar() {
    // Si el formulario es inválido, evitamos abrir la alerta
    if (this.atencionForm.invalid) {
      this.atencionForm.markAllAsTouched();
      return;
    }

    Swal.fire({
      title: '¿Guardar ficha clínica?',
      text: 'Se registrarán los datos del paciente en el sistema.',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#0B4371', // Azul corporativo
      cancelButtonColor: '#94a3b8',  // Gris
      confirmButtonText: 'Sí, guardar',
      cancelButtonText: 'Revisar datos',
      customClass: {
        popup: 'rounded-3xl'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        // Llamamos a tu función original de guardado
        this.onSubmit();
      }
    });
  }

  confirmarCancelar() {
    Swal.fire({
      title: '¿Cancelar registro?',
      text: 'Se perderán todos los datos ingresados que no hayan sido guardados.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e11d48', // Rojo rose-600 para cancelar
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Sí, cancelar y salir',
      cancelButtonText: 'Continuar editando',
      customClass: {
        popup: 'rounded-3xl'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        // Llamamos a tu función original para cancelar
        this.onCancel();
      }
    });
  }

  cargarDatosPaciente(): void {
    console.log('📋 cargarDatosPaciente - INICIANDO');
    console.log('📋 this.paciente:', this.paciente);

    if (!this.paciente) {
      console.warn('⚠️ No hay paciente para cargar');
      return;
    }

    // ✅ Verificar que el paciente tenga Id
    if (!this.paciente.Id) {
      console.warn('⚠️ El paciente no tiene Id');
      return;
    }

    this.isEditing = true;

    // ✅ Formatear fechas
    const data = this.paciente as any;

    let fechaAtencion = null;
    if (data.FechaAtencion) {
      fechaAtencion = new Date(data.FechaAtencion).toISOString().split('T')[0];
    }

    let fechaNacimiento = null;
    if (data.FechaNacimiento) {
      fechaNacimiento = new Date(data.FechaNacimiento).toISOString().split('T')[0];
    }

    const pacienteData: any = {
      ...data,
      FechaAtencion: fechaAtencion,
      FechaNacimiento: fechaNacimiento
    };

    console.log('📋 Datos a patchValue:', pacienteData);

    // ✅ Cargar datos del formulario
    this.atencionForm.patchValue(pacienteData);

    // ✅ Cargar familiares
    this.familiares = [];
    if (data.Familiares && data.Familiares.length > 0) {
      data.Familiares.forEach((f: any) => {
        let parentescoKey: string | null = null;
        if (f.Parentesco !== null && f.Parentesco !== undefined) {
          const valorNumerico = f.Parentesco as unknown as number;
          parentescoKey = this.getKeyFromValue('ParentescoFamiliar', valorNumerico);
        }

        this.familiares.push({
          Parentesco: parentescoKey as any,
          Nombres: f.Nombres || '',
          Edad: f.Edad || null,
          Ocupacion: f.Ocupacion || '',
          VivenJuntos: f.VivenJuntos || false
        });
      });
    } else {
      this.addFamiliar();
    }

    console.log('📋 Familiares cargados:', this.familiares.length);
    this.cdr.detectChanges();
    console.log('✅ cargarDatosPaciente - FINALIZADO');
  }

  private getKeyFromValue(enumType: string, value: number | null): string | null {
    if (value === null || value === undefined) return null;

    const mapping = (this.enumMappings as any)[enumType];
    if (!mapping) return null;

    for (const key in mapping) {
      if (mapping[key] === value) {
        return key;
      }
    }
    return null;
  }

  private getEnumValue(enumType: string, value: string | null | undefined): number | null {
    if (!value) return null;
    const mapping = (this.enumMappings as any)[enumType];
    return mapping?.[value] !== undefined ? mapping[value] : null;
  }

  addFamiliar(): void {
    this.familiares.push({
      Parentesco: null,
      Nombres: '',
      Edad: null,
      Ocupacion: '',
      VivenJuntos: false
    });
    this.cdr.detectChanges();
  }

  removeFamiliar(index: number): void {
    if (this.familiares.length > 1) {
      this.familiares.splice(index, 1);
      this.cdr.detectChanges();
    }
  }

  trackByIndex(index: number, item: any): number {
    return index;
  }

  updateFamiliar(index: number, field: string, value: any): void {
    if (this.familiares[index]) {
      (this.familiares[index] as any)[field] = value;
      this.cdr.detectChanges();
    }
  }

  updateFamiliarSelect(index: number, field: string, event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.updateFamiliar(index, field, select.value || null);
  }

  updateFamiliarString(index: number, field: string, event: Event): void {
    const input = event.target as HTMLInputElement;
    this.updateFamiliar(index, field, input.value || '');
  }

  updateFamiliarEdad(index: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value ? Number(input.value) : null;
    this.updateFamiliar(index, 'Edad', value);
  }

  updateFamiliarCheckbox(index: number, field: string, event: Event): void {
    const input = event.target as HTMLInputElement;
    this.updateFamiliar(index, field, input.checked);
  }

  calcularIMC(): void {
    const peso = this.atencionForm.get('PesoKg')?.value;
    const talla = this.atencionForm.get('TallaMetros')?.value;
    if (peso && talla && talla > 0) {
      const imc = peso / (talla * talla);
      this.atencionForm.get('IMC')?.setValue(Number(imc.toFixed(2)));
    } else {
      this.atencionForm.get('IMC')?.setValue(null);
    }
  }

  onSubmit(): void {
    if (this.atencionForm.invalid) {
      Object.keys(this.atencionForm.controls).forEach(key => {
        this.atencionForm.get(key)?.markAsTouched();
      });
      return;
    }

    const formValue = this.atencionForm.getRawValue();

    const payload: any = {
      DNI: formValue.DNI || null,
      FechaAtencion: formValue.FechaAtencion ? new Date(formValue.FechaAtencion).toISOString() : new Date().toISOString(),
      TieneInformante: formValue.TieneInformante || false,
      InformanteNombre: formValue.InformanteNombre || null,
      InformanteParentesco: formValue.InformanteParentesco || null,
      InformanteOcupacion: formValue.InformanteOcupacion || null,
      InformanteEstadoCivil: this.getEnumValue('EstadoCivil', formValue.InformanteEstadoCivil),
      InformanteEdad: formValue.InformanteEdad || null,
      InformanteCelular: formValue.InformanteCelular || null,
      PrimeraAtencionPsicologia: formValue.PrimeraAtencionPsicologia || false,
      Nombres: formValue.Nombres || '',
      Apellidos: formValue.Apellidos || '',
      Genero: this.getEnumValue('GeneroEvaluado', formValue.Genero),
      EdadAnos: formValue.EdadAnos || 0,
      EdadMeses: formValue.EdadMeses || null,
      Celular: formValue.Celular || '',
      FechaNacimiento: formValue.FechaNacimiento ? new Date(formValue.FechaNacimiento).toISOString() : null,
      EstadoCivil: this.getEnumValue('EstadoCivil', formValue.EstadoCivil),
      LugarNacimiento: formValue.LugarNacimiento || null,
      Ocupacion: formValue.Ocupacion || null,
      GradoInstruccion: this.getEnumValue('GradoInstruccion', formValue.GradoInstruccion),
      GradoSemestreCiclo: formValue.GradoSemestreCiclo || null,
      Carrera: formValue.Carrera || null,
      Familiares: this.familiares
        .filter(f => f.Parentesco || f.Nombres || f.Edad || f.Ocupacion)
        .map(f => ({
          Parentesco: this.getEnumValue('ParentescoFamiliar', f.Parentesco || null),
          Nombres: f.Nombres || null,
          Edad: f.Edad || null,
          Ocupacion: f.Ocupacion || null,
          VivenJuntos: f.VivenJuntos || false
        })),
      TieneMasHermanosHijos: formValue.TieneMasHermanosHijos || false,
      TieneMediosHermanosPadrastros: formValue.TieneMediosHermanosPadrastros || false,
      IntegrantesFamilia: formValue.IntegrantesFamilia || null,
      Religion: formValue.Religion || null,
      PesoKg: formValue.PesoKg || null,
      TallaMetros: formValue.TallaMetros || null,
      IMC: formValue.IMC || null,
      DoctorId: formValue.DoctorId || DOCTOR_ID_DEFAULT,
      OtrasEspecialidadesRequeridas: formValue.OtrasEspecialidadesRequeridas || [],
      ConsultaAsuntosLegales: formValue.ConsultaAsuntosLegales || false,
      MotivoConsulta: formValue.MotivoConsulta || '',
      RecepcionadoPorId: formValue.RecepcionadoPorId || RECEPCIONADO_POR_ID_DEFAULT
    };

    console.log('📤 Enviando al backend:', JSON.stringify(payload, null, 2));
    this.save.emit(payload);
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
