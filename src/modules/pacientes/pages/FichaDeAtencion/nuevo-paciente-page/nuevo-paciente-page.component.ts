
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import {MainLayoutComponent} from '../../../../../app/modules/shared/layouts/main-layout/main-layout.component';
import {PacienteService} from '../../../services/paciente.service';
import {PacienteFormComponent} from '../paciente-form/paciente-form.component';


@Component({
  selector: 'app-nuevo-paciente-page',
  standalone: true,
  imports: [CommonModule, RouterModule,PacienteFormComponent, MainLayoutComponent],
  templateUrl: './nuevo-paciente-page.component.html',
  styleUrls: ['./nuevo-paciente-page.component.css']
})
export class NuevoPacientePageComponent {
  loading = false;
  errorMessage = '';

  constructor(
    private readonly pacienteService: PacienteService,
    private readonly router: Router
  ) {}

  onSave(paciente: any): void {
    this.loading = true;
    this.errorMessage = '';

    console.log('📝 Guardando paciente:', paciente);

    this.pacienteService.create(paciente).subscribe({
      next: (response) => {
        this.loading = false;
        console.log('✅ Paciente guardado:', response);
        if (response.exitoso) {
          this.router.navigate(['/pacientes']);
        } else {
          this.errorMessage = response.mensaje || 'Error al guardar';
        }
      },
      error: (error) => {
        this.loading = false;
        console.error('❌ Error al guardar:', error);
        this.errorMessage = error.message || 'Error de conexión';
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/pacientes']);
  }
}
