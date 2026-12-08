import {
  formatIdiomaLabel,
  formatReconocidasLabel,
  getApellidosYNombres,
} from './participantesSelectors'

export const ADMISION_EXPORT_COLUMNS = [
  { id: 'expediente', label: 'Expediente', width: 16, defaultChecked: true },
  { id: 'cedula', label: 'Cédula', width: 15, defaultChecked: true },
  {
    id: 'nombre',
    label: 'Apellidos y Nombres',
    width: 30,
    defaultChecked: true,
  },
  { id: 'programa', label: 'Programa', width: 34, defaultChecked: true },
  { id: 'cohorte', label: 'Cohorte', width: 12, defaultChecked: true },
  { id: 'origen', label: 'Procedencia', width: 16, defaultChecked: true },
  {
    id: 'pregrado',
    label: 'Título y Universidad',
    width: 34,
    defaultChecked: false,
  },
  { id: 'recaudos', label: 'Recaudos', width: 16, defaultChecked: true },
  {
    id: 'baremo',
    label: 'Puntaje Baremo',
    width: 15,
    type: 'number',
    defaultChecked: true,
  },
  {
    id: 'entrevista',
    label: 'Fecha Entrevista',
    width: 16,
    defaultChecked: true,
  },
  {
    id: 'idioma',
    label: 'Idioma Instrumental',
    width: 24,
    defaultChecked: false,
  },
  { id: 'estado', label: 'Estado Admisión', width: 22, defaultChecked: true },
  {
    id: 'propuesta',
    label: 'Propuesta de Investigación',
    width: 38,
    defaultChecked: false,
  },
]

export function extractAdmisionColumnValue(item, colId) {
  switch (colId) {
    case 'expediente':
      return item.expediente
    case 'cedula':
      return item.cedula
    case 'nombre':
      return getApellidosYNombres(item)
    case 'programa':
      return item.programa
    case 'cohorte':
      return item.cohorte
    case 'origen':
      return item.origenTitulo === 'UNEFA'
        ? 'Egresado UNEFA'
        : item.origenTitulo === 'Extranjero'
          ? 'Universidad Extranjera'
          : 'Universidad Nacional'
    case 'pregrado':
      return `${item.tituloPregrado} — ${item.universidadOrigen}`
    case 'recaudos':
      return `${item._recaudos.completed} / ${item._recaudos.total}`
    case 'baremo':
      return item.admision.puntajeBaremo ?? ''
    case 'entrevista':
      return item.admision.fechaEntrevista ?? 'Por programar'
    case 'idioma':
      return formatIdiomaLabel(item.trayectoria.idiomaInstrumental)
    case 'estado':
      return item.admision.estado
    case 'propuesta':
      return item.admision.propuestaInvestigacion.tituloTentativo || '—'
    default:
      return ''
  }
}

export const TRAYECTORIA_EXPORT_COLUMNS = [
  { id: 'expediente', label: 'Expediente', width: 16, defaultChecked: true },
  { id: 'cedula', label: 'Cédula', width: 15, defaultChecked: true },
  {
    id: 'nombre',
    label: 'Apellidos y Nombres',
    width: 30,
    defaultChecked: true,
  },
  { id: 'programa', label: 'Programa', width: 34, defaultChecked: true },
  { id: 'cohorte', label: 'Cohorte', width: 12, defaultChecked: true },
  { id: 'condicion', label: 'Condición', width: 18, defaultChecked: true },
  { id: 'avanceUc', label: 'Avance UC', width: 14, defaultChecked: true },
  {
    id: 'indice',
    label: 'Índice Académico',
    width: 16,
    type: 'decimal',
    defaultChecked: true,
  },
  {
    id: 'permanencia',
    label: 'Permanencia y Límite',
    width: 24,
    defaultChecked: true,
  },
  {
    id: 'idioma',
    label: 'Idioma Instrumental',
    width: 24,
    defaultChecked: true,
  },
  {
    id: 'reconocidas',
    label: 'UC Reconocidas',
    width: 24,
    defaultChecked: false,
  },
  {
    id: 'acreditadas',
    label: 'UC Acreditadas (Baremo)',
    width: 22,
    defaultChecked: false,
  },
  {
    id: 'investigacion',
    label: 'Etapa de Investigación',
    width: 24,
    defaultChecked: false,
  },
  { id: 'alertas', label: 'Alertas Activas', width: 38, defaultChecked: true },
]

export function extractTrayectoriaColumnValue(item, colId) {
  switch (colId) {
    case 'expediente':
      return item.expediente
    case 'cedula':
      return item.cedula
    case 'nombre':
      return getApellidosYNombres(item)
    case 'programa':
      return item.programa
    case 'cohorte':
      return item.cohorte
    case 'condicion':
      return item.condicionAcademica
    case 'avanceUc':
      return `${item.trayectoria.unidadesCreditoAprobadas} / ${item._programaCfg.ucMinimas} UC`
    case 'indice':
      return item.trayectoria.indiceAcademico > 0
        ? item.trayectoria.indiceAcademico
        : ''
    case 'permanencia':
      return item._permanencia.fechaLimite
        ? `${item._permanencia.estado} (${item._permanencia.fechaLimite})`
        : item._permanencia.estado
    case 'idioma':
      return formatIdiomaLabel(item.trayectoria.idiomaInstrumental)
    case 'reconocidas':
      return formatReconocidasLabel(item.trayectoria.unidadesCreditoReconocidas)
    case 'acreditadas':
      return `${item.trayectoria.unidadesCreditoAcreditadas} / ${item._programaCfg.maxAcreditacionUC} máx.`
    case 'investigacion':
      return item.trayectoria.investigacion.etapa
    case 'alertas':
      return item._alertas.length > 0
        ? item._alertas.map((a) => a.mensaje).join(' · ')
        : 'Sin alertas'
    default:
      return ''
  }
}

export const MOVIMIENTOS_EXPORT_COLUMNS = [
  { id: 'movId', label: 'Código', width: 12, defaultChecked: true },
  { id: 'fecha', label: 'Fecha Solicitud', width: 15, defaultChecked: true },
  { id: 'cedula', label: 'Cédula', width: 15, defaultChecked: true },
  {
    id: 'participante',
    label: 'Participante',
    width: 30,
    defaultChecked: true,
  },
  { id: 'programa', label: 'Programa', width: 32, defaultChecked: true },
  { id: 'tipo', label: 'Tipo Movimiento', width: 24, defaultChecked: true },
  { id: 'detalle', label: 'Causal / Destino', width: 28, defaultChecked: true },
  { id: 'periodo', label: 'Período', width: 12, defaultChecked: true },
  { id: 'estado', label: 'Estado', width: 14, defaultChecked: true },
  { id: 'motivo', label: 'Motivo', width: 38, defaultChecked: false },
  { id: 'resolucion', label: 'Resolución', width: 38, defaultChecked: true },
]

export function extractMovimientoColumnValue(row, colId) {
  const { participante, movimiento } = row
  switch (colId) {
    case 'movId':
      return movimiento.id
    case 'fecha':
      return movimiento.fechaSolicitud
    case 'cedula':
      return participante.cedula
    case 'participante':
      return getApellidosYNombres(participante)
    case 'programa':
      return participante.programa
    case 'tipo':
      return movimiento.tipo
    case 'detalle':
      return movimiento.causal || movimiento.programaDestino || '—'
    case 'periodo':
      return movimiento.periodo
    case 'estado':
      return movimiento.estado
    case 'motivo':
      return movimiento.motivo
    case 'resolucion':
      return movimiento.resolucion || 'Pendiente'
    default:
      return ''
  }
}

export const EGRESO_EXPORT_COLUMNS = [
  { id: 'expediente', label: 'Expediente', width: 16, defaultChecked: true },
  { id: 'cedula', label: 'Cédula', width: 15, defaultChecked: true },
  {
    id: 'participante',
    label: 'Participante',
    width: 30,
    defaultChecked: true,
  },
  { id: 'programa', label: 'Programa', width: 34, defaultChecked: true },
  { id: 'cohorte', label: 'Cohorte', width: 12, defaultChecked: true },
  { id: 'avanceUc', label: 'UC Aprobadas', width: 15, defaultChecked: true },
  {
    id: 'indice',
    label: 'Índice Académico',
    width: 16,
    type: 'decimal',
    defaultChecked: true,
  },
  {
    id: 'modalidad',
    label: 'Modalidad de Grado',
    width: 22,
    defaultChecked: true,
  },
  {
    id: 'requisitos',
    label: 'Requisitos Grado',
    width: 18,
    defaultChecked: true,
  },
  { id: 'fechaEgreso', label: 'Fecha Egreso', width: 15, defaultChecked: true },
  { id: 'condicion', label: 'Condición', width: 18, defaultChecked: true },
]

export function extractEgresoColumnValue(item, colId) {
  switch (colId) {
    case 'expediente':
      return item.expediente
    case 'cedula':
      return item.cedula
    case 'participante':
      return getApellidosYNombres(item)
    case 'programa':
      return item.programa
    case 'cohorte':
      return item.cohorte
    case 'avanceUc':
      return `${item.trayectoria.unidadesCreditoAprobadas} / ${item._programaCfg.ucMinimas} UC`
    case 'indice':
      return item.trayectoria.indiceAcademico > 0
        ? item.trayectoria.indiceAcademico
        : ''
    case 'modalidad':
      return item.egreso.modalidadGrado || 'Por definir'
    case 'requisitos':
      return `${item._reqGrado.completed} / ${item._reqGrado.total}`
    case 'fechaEgreso':
      return item.egreso.fechaEgreso || 'Pendiente'
    case 'condicion':
      return item.condicionAcademica
    default:
      return ''
  }
}
