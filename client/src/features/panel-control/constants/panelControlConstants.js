export const NIVEL_FILTROS = [
  { id: 'Todos', label: 'Todos' },
  { id: 'Doctorado', label: 'Doctorados' },
  { id: 'Maestría', label: 'Maestrías' },
]

export const PROGRAMAS_POSTGRADO_CATALOGO = [
  {
    id: 'DIE',
    nombre: 'Doctorado en Innovaciones Educativas',
    nivel: 'Doctorado',
  },
  {
    id: 'DCG',
    nombre: 'Doctorado en Ciencias Gerenciales',
    nivel: 'Doctorado',
  },
  {
    id: 'MCJ',
    nombre: 'Maestría en Ciencias Jurídicas',
    nivel: 'Maestría',
  },
  {
    id: 'MGRH',
    nombre: 'Maestría en Gerencia de Recursos Humanos',
    nivel: 'Maestría',
  },
  {
    id: 'MGA',
    nombre: 'Maestría en Gerencia Ambiental',
    nivel: 'Maestría',
  },
]

export const CONDICIONES_PARTICIPANTE_ACTIVO = new Set([
  'Activo',
  'Solo Trabajo/Tesis',
  'En Riesgo',
])

export const CONDICIONES_ESCOLARIDAD_ACTIVA = new Set(['Activo', 'En Riesgo'])

export const ESTADOS_INVESTIGACION_CERRADOS = new Set([
  'Cerrado / Consignado',
  'No Aprobado',
])

export const PROGRESO_POR_ESTADO_INVESTIGACION = {
  'Propuesta en Comité': 15,
  'Tema Aprobado': 25,
  'Proyecto en Desarrollo': 35,
  'Proyecto Consignado': 45,
  'Jurado por Designar': 55,
  'Proyecto en Revisión': 62,
  'Correcciones de Proyecto': 60,
  'Rústico en Revisión': 72,
  'Entrevista Privada': 80,
  'Apto para Defensa': 85,
  'Defensa Programada': 90,
  'Suspendida / Reprogramada': 82,
  'Aprobado (Pend. Tomo)': 95,
  'Cerrado / Consignado': 100,
  'No Aprobado': 50,
}

export const ALERTA_CATEGORIAS = [
  { id: 'Todas', label: 'Todas' },
  { id: 'Plazos de Investigación', label: 'Plazos de Investigación' },
  { id: 'Permanencia e Índice', label: 'Permanencia e Índice' },
  { id: 'Asignación Académica', label: 'Asignación Académica' },
]

export const REGLAS_ALERTAS_NORMATIVAS = {
  INDICE_MINIMO_PERMANENCIA: 14.5,
  DIAS_ALERTA_PLAZO_INVESTIGACION: 5,
  MESES_ALERTA_PERMANENCIA: 9,
  PERMANENCIA_ANIOS_POR_NIVEL: {
    Especialización: 4,
    Maestría: 4,
    Doctorado: 5,
  },
  PLAZO_REVISION_TEXTO_POR_NIVEL: {
    Especialización: '15 días hábiles',
    Maestría: '15 días hábiles',
    Doctorado: '20 días hábiles',
  },
  PLAZO_CORRECCION_TEXTO: '15 días hábiles',
  PLAZO_TOMO_CORREGIDO_TEXTO: '10 días',
}
