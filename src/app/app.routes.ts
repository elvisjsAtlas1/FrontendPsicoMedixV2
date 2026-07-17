// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { AuthGuard } from '../core/guards/auth.guard';

import { LoginComponent } from '../modules/auth/components/login/login.component';
import { DashboardPageComponent } from '../modules/dashboard/pages/dashboard-page/dashboard-page.component';
import { AtencionesPageComponent } from '../modules/atenciones/pages/atenciones-page/atenciones-page.component';
import { NuevaAtencionPageComponent } from '../modules/atenciones/pages/nueva-atencion-page/nueva-atencion-page.component';
import { EditarAtencionPageComponent } from '../modules/atenciones/pages/editar-atencion-page/editar-atencion-page.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardPageComponent, canActivate: [AuthGuard] },
  {
    path: 'atenciones',
    canActivate: [AuthGuard],
    children: [
      { path: '', component: AtencionesPageComponent },
      { path: 'nuevo', component: NuevaAtencionPageComponent },
      { path: 'editar/:id', component: EditarAtencionPageComponent }
    ]
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];
