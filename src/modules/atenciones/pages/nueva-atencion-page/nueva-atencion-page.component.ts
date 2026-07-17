// src/app/modules/atenciones/pages/nueva-atencion-page/nueva-atencion-page.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PacienteService } from '../../services/paciente.service';
import { Paciente } from '../../models/paciente.model';
import { AtencionFormComponent } from '../../components/atencion-form/atencion-form.component';
import {MainLayoutComponent} from '../../../../app/modules/shared/layouts/main-layout/main-layout.component';


@Component({
  selector: 'app-nueva-atencion-page',
  standalone: true,
  imports: [CommonModule, RouterModule, AtencionFormComponent, MainLayoutComponent],
  templateUrl: './nueva-atencion-page.component.html',
  styleUrls: ['./nueva-atencion-page.component.css']
})
export class NuevaAtencionPageComponent {
  loading = false;
  errorMessage = '';

  constructor(
    private pacienteService: PacienteService,
    private router: Router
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
          this.router.navigate(['/atenciones']);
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
    this.router.navigate(['/atenciones']);
  }
}
