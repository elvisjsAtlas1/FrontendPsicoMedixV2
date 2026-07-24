export interface PsicoSomaticoVegetativo {
  Id?: string;
  AtencionId?: string;

  // Sueño
  SuenoNotasGenerales?: string | null;
  SuenoDuracionInicio?: string | null;
  SuenoDuracionFin?: string | null;
  Ensonaciones?: string | null;
  Pesadillas?: string | null;
  ApneaSueno?: string | null;
  Sobresaltos?: string | null;
  ParalisisSueno?: string | null;
  SuenoOtros?: string | null;

  // Alimentación
  AlimentacionNotasGenerales?: string | null;
  Peso?: string | null;
  AspectoFisicoActividadFisica?: string | null;
  Apetito?: string | null;
  AntecedentesAlteracionesClinicas?: string | null;

  // Somatizaciones
  SomatizacionesNotasGenerales?: string | null;
  Cefalea?: string | null;
  Adormecimientos?: string | null;
  Sudoracion?: string | null;
  Rubefaccion?: string | null;
  SomatizacionesOtros?: string | null;

  // Signos Vitales
  SignosVitalesNotasGenerales?: string | null;
  SaturacionOxigeno?: number | null;
  ReflejoPupilar?: string | null;
  FrecuenciaCardiaca?: number | null;
  SignosVitalesOtros?: string | null;
}
