export interface PsicoAnamnesisHistoria {
  Id?: string;
  AtencionId?: string;

  // Sustancias
  SustanciasNotasGenerales?: string | null;
  SustanciasLegales?: string | null;
  ConsumoOH?: string | null;
  CigarrillosVape?: string | null;
  SustanciasNoLegales?: string | null;
  Medicamentos?: string | null;
  Suplementos?: string | null;

  // Enfermedades y Accidentes
  EnfermedadesAccidentesNotasGenerales?: string | null;
  Enfermedades?: string | null;
  Accidentes?: string | null;
  Cirugias?: string | null;
  Hospitalizacion?: string | null;
  FamiliaresAntecedentesRelacionados?: string | null;
}
