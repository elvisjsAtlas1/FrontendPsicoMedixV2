import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ApiResponse } from '../../../core/models/api-response.model';
import {HistorialClinico, HistorialClinicoResponse} from '../models/historial.model';
import {environment} from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HistorialService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ✅ Obtener todos los historiales clínicos (para la lista)
  getAll(): Observable<ApiResponse<HistorialClinico[]>> {
    return this.http.get<ApiResponse<HistorialClinico[]>>(
      `${this.apiUrl}/Historiales`
    );
  }

  // ✅ Obtener historial clínico por ID de paciente
  getHistorialByPaciente(pacienteId: string): Observable<ApiResponse<HistorialClinicoResponse>> {
    return this.http.get<ApiResponse<HistorialClinicoResponse>>(
      `${this.apiUrl}/Historiales/paciente/${pacienteId}`
    );
  }

  getById(historialId: string): Observable<ApiResponse<HistorialClinicoResponse>> {
    return this.http.get<ApiResponse<HistorialClinicoResponse>>(
      `${this.apiUrl}/Historiales/${historialId}`
    );
  }
}
