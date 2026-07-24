// src/app/modules/atenciones/services/paciente.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Paciente } from '../models/paciente.model';
import { ApiResponse } from '../../../core/models/api-response.model';
import {environment} from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PacienteService {
  private apiUrl = environment.apiUrl;

  constructor(private readonly http: HttpClient) {}

  getAll(params?: any): Observable<ApiResponse<any>> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        const value = params[key];
        if (value !== undefined && value !== null && value !== '') {
          httpParams = httpParams.set(key, value.toString());
        }
      });
    }

    const url = `${this.apiUrl}/Pacientes`;
    console.log('🌐 Llamando a:', url, 'con params:', httpParams.toString());

    return this.http.get<ApiResponse<any>>(url, { params: httpParams });
  }

  getById(id: string): Observable<ApiResponse<Paciente>> {
    return this.http.get<ApiResponse<Paciente>>(`${this.apiUrl}/Pacientes/${id}`);
  }

  create(paciente: Paciente): Observable<ApiResponse<Paciente>> {
    return this.http.post<ApiResponse<Paciente>>(`${this.apiUrl}/Pacientes`, paciente);
  }

  update(id: string, paciente: Partial<Paciente>): Observable<ApiResponse<Paciente>> {
    return this.http.put<ApiResponse<Paciente>>(`${this.apiUrl}/Pacientes/${id}`, paciente);
  }

  delete(id: string): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/Pacientes/${id}`);
  }

  getByDni(dni: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/Pacientes/dni/${dni}`);
  }
}
