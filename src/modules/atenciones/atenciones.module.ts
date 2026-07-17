// src/app/modules/atenciones/atenciones.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';


import { AtencionFormComponent } from './components/atencion-form/atencion-form.component';


import { NuevaAtencionPageComponent } from './pages/nueva-atencion-page/nueva-atencion-page.component';


import { PacienteService } from './services/paciente.service';

@NgModule({
  declarations: [

  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    AtencionFormComponent,
    NuevaAtencionPageComponent
  ],
  providers: [PacienteService],
  exports: [AtencionFormComponent]
})
export class AtencionesModule { }
