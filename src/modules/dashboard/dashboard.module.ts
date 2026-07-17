// src/app/modules/dashboard/dashboard.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page.component';
import { DashboardService } from './services/dashboard.service';

// Componentes simples (opcionales, los puedes omitir si no los usas)
// import { DashboardLayoutComponent } from './components/dashboard-layout/dashboard-layout.component';
// import { SidebarComponent } from './components/sidebar/sidebar.component';
// import { HeaderComponent } from './components/header/header.component';
// import { DashboardStatsComponent } from './components/dashboard-stats/dashboard-stats.component';

@NgModule({
  declarations: [

    // DashboardLayoutComponent,
    // SidebarComponent,
    // HeaderComponent,
    // DashboardStatsComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    DashboardPageComponent
  ],
  providers: [
    DashboardService
  ],
  exports: [
    DashboardPageComponent
  ]
})
export class DashboardModule { }
