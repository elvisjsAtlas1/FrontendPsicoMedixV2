import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AtencionService } from '../../services/atencion.service';

import { Atencion } from '../../models/atencion.model';
import { EstadoAtencion } from '../../models/enums.model';
import {MainLayoutComponent} from '../../../../../app/modules/shared/layouts/main-layout/main-layout.component';

@Component({
  selector: 'app-lista-atenciones-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, MainLayoutComponent],
  templateUrl: './lista-atenciones-page.component.html',
  styleUrls: ['./lista-atenciones-page.component.css']
})
export class ListaAtencionesPageComponent implements OnInit {
  atenciones: Atencion[] = [];
  loading = true;
  errorMessage = '';
  searchTerm = '';
  Math = Math;

  // ✅ Mapeo de estados para mostrar
  estadoMap: Record<number, { texto: string; color: string }> = {
    [EstadoAtencion.Abierta]: { texto: 'Abierta', color: 'bg-blue-100 text-blue-800' },
    [EstadoAtencion.Cerrada]: { texto: 'Cerrada', color: 'bg-green-100 text-green-800' },
    [EstadoAtencion.Anulada]: { texto: 'Anulada', color: 'bg-red-100 text-red-800' },
    [EstadoAtencion.Eliminada]: { texto: 'Eliminada', color: 'bg-gray-100 text-gray-800' }
  };

  constructor(
    private router: Router,
    private atencionService: AtencionService
  ) {}

  ngOnInit(): void {
    this.cargarAtenciones();
  }

  cargarAtenciones(): void {
    this.loading = true;
    this.errorMessage = '';

    this.atencionService.getAll().subscribe({
      next: (response) => {
        this.loading = false;
        if (response.exitoso) {
          this.atenciones = response.data;
          console.log('📋 Atenciones cargadas:', this.atenciones);
        } else {
          this.errorMessage = response.mensaje || 'Error al cargar atenciones';
        }
      },
      error: (error) => {
        this.loading = false;
        console.error('❌ Error al cargar atenciones:', error);
        this.errorMessage = error.message || 'Error de conexión';
      }
    });
  }

  get atencionesFiltradas(): Atencion[] {
    if (!this.searchTerm.trim()) {
      return this.atenciones;
    }
    const term = this.searchTerm.toLowerCase().trim();
    return this.atenciones.filter(a =>
      (a.PacienteNombre && a.PacienteNombre.toLowerCase().includes(term)) ||
      (a.CodigoAtencion && a.CodigoAtencion.toLowerCase().includes(term)) ||
      (a.DoctorNombre && a.DoctorNombre.toLowerCase().includes(term))
    );
  }

  getEstadoInfo(estado: number): { texto: string; color: string } {
    return this.estadoMap[estado] || { texto: 'Desconocido', color: 'bg-gray-100 text-gray-800' };
  }

  verAtencion(atencionId: string): void {
    this.router.navigate(['/atenciones/evaluacion', atencionId]);
  }

  continuarAtencion(atencionId: string): void {
    this.router.navigate(['/atenciones/evaluacion', atencionId]);
  }

  volverAlDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  formatearFecha(fecha: string): string {
    if (!fecha) return 'N/A';
    return new Date(fecha).toLocaleString('es-PE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
