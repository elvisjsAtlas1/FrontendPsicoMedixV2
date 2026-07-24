export enum EstadoAtencion {
  Abierta = 1,
  Cerrada = 2,
  Anulada = 3,
  Eliminada = 4
}

export enum EstadoCita {
  Pendiente = 1,
  Confirmada = 2,
  Reprogramada = 3,
  Cancelada = 4,
  Atendida = 5,
  NoAsistio = 6,
  Eliminada = 7,
  EnProgreso = 8
}

export enum EstadoPago {
  Pendiente = 1,
  Parcial = 2,
  Pagado = 3,
  Anulado = 4,
  Reembolsado = 5,
  Eliminado = 6
}

export enum MetodoPago {
  Efectivo = 1,
  Yape = 2,
  Plin = 3,
  Transferencia = 4,
  Tarjeta = 5,
  Otro = 6
}

export enum TipoComprobante {
  BoletaPago = 1,
  ConstanciaCita = 2,
  ResumenAtencion = 3,
  EstadoCuenta = 4,
  HistoriaClinica = 5,
  ReporteCajaDiario = 6,
  ReporteFinancieroMensual = 7,
  AjusteFinanciero = 8
}

export enum EstadoComprobante {
  Emitido = 1,
  Anulado = 2
}

export enum TipoFormatoImpresion {
  A4 = 1,
  MediaHoja = 2,
  Ticket80mm = 3
}

export enum TipoDocumentoComprobante {
  DNI = 1,
  CarnetExtranjeria = 2,
  RUC = 3,
  Pasaporte = 4,
  SinDocumento = 5
}

export enum EstadoHistorialClinico {
  Activo = 1,
  Cerrado = 2,
  Archivado = 3,
  Eliminado = 4
}

export enum EstadoPaciente {
  Activo = 1,
  Inactivo = 2,
  Fallecido = 3,
  Bloqueado = 4,
  Eliminado = 5
}

export enum EstadoServicioClinico {
  Activo = 1,
  Inactivo = 2,
  Eliminado = 3
}

export enum EstadoDoctor {
  Activo = 1,
  Inactivo = 2,
  ContratoVencido = 3,
  Suspendido = 4,
  Eliminado = 5
}
