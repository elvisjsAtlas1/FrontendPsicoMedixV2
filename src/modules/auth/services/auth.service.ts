// src/app/modules/auth/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';


import { LoginModel } from '../models/login.model';
import { AuthResponseModel } from '../models/auth-response.model';
import { UserModel } from '../models/user.model';
import { ApiResponse } from '../../../core/models/api-response.model';
import {environment} from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl;

  private currentUserSubject = new BehaviorSubject<UserModel | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadStoredUser();
  }

  private loadStoredUser(): void {
    const token = localStorage.getItem('token');
    const userJson = localStorage.getItem('user');

    if (token && userJson) {
      try {
        const user: UserModel = JSON.parse(userJson);
        this.currentUserSubject.next(user);
        this.isAuthenticatedSubject.next(true);
      } catch (error) {
        console.error('Error al cargar usuario almacenado:', error);
        this.logout();
      }
    }
  }

  login(credentials: LoginModel): Observable<AuthResponseModel> {
    const url = `${this.apiUrl}/Auth/login`;
    console.log('🔐 Intentando login a:', url);
    console.log('📧 Credenciales:', credentials);

    return this.http.post<ApiResponse<AuthResponseModel>>(url, credentials).pipe(
      map(response => {
        console.log('✅ Respuesta del login:', response);

        // ✅ Cambiar de 'success' a 'exitoso'
        if (response.exitoso && response.data) {
          this.handleAuthResponse(response.data);
          return response.data;
        }
        throw new Error(response.mensaje || 'Error al iniciar sesión');
      }),
      catchError(error => {
        console.error('❌ Error en login:', error);
        let errorMessage = 'Error en el servidor';

        if (error.error?.mensaje) {
          errorMessage = error.error.mensaje;
        } else if (error.error?.message) {
          errorMessage = error.error.message;
        } else if (error.message) {
          errorMessage = error.message;
        }

        return throwError(() => ({
          message: errorMessage,
          status: error.status,
          error: error
        }));
      })
    );
  }

  private handleAuthResponse(data: AuthResponseModel): void {
    if (data.token) {
      localStorage.setItem('token', data.token);
      // Guardar usuario en localStorage
      const user: UserModel = {
        id: data.usuarioId,
        email: data.correo,
        nombre: data.nombreCompleto || '',
        apellido: '',
        roles: data.roles || [],
        permisos: data.permisos || []
      };
      localStorage.setItem('user', JSON.stringify(user));
      this.currentUserSubject.next(user);
      this.isAuthenticatedSubject.next(true);
    }
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/login']);
  }

  getCurrentUser(): UserModel | null {
    return this.currentUserSubject.value;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }
}
