import bancoTemasMock from '../data/bancoTemasMock.json'

/**
 * Constantes normativas, catálogos de programas, líneas de investigación,
 * banco de temas y estados del flujo de investigación según Reglamento 2022
 * y Normativa de Trabajos de Grado y Tesis Doctorales 2015 de UNEFA.
 */

export const JERARQUIA_GRADOS_ACADEMICOS = {
  Especialización: 1,
  Maestría: 2,
  Doctorado: 3,
  Postdoctorado: 4,
}

export const REGLAS_POR_NIVEL = {
  Especialización: {
    nivel: 'Especialización',
    tipoProducto: 'Trabajo Especial de Grado',
    maxPaginasProyecto: 40,
    ejemplaresProyecto: 4,
    ejemplaresRusticos: 4,
    diasHabilesRevisionProyecto: 15,
    diasHabilesEntregaRusticos: 15,
    diasContinuosDefensaMin: 15,
    diasContinuosDefensaMax: 30,
    diasHabilesCorreccionProyecto: 15,
    diasEntregaTomoCorregido: 10,
    jurado: { incluyeTutor: true, principales: 2, suplentes: 2, minimoExternos: 0 },
    exposicionMinutos: { min: 15, max: 40 },
    copiasActa: 6,
    gradoMinimoTutor: 'Especialización',
  },
  Maestría: {
    nivel: 'Maestría',
    tipoProducto: 'Trabajo de Grado',
    maxPaginasProyecto: 40,
    ejemplaresProyecto: 4,
    ejemplaresRusticos: 5,
    diasHabilesRevisionProyecto: 15,
    diasHabilesEntregaRusticos: 15,
    diasContinuosDefensaMin: 15,
    diasContinuosDefensaMax: 30,
    diasHabilesCorreccionProyecto: 15,
    diasEntregaTomoCorregido: 10,
    jurado: { incluyeTutor: true, principales: 2, suplentes: 2, minimoExternos: 0 },
    exposicionMinutos: { min: 30, max: 45 },
    copiasActa: 6,
    gradoMinimoTutor: 'Maestría',
  },
  Doctorado: {
    nivel: 'Doctorado',
    tipoProducto: 'Tesis Doctoral',
    maxPaginasProyecto: 60,
    ejemplaresProyecto: 6,
    ejemplaresRusticos: 6,
    diasHabilesRevisionProyecto: 20,
    diasHabilesEntregaRusticos: 20,
    diasContinuosDefensaMin: 15,
    diasContinuosDefensaMax: 30,
    diasHabilesCorreccionProyecto: 15,
    diasEntregaTomoCorregido: 10,
    jurado: { incluyeTutor: true, principales: 4, suplentes: 2, minimoExternos: 1 },
    exposicionMinutos: { min: 30, max: 45 },
    copiasActa: 8,
    gradoMinimoTutor: 'Doctorado',
  },
}

export const REGLAS_EVALUACION_INVESTIGACION = {
  ESCALA_MIN: 0,
  ESCALA_MAX: 20,
  NOTA_MINIMA_APROBATORIA: 16,
  MENCIONES_OPCIONALES: ['Honor al Mérito', 'Publicación'],
  DIAS_ALERTA_PROXIMO_VENCIMIENTO: 5,
}

export const PROGRAMAS_INVESTIGACION = [
  {
    id: 'DIE',
    nombre: 'Doctorado en Innovaciones Educativas',
    nivel: 'Doctorado',
    lineasInvestigacion: [
      'Innovación y Tecnología Educativa',
      'Currículo, Didáctica y Gestión del Conocimiento',
    ],
    reglas: REGLAS_POR_NIVEL.Doctorado,
  },
  {
    id: 'DCG',
    nombre: 'Doctorado en Ciencias Gerenciales',
    nivel: 'Doctorado',
    lineasInvestigacion: [
      'Gerencia Estratégica y Desarrollo Organizacional',
      'Seguridad, Defensa Integral y Políticas Públicas',
    ],
    reglas: REGLAS_POR_NIVEL.Doctorado,
  },
  {
    id: 'MCJ',
    nombre: 'Maestría en Ciencias Jurídicas',
    nivel: 'Maestría',
    lineasInvestigacion: [
      'Derecho Público y Constitucional',
      'Derecho Administrativo y Militar',
    ],
    reglas: REGLAS_POR_NIVEL.Maestría,
  },
  {
    id: 'MGA',
    nombre: 'Maestría en Gerencia Ambiental',
    nivel: 'Maestría',
    lineasInvestigacion: [
      'Gestión y Saneamiento Ambiental',
      'Desarrollo Sustentable y Ordenamiento Territorial',
    ],
    reglas: REGLAS_POR_NIVEL.Maestría,
  },
  {
    id: 'MGRH',
    nombre: 'Maestría en Gerencia de Recursos Humanos',
    nivel: 'Maestría',
    lineasInvestigacion: [
      'Gestión del Talento Humano',
      'Comportamiento Organizacional y Liderazgo',
    ],
    reglas: REGLAS_POR_NIVEL.Maestría,
  },
]

export const NOMBRES_PROGRAMAS_INVESTIGACION = PROGRAMAS_INVESTIGACION.map(
  (programa) => programa.nombre,
)

export const LINEAS_INVESTIGACION_POR_PROGRAMA =
  PROGRAMAS_INVESTIGACION.reduce((acc, programa) => {
    acc[programa.nombre] = programa.lineasInvestigacion
    return acc
  }, {})

export const BANCO_TEMAS_INICIAL = bancoTemasMock

export const FASES_INVESTIGACION = [
  {
    id: 'proyectos',
    label: 'Proyectos y Líneas',
    descripcion:
      'Postulación de tema ante Comité Académico, asignación de tutor y desarrollo del proyecto.',
    estados: [
      'Propuesta en Comité',
      'Tema Aprobado',
      'Proyecto en Desarrollo',
      'Proyecto Consignado',
    ],
  },
  {
    id: 'revisiones',
    label: 'Entrevistas y Revisiones',
    descripcion:
      'Designación de jurado, revisión de proyecto/rústicos, correcciones y entrevista privada.',
    estados: [
      'Jurado por Designar',
      'Proyecto en Revisión',
      'Correcciones de Proyecto',
      'Rústico en Revisión',
      'Entrevista Privada',
      'Apto para Defensa',
    ],
  },
  {
    id: 'defensas',
    label: 'Defensas y Veredictos',
    descripcion:
      'Programación de acto de defensa pública, calificación del jurado, menciones y cierre.',
    estados: [
      'Defensa Programada',
      'Suspendida / Reprogramada',
      'Aprobado (Pend. Tomo)',
      'Cerrado / Consignado',
      'No Aprobado',
    ],
  },
]

export const ESTADOS_INVESTIGACION = FASES_INVESTIGACION.flatMap(
  (fase) => fase.estados,
)

export const DICTAMENES_REVISION = [
  'Aprobado sin observaciones',
  'Aprobado con observaciones menores',
  'Requiere correcciones',
  'Rechazado',
]

export const RESULTADOS_ENTREVISTA_PRIVADA = [
  'Apto para Defensa',
  'Correcciones Previas a Defensa',
  'Diferido',
]

export const VEREDICTOS_DEFENSA = [
  'Aprobado',
  'Aprobado con Mención',
  'No Aprobado',
]

export const MOTIVOS_INHIBICION = [
  'Parentesco hasta cuarto grado de consanguinidad o segundo de afinidad',
  'Vínculo laboral o subordinación directa con el participante',
  'Conflicto de interés académico o coautoría previa',
  'Indisponibilidad justificada de agenda institucional',
]

export const MODALIDADES_METODOLOGICAS = [
  'Investigación de Campo',
  'Proyecto Factible',
  'Investigación Documental',
  'Investigación-Acción Participativa',
  'Estudio de Caso',
  'Diseño Tecnológico',
]

