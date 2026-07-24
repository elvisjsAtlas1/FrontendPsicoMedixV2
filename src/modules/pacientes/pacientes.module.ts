// src/app/modules/atenciones/pacientes.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';


import { PacienteFormComponent } from './pages/FichaDeAtencion/paciente-form/paciente-form.component';


import { NuevoPacientePageComponent } from './pages/FichaDeAtencion/nuevo-paciente-page/nuevo-paciente-page.component';


import { PacienteService } from './services/paciente.service';

@NgModule({
  declarations: [

  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    PacienteFormComponent,
    NuevoPacientePageComponent
  ],
  providers: [PacienteService],
  exports: [PacienteFormComponent]
})
export class PacientesModule { }
