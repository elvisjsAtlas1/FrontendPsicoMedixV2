// src/app/core/utils/helpers.ts
export class Helpers {
  static generarCodigoPaciente(): string {
    const now = new Date();
    const year = now.getFullYear().toString().slice(-2);
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `P${year}${month}${day}-${random}`;
  }

  static formatearFecha(date: Date | string): string {
    const d = new Date(date);
    return d.toLocaleDateString('es-PE', { year: 'numeric', month: '2-digit', day: '2-digit' });
  }

  static calcularIMC(peso: number, talla: number): number | null {
    if (peso && talla && talla > 0) {
      return parseFloat((peso / (talla * talla)).toFixed(2));
    }
    return null;
  }
}
