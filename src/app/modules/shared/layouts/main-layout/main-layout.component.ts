import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../modules/dashboard/components/sidebar/sidebar.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent],
  template: `
    <div class="min-h-screen bg-psico-base font-sans">
      <!-- Sidebar siempre visible -->
      <app-sidebar></app-sidebar>

      <!-- Contenido principal con margen para el sidebar -->
      <main class="ml-64 p-6">
        <ng-content></ng-content>
      </main>
    </div>
  `
})
export class MainLayoutComponent {}
