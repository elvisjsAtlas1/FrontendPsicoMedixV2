export interface UserModel {
  id: string;
  email: string;
  nombre: string;
  apellido: string;
  roles?: string[];
  permisos?: string[];
}
