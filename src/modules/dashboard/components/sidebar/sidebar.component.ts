// src/app/modules/dashboard/components/sidebar/sidebar.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  menuItems = [
    { label: 'Dashboard', route: '/dashboard', disabled: false },
    { label: 'Atenciones', route: '/atenciones', disabled: true },
    { label: 'Pacientes', route: '/pacientes', disabled: false },
    { label: 'Historial Clínico', route: '/historial', disabled: false },
    { label: 'Citas', route: '/citas', disabled: true },
    { label: 'Reportes', route: '/reportes', disabled: true },
    { label: 'Configuración', route: '/configuracion', disabled: true }
  ];

  constructor(
    private authService: AuthService,
    public router: Router
  ) {}

  logout(): void {
    this.authService.logout();
  }
}
