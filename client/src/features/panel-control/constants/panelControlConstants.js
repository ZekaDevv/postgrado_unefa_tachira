export const PROGRAMAS_POSTGRADO = [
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
    id: 'MGA',
    nombre: 'Maestría en Gerencia Ambiental',
    nivel: 'Maestría',
  },
  {
    id: 'MGRH',
    nombre: 'Maestría en Gerencia de Recursos Humanos',
    nivel: 'Maestría',
  },
]

export const PROGRAMAS_POR_NIVEL = [
  {
    nivel: 'Doctorados',
    programas: PROGRAMAS_POSTGRADO.filter((p) => p.nivel === 'Doctorado'),
  },
  {
    nivel: 'Maestrías',
    programas: PROGRAMAS_POSTGRADO.filter((p) => p.nivel === 'Maestría'),
  },
]

export const UMBRALES_NORMATIVOS = {
  DIAS_HABILES_REVISION_MAESTRIA: 15,
  DIAS_HABILES_REVISION_ESPECIALIZACION: 15,
  DIAS_HABILES_REVISION_DOCTORADO: 20,
  DIAS_HABILES_CORRECCION_PROYECTO: 15,
  DIAS_ENTREGA_TOMO_CORREGIDO: 10,
  DIAS_AVISO_PROXIMO_VENCIMIENTO: 7,
  INDICE_MINIMO_PERMANENCIA: 14.5,
  MESES_AVISO_PERMANENCIA: 9,
  PERMANENCIA_ANIOS_POR_NIVEL: {
    Especialización: 3,
    Maestría: 4,
    Doctorado: 5,
  },
}

export const CONDICIONES_PARTICIPANTE_ACTIVO = new Set([
  'Activo',
  'Solo Trabajo/Tesis',
  'En Riesgo',
])

export const ESTADOS_INVESTIGACION_CERRADOS = new Set([
  'Cerrado / Consignado',
  'No Aprobado',
])

export const ALERTAS_TABS = [
  { id: 'plazos', label: 'Plazos de Investigación' },
  { id: 'permanencia', label: 'Permanencia e Índice' },
  { id: 'tutoria', label: 'Tutoría y Jurado' },
]
