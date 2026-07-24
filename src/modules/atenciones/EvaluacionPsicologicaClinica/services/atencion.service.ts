import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

import { Atencion } from '../models/atencion.model';
import {RegistrarAtencionDto} from '../models/dto/registrar-atencion.dto';
import {CerrarAtencionDto} from '../models/dto/cerrar-atencion.dto';
import {ApiResponse} from '../../../../core/models/api-response.model';


@Injectable({
  providedIn: 'root'
})
export class AtencionService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ✅ Obtener todas las atenciones
  getAll(): Observable<ApiResponse<Atencion[]>> {
    return this.http.get<ApiResponse<Atencion[]>>(`${this.apiUrl}/Atenciones`);
  }

  // ✅ Obtener atenciones por paciente
  getByPaciente(pacienteId: string): Observable<ApiResponse<Atencion[]>> {
    return this.http.get<ApiResponse<Atencion[]>>(
      `${this.apiUrl}/Atenciones/paciente/${pacienteId}`
    );
  }

  // ✅ Obtener atención por ID
  getById(atencionId: string): Observable<ApiResponse<Atencion>> {
    return this.http.get<ApiResponse<Atencion>>(
      `${this.apiUrl}/Atenciones/${atencionId}`
    );
  }

  // ✅ CORREGIDO: Usar 'id' en minúscula (camelCase)
  crear(dto: RegistrarAtencionDto): Observable<ApiResponse<{ id: string }>> {
    return this.http.post<ApiResponse<{ id: string }>>(
      `${this.apiUrl}/Atenciones`,
      dto
    );
  }


  // ✅ Cerrar una atención
  cerrar(atencionId: string, dto: CerrarAtencionDto): Observable<ApiResponse<{ Id: string }>> {
    return this.http.put<ApiResponse<{ Id: string }>>(
      `${this.apiUrl}/Atenciones/${atencionId}/cerrar`,
      dto
    );
  }

  // ✅ Anular una atención
  anular(atencionId: string, motivo: string): Observable<ApiResponse<{ Id: string }>> {
    return this.http.put<ApiResponse<{ Id: string }>>(
      `${this.apiUrl}/Atenciones/${atencionId}/anular`,
      { motivo }
    );
  }

  // ✅ Guardar progreso del formulario psicológico
  guardarProgreso(
    atencionId: string,
    dto: RegistrarAtencionDto
  ): Observable<ApiResponse<{ AtencionId: string }>> {
    return this.http.put<ApiResponse<{ AtencionId: string }>>(
      `${this.apiUrl}/atenciones/${atencionId}/psicologia`,
      dto
    );
  }
}
