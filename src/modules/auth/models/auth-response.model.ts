// src/app/modules/auth/models/auth-response.model.ts
export interface AuthResponseModel {
  usuarioId: string;          // ← Cambiar de 'id' a 'usuarioId'
  codigoUsuario?: string;
  nombreCompleto?: string;    // ← Cambiar de 'nombre' a 'nombreCompleto'
  correo: string;            // ← Cambiar de 'email' a 'correo'
  token: string;
  roles?: string[];
  permisos?: string[];
  debeCambiarContrasena?: boolean;
}
