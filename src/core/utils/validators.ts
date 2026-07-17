// src/app/core/utils/validators.ts
export class ValidatorsUtils {
  static soloLetras(value: string): boolean {
    return /^[a-zA-ZáéíóúñÑ\s]+$/.test(value);
  }

  static soloNumeros(value: string): boolean {
    return /^[0-9]+$/.test(value);
  }

  static dniValido(value: string): boolean {
    return /^[0-9]{8}$/.test(value);
  }

  static emailValido(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
}
