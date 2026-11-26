/**
  * Constantes y datos de referencia para los programas de postgrado, requisitos de admisión y graduación, y reglas normativas vigentes.
 */

export const PROGRAMAS_POSTGRADO = [
  {
    id: 'DIE',
    nombre: 'Doctorado en Innovaciones Educativas',
    nivel: 'Doctorado',
    ucMinimas: 45,
    permanenciaMaxAnios: 5,
    maxAcreditacionUC: 18,
    estudiosIndividualizadosRequeridos: 3,
    lineasInvestigacion: [
      'Innovación y Tecnología Educativa',
      'Currículo, Didáctica y Gestión del Conocimiento',
    ],
  },
  {
    id: 'DCG',
    nombre: 'Doctorado en Ciencias Gerenciales',
    nivel: 'Doctorado',
    ucMinimas: 45,
    permanenciaMaxAnios: 5,
    maxAcreditacionUC: 18,
    estudiosIndividualizadosRequeridos: 3,
    lineasInvestigacion: [
      'Gerencia Estratégica y Desarrollo Organizacional',
      'Seguridad, Defensa Integral y Políticas Públicas',
    ],
  },
  {
    id: 'MCJ',
    nombre: 'Maestría en Ciencias Jurídicas',
    nivel: 'Maestría',
    ucMinimas: 24,
    permanenciaMaxAnios: 4,
    maxAcreditacionUC: 12,
    estudiosIndividualizadosRequeridos: 1,
    lineasInvestigacion: [
      'Derecho Público y Constitucional',
      'Derecho Administrativo y Militar',
    ],
  },
  {
    id: 'MGRH',
    nombre: 'Maestría en Gerencia de Recursos Humanos',
    nivel: 'Maestría',
    ucMinimas: 24,
    permanenciaMaxAnios: 4,
    maxAcreditacionUC: 12,
    estudiosIndividualizadosRequeridos: 1,
    lineasInvestigacion: [
      'Gestión del Talento Humano',
      'Comportamiento Organizacional y Liderazgo',
    ],
  },
  {
    id: 'MGA',
    nombre: 'Maestría en Gerencia Ambiental',
    nivel: 'Maestría',
    ucMinimas: 24,
    permanenciaMaxAnios: 4,
    maxAcreditacionUC: 12,
    estudiosIndividualizadosRequeridos: 1,
    lineasInvestigacion: [
      'Gestión y Saneamiento Ambiental',
      'Desarrollo Sustentable y Ordenamiento Territorial',
    ],
  },
]

export const NOMBRES_PROGRAMAS = PROGRAMAS_POSTGRADO.map((p) => p.nombre)

export const COHORTES_DISPONIBLES = [
  '2026-I',
  '2025-II',
  '2025-I',
  '2024-II',
  '2024-I',
  '2023-I',
  '2022-I',
]

export const PERIODOS_ACADEMICOS = [
  '2026-2',
  '2026-1',
  '2025-2',
  '2025-1',
  '2024-2',
  '2024-1',
  '2023-2',
  '2023-1',
]

export const ORIGENES_TITULO = ['UNEFA', 'Nacional', 'Extranjero']

export const ESTADOS_ADMISION = [
  'Preinscrito',
  'En Revisión',
  'Entrevista Programada',
  'Admitido',
  'No Admitido',
  'Anulado',
]

export const CONDICIONES_ACADEMICAS = [
  'Aspirante',
  'Activo',
  'Solo Trabajo/Tesis',
  'En Riesgo',
  'Suspendido',
  'Retirado',
  'Egresado',
]

export const ESTADOS_IDIOMA_INSTRUMENTAL = [
  'Pendiente',
  'Cursando Curso',
  'Aprobado (Suficiencia)',
  'Aprobado (Certificado 80h)',
]

export const ETAPAS_INVESTIGACION = [
  'Sin iniciar',
  'Proyecto en Elaboración',
  'Proyecto Aprobado',
  'En Desarrollo',
  'En Revisión Jurado',
  'Defendido / Aprobado',
]

export const TIPOS_MOVIMIENTO = [
  'Cambio de Programa',
  'Modificación de Inscripción',
  'Reconocimiento de UC',
  'Acreditación por Baremo',
  'Retiro',
  'Suspensión Académica',
  'Reingreso',
]

export const CAUSALES_RETIRO = [
  'Motivos de servicio',
  'Propia solicitud',
  'Motivos de salud',
  'Motivos disciplinarios',
  'Motivos académicos',
]

export const ESTADOS_SOLICITUD = ['Pendiente', 'Aprobado', 'Rechazado']

export const MODALIDADES_GRADO = ['Acto Solemne', 'Grado por Secretaría']

/**
 * Recaudos de preinscripción e ingreso según procedencia del título previo
 * (Reglamento 2022, artículos 50, 51 y 52).
 */
export const RECAUDOS_ADMISION = [
  {
    key: 'cedulaIdentidad',
    label: 'Copia de cédula de identidad',
    requeridoPara: ['UNEFA', 'Nacional', 'Extranjero'],
  },
  {
    key: 'recordONotas',
    label: 'Récord académico o notas certificadas de pregrado',
    requeridoPara: ['UNEFA', 'Nacional', 'Extranjero'],
  },
  {
    key: 'tituloCertificado',
    label: 'Certificación del título académico universitario',
    requeridoPara: ['Nacional', 'Extranjero'],
  },
  {
    key: 'resumenCurricular',
    label: 'Resumen curricular (máx. 2 páginas)',
    requeridoPara: ['UNEFA', 'Nacional', 'Extranjero'],
  },
  {
    key: 'cartaExposicionMotivos',
    label: 'Carta de exposición de motivos',
    requeridoPara: ['UNEFA', 'Nacional', 'Extranjero'],
  },
  {
    key: 'fotosCarnet',
    label: 'Dos (2) fotos recientes tamaño carnet',
    requeridoPara: ['UNEFA', 'Nacional', 'Extranjero'],
  },
  {
    key: 'comprobanteAranceles',
    label: 'Comprobante de pago de aranceles',
    requeridoPara: ['UNEFA', 'Nacional', 'Extranjero'],
  },
  {
    key: 'registroDefensaIntegral',
    label: 'Copia del Registro para la Defensa Integral de la Nación',
    requeridoPara: ['UNEFA', 'Nacional', 'Extranjero'],
  },
  {
    key: 'partidaNacimientoDatosFiliatorios',
    label: 'Partida de nacimiento o datos filiatorios (SAIME/CNE)',
    requeridoPara: ['Nacional', 'Extranjero'],
  },
  {
    key: 'cartasRecomendacion',
    label: 'Dos (2) cartas de recomendación académica con soportes',
    requeridoPara: ['Extranjero'],
  },
  {
    key: 'apostillaYTraduccion',
    label: 'Documentos apostillados/legalizados y traducidos al español',
    requeridoPara: ['Extranjero'],
  },
  {
    key: 'estadiaLegalOConvenio',
    label: 'Documento de estadía legal en el país o copia de convenio',
    requeridoPara: ['Extranjero'],
  },
]

export const REQUISITOS_GRADO = [
  {
    key: 'cargaAcademicaAprobada',
    label: 'Carga académica total aprobada dentro del lapso de permanencia',
  },
  {
    key: 'trabajoOTesisAprobado',
    label: 'Trabajo de Grado o Tesis de Grado aprobado y acta suscrita',
  },
  {
    key: 'arancelesGraduacion',
    label: 'Aranceles de graduación cancelados',
  },
  {
    key: 'ejemplarBibliotecaCD',
    label: 'Ejemplar digital (PDF) y acta en CD consignados en biblioteca',
  },
  {
    key: 'solvenciaPostgrado',
    label: 'Solvencia académico-administrativa de postgrado en expediente',
  },
  {
    key: 'actaGradoFirmada',
    label: 'Acta de grado firmada',
  },
  {
    key: 'sinProcesoDisciplinario',
    label: 'Libre de procesos disciplinarios o sanciones pendientes',
  },
]

/**
 * Umbrales cuantitativos y reglas numéricas vigentes del Reglamento 2022 y Normativa 2015.
 */
export const REGLAS_NORMATIVAS = {
  INDICE_MINIMO_PERMANENCIA: 14.5,
  INDICE_MINIMO_CAMBIO_PROGRAMA: 15.0,
  NOTA_MINIMA_UC: 14,
  NOTA_MINIMA_IDIOMA: 14,
  NOTA_MINIMA_SUFICIENCIA: 15,
  NOTA_MINIMA_RECONOCIMIENTO: 16,
  NOTA_MINIMA_TRABAJO_TESIS: 16,
  HORAS_MIN_CERTIFICADO_IDIOMA: 80,
  PORCENTAJE_RECONOCIMIENTO_INTERNO_MAX: 60,
  PORCENTAJE_RECONOCIMIENTO_EXTERNO_MAX: 40,
  ANIOS_MAX_RECONOCIMIENTO_UC: 5,
  MAX_CAMBIOS_PROGRAMA: 1,
  MAX_REINGRESOS_ACADEMICOS: 1,
  MAX_REPITENCIA_UC: 1,
  INASISTENCIA_MAX_REPITENCIA_PCT: 25,
}
