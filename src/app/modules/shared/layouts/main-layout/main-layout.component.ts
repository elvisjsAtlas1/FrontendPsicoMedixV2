// src/app/modules/shared/layouts/main-layout/main-layout.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../modules/dashboard/components/sidebar/sidebar.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent],
  template: `
    <div class="min-h-screen bg-psico-base font-sans flex">
      <!-- Sidebar siempre visible (w-80) -->
      <app-sidebar></app-sidebar>

      <!-- ✅ EL ARREGLO ESTÁ AQUÍ: ml-80 empuja el contenido exactamente 320px -->
      <main class="ml-80 flex-1 p-8 lg:p-12 w-full">
        <ng-content></ng-content>
      </main>
    </div>
  `
})
export class MainLayoutComponent {}
