
export interface ApiResponse<T = any> {
  exitoso: boolean;      // ← success
  mensaje?: string;      // ← message
  codigo?: number;
  data: T;
  errores?: string[];    // ← errors
  statusCode?: number;
}
// Para respuestas paginadas
export interface PaginatedResponse<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}
