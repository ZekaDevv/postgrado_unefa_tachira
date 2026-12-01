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

export const NIVEL_FILTROS = [
  { id: 'Todos', label: 'Todos' },
  { id: 'Doctorado', label: 'Doctorados' },
  { id: 'Maestría', label: 'Maestrías' },
]

export const UMBRALES_NORMATIVOS = {
  DIAS_HABILES_REVISION_MAESTRIA: 15,
  DIAS_HABILES_REVISION_ESPECIALIZACION: 15,
  DIAS_HABILES_REVISION_DOCTORADO: 20,
  DIAS_HABILES_CORRECCION_PROYECTO: 15,
  DIAS_ENTREGA_TOMO_CORREGIDO: 10,
  DIAS_AVISO_PROXIMO_VENCIMIENTO: 7,
  INDICE_MINIMO_PERMANENCIA: 14.5,
  NOTA_MINIMA_APROBATORIA: 16,
  MESES_AVISO_PERMANENCIA: 9,
  PERMANENCIA_MAXIMA_ANIOS: {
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

export const ALERTA_SEVERIDADES = {
  critica: {
    id: 'critica',
    label: 'Crítica',
    filterLabel: 'Críticas / Vencidas',
    borderLeftClass: 'border-l-danger',
    cardSurfaceClass: 'bg-danger-bg/45 border-danger-border',
    badgeClass: 'bg-danger-bg text-danger border-danger-border',
    dotClass: 'bg-danger',
    accentTextClass: 'text-danger',
    activeFilterClass: 'border-danger bg-danger-bg text-danger',
  },
  preventiva: {
    id: 'preventiva',
    label: 'Preventiva',
    filterLabel: 'Preventivas / Por Vencer',
    borderLeftClass: 'border-l-warning',
    cardSurfaceClass: 'bg-warning-bg/45 border-warning-border',
    badgeClass: 'bg-warning-bg text-warning border-warning-border',
    dotClass: 'bg-warning',
    accentTextClass: 'text-warning',
    activeFilterClass: 'border-warning bg-warning-bg text-warning',
  },
  tramite: {
    id: 'tramite',
    label: 'Trámite',
    filterLabel: 'Trámites Pendientes',
    borderLeftClass: 'border-l-info',
    cardSurfaceClass: 'bg-info-bg/45 border-info-border',
    badgeClass: 'bg-info-bg text-info border-info-border',
    dotClass: 'bg-info',
    accentTextClass: 'text-info',
    activeFilterClass: 'border-info bg-info-bg text-info',
  },
  atendida: {
    id: 'atendida',
    label: 'Atendida',
    filterLabel: 'Atendidas',
    borderLeftClass: 'border-l-success',
    cardSurfaceClass: 'bg-success-bg/40 border-success-border',
    badgeClass: 'bg-success-bg text-success border-success-border',
    dotClass: 'bg-success',
    accentTextClass: 'text-success',
    activeFilterClass: 'border-success bg-success-bg text-success',
  },
}

export const ALERTAS_FILTER_BLOCKS = [
  { id: 'todas', label: 'Todas', severidad: null },
  {
    id: 'critica',
    label: ALERTA_SEVERIDADES.critica.filterLabel,
    severidad: 'critica',
  },
  {
    id: 'preventiva',
    label: ALERTA_SEVERIDADES.preventiva.filterLabel,
    severidad: 'preventiva',
  },
  {
    id: 'tramite',
    label: ALERTA_SEVERIDADES.tramite.filterLabel,
    severidad: 'tramite',
  },
  {
    id: 'atendida',
    label: ALERTA_SEVERIDADES.atendida.filterLabel,
    severidad: 'atendida',
  },
]

export const CONSULTA_360_FILTROS = [
  { id: 'todos', label: 'Todos' },
  { id: 'con_alertas', label: 'Con Alertas' },
  { id: 'en_defensa', label: 'En Fase de Defensa' },
  { id: 'sin_tutor', label: 'Sin Tutor' },
]
