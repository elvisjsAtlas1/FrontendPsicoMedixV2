import { Routes } from '@angular/router';
import { AuthGuard } from '../core/guards/auth.guard';

import { LoginComponent } from '../modules/auth/components/login/login.component';
import { DashboardPageComponent } from '../modules/dashboard/pages/dashboard-page/dashboard-page.component';
import { PacientePageHomeComponent } from '../modules/pacientes/pages/FichaDeAtencion/paciente-page-home/paciente-page-home.component';
import { NuevoPacientePageComponent } from '../modules/pacientes/pages/FichaDeAtencion/nuevo-paciente-page/nuevo-paciente-page.component';
import { EditarPacientePageComponent } from '../modules/pacientes/pages/FichaDeAtencion/editar-paciente-page/editar-paciente-page.component';
import {
  HistorialClinicoPageComponent
} from '../modules/historialesClinicos/pages/historial-clinico-page/historial-clinico-page.component';
import {
  ListaHistorialesPageComponent
} from '../modules/historialesClinicos/pages/lista-historiales-page/lista-historiales-page.component';
import {
  ListaAtencionesPageComponent
} from '../modules/atenciones/EvaluacionPsicologicaClinica/pages/lista-atenciones-page/lista-atenciones-page.component';
import {
  EvaluacionAtencionPageComponent
} from '../modules/atenciones/EvaluacionPsicologicaClinica/pages/evaluacion-atencion-page/evaluacion-atencion-page.component';


export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardPageComponent, canActivate: [AuthGuard] },
  {
    path: 'pacientes',
    canActivate: [AuthGuard],
    children: [
      { path: '', component: PacientePageHomeComponent },
      { path: 'nuevo', component: NuevoPacientePageComponent },
      { path: 'editar/:id', component: EditarPacientePageComponent }
    ]
  },
  {
    path: 'historial',
    canActivate: [AuthGuard],
    children: [
      { path: '', component: ListaHistorialesPageComponent },
      { path: 'paciente/:id', component: HistorialClinicoPageComponent }
    ]
  },

  {
    path: 'atenciones',
    canActivate: [AuthGuard],
    children: [
      { path: '', component: ListaAtencionesPageComponent },
      { path: 'evaluacion/:id', component: EvaluacionAtencionPageComponent }
    ]
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];
