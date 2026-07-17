// src/app/modules/dashboard/services/dashboard.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

import { DashboardStats } from '../models/dashboard.model';
import { ApiResponse } from '../../../core/models/api-response.model';
import {environment} from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getStats(): Observable<DashboardStats> {
    const url = `${this.apiUrl}/Dashboard/stats`;
    console.log('📊 Obteniendo estadísticas de:', url);

    return this.http.get<ApiResponse<DashboardStats>>(url).pipe(
      map(response => {
        console.log('📊 Estadísticas recibidas:', response);
        // ✅ Cambiar 'success' a 'exitoso'
        if (response.exitoso) {
          return response.data;
        }
        return this.getDefaultStats();
      }),
      catchError(error => {
        console.error('❌ Error al obtener estadísticas:', error);
        return of(this.getDefaultStats());
      })
    );
  }

  private getDefaultStats(): DashboardStats {
    return {
      totalPacientes: 0,
      atencionesHoy: 0,
      citasPendientes: 0,
      doctoresActivos: 0
    };
  }
}
