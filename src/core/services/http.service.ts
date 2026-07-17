// src/app/core/services/http.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  constructor(private http: HttpClient) {}

  get<T>(url: string, options?: { params?: HttpParams | any; headers?: HttpHeaders | any }): Observable<T> {
    return this.http.get<T>(url, options);
  }

  post<T>(url: string, body: any, options?: { headers?: HttpHeaders | any }): Observable<T> {
    return this.http.post<T>(url, body, options);
  }

  put<T>(url: string, body: any, options?: { headers?: HttpHeaders | any }): Observable<T> {
    return this.http.put<T>(url, body, options);
  }

  delete<T>(url: string, options?: { headers?: HttpHeaders | any }): Observable<T> {
    return this.http.delete<T>(url, options);
  }

  patch<T>(url: string, body: any, options?: { headers?: HttpHeaders | any }): Observable<T> {
    return this.http.patch<T>(url, body, options);
  }
}
