import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {RegistrarAtencionDto} from '../models/dto/registrar-atencion.dto';
import {ApiResponse} from '../../../../core/models/api-response.model';


@Injectable({
  providedIn: 'root'
})
export class PsicoFormularioService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ✅ Guardar progreso parcial del formulario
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
