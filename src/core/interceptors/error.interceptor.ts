// src/app/core/interceptors/error.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error) => {
      let errorMessage = 'Ha ocurrido un error inesperado';

      if (error.error instanceof ErrorEvent) {
        errorMessage = error.error.message;
      } else {
        // ✅ Usar 'mensaje' en lugar de 'message'
        if (error.status === 0) {
          errorMessage = 'No se puede conectar al servidor';
        } else if (error.error?.mensaje) {
          errorMessage = error.error.mensaje;
        } else if (error.error?.message) {
          errorMessage = error.error.message;
        } else {
          errorMessage = `Error ${error.status}: ${error.statusText}`;
        }
      }

      console.error('Error interceptado:', errorMessage);
      return throwError(() => ({
        message: errorMessage,
        status: error.status,
        error: error.error
      }));
    })
  );
};
