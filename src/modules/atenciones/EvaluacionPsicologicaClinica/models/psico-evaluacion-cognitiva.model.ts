export interface PsicoEvaluacionCognitiva {
  Id?: string;
  AtencionId?: string;

  // Triada de Beck
  BeckPersonal?: string | null;
  BeckMundoExterior?: string | null;
  BeckFuturo?: string | null;
  BeckAutolesiones?: string | null;
  BeckAutolisis?: string | null;
  BeckOtros?: string | null;

  // Funciones Cognitivas Superiores
  FcPensamiento?: string | null;
  FcAtencion?: string | null;
  FcConcentracion?: string | null;
  FcLenguaje?: string | null;
  FcPercepcion?: string | null;
  FcJuicio?: string | null;
  FcAbstraccion?: string | null;
  FcAprendizaje?: string | null;
  FcMemoria?: string | null;
  FcMotivacion?: string | null;
  FcEmocion?: string | null;
  FcCalculo?: string | null;
  FcCoordinacionMotoraFina?: string | null;
  FcCoordinacionMotoraGruesa?: string | null;
}
