import {
  getApellidosYNombres,
  getNombreCompleto,
} from '../../../utils/personFormatters'
import {
  PROGRAMAS_POSTGRADO,
  RECAUDOS_ADMISION,
  REGLAS_NORMATIVAS,
  REQUISITOS_GRADO,
} from '../constants/participantesConstants'

export { getApellidosYNombres, getNombreCompleto }

export function getProgramaConfig(nombrePrograma) {
  return (
    PROGRAMAS_POSTGRADO.find((p) => p.nombre === nombrePrograma) ??
    PROGRAMAS_POSTGRADO[0]
  )
}

export function formatReconocidasLabel(reconocidas) {
  const internas = Number(reconocidas?.internas ?? 0)
  const externas = Number(reconocidas?.externas ?? 0)
  if (internas > 0 && externas > 0) {
    return `${internas} UC internas · ${externas} UC externas`
  }
  if (internas > 0) return `${internas} UC internas (UNEFA)`
  if (externas > 0) return `${externas} UC externas`
  return 'Ninguna'
}

export function formatIdiomaLabel(idiomaInstrumental) {
  const estado = idiomaInstrumental?.estado ?? 'Pendiente'
  const nota = idiomaInstrumental?.nota
  if (estado === 'Aprobado (Suficiencia)') {
    return nota !== null && nota !== undefined
      ? `Prueba de suficiencia (${nota} pts)`
      : 'Prueba de suficiencia'
  }
  if (estado === 'Aprobado (Certificado 80h)') {
    return 'Certificado universitario (≥ 80 h)'
  }
  if (estado === 'Cursando Curso') return 'Cursando idioma'
  return 'Pendiente'
}

export function getRecaudosRequeridosPorOrigen(
  origenTitulo,
  esExtranjeroResidente = false,
) {
  return RECAUDOS_ADMISION.filter((item) => {
    if (!item.requeridoPara.includes(origenTitulo)) return false
    if (item.key === 'estadiaLegalOConvenio' && !esExtranjeroResidente) {
      return false
    }
    return true
  })
}

export function getRecaudosAdmisionResumen(participante) {
  if (!participante) {
    return { completed: 0, total: 0, isComplete: false, faltantes: [] }
  }
  const requeridos = getRecaudosRequeridosPorOrigen(
    participante.origenTitulo,
    participante.esExtranjeroResidente,
  )
  const completed = requeridos.filter((item) =>
    Boolean(participante.admision?.recaudos?.[item.key]),
  ).length
  const faltantes = requeridos.filter(
    (item) => !participante.admision?.recaudos?.[item.key],
  )

  return {
    completed,
    total: requeridos.length,
    isComplete: completed === requeridos.length,
    faltantes,
  }
}

export function getPermanenciaResumen(participante, referenceDate = new Date()) {
  if (!participante?.fechaIngreso) {
    return {
      estado: 'No aplica',
      aniosPermitidos: getProgramaConfig(participante?.programa)
        .permanenciaMaxAnios,
      fechaLimite: null,
      mesesRestantes: null,
    }
  }

  const programaCfg = getProgramaConfig(participante.programa)
  const aniosPermitidos =
    programaCfg.permanenciaMaxAnios +
    (participante.trayectoria?.prorrogaAprobadaAnios ?? 0)

  const ingreso = new Date(`${participante.fechaIngreso}T00:00:00`)
  const limite = new Date(ingreso)
  limite.setFullYear(limite.getFullYear() + aniosPermitidos)

  const diffMs = limite.getTime() - referenceDate.getTime()
  const mesesRestantes = Math.round(diffMs / (1000 * 60 * 60 * 24 * 30.4375))
  const fechaLimite = limite.toISOString().slice(0, 10)

  let estado = 'Vigente'
  if (participante.condicionAcademica === 'Egresado') {
    estado = 'Culminado'
  } else if (mesesRestantes < 0) {
    estado = 'Vencida'
  } else if (mesesRestantes <= 9) {
    estado = 'Por vencer'
  }

  return { estado, aniosPermitidos, fechaLimite, mesesRestantes }
}

export function getRequisitosGradoResumen(participante) {
  if (!participante) {
    return { completed: 0, total: REQUISITOS_GRADO.length, isComplete: false }
  }
  const reqs = participante.egreso?.requisitosGrado ?? {}
  const completed = REQUISITOS_GRADO.filter((item) =>
    Boolean(reqs[item.key]),
  ).length

  return {
    completed,
    total: REQUISITOS_GRADO.length,
    isComplete: completed === REQUISITOS_GRADO.length,
  }
}

export function puedeCambiarPrograma(participante) {
  if (!participante) return { permitido: false, motivo: 'Registro inválido.' }
  if (
    participante.cambiosProgramaRealizados >=
    REGLAS_NORMATIVAS.MAX_CAMBIOS_PROGRAMA
  ) {
    return {
      permitido: false,
      motivo: 'Ya utilizó el único cambio de programa permitido.',
    }
  }
  if (
    (participante.trayectoria?.indiceAcademico ?? 0) <
    REGLAS_NORMATIVAS.INDICE_MINIMO_CAMBIO_PROGRAMA
  ) {
    return {
      permitido: false,
      motivo: `Requiere índice acumulado ≥ ${REGLAS_NORMATIVAS.INDICE_MINIMO_CAMBIO_PROGRAMA.toFixed(2)}.`,
    }
  }
  const tieneReprobadaReciente =
    participante.trayectoria?.asignaturasCursadas?.some(
      (a) => a.estado === 'Reprobada',
    )
  if (tieneReprobadaReciente) {
    return {
      permitido: false,
      motivo: 'No debe tener unidades curriculares reprobadas.',
    }
  }
  return {
    permitido: true,
    motivo: 'Cumple los requisitos para el cambio de programa.',
  }
}

export function puedeReingresar(participante) {
  if (!participante) return { permitido: false, motivo: 'Registro inválido.' }
  const permanencia = getPermanenciaResumen(participante)
  if (permanencia.estado === 'Vencida') {
    return {
      permitido: false,
      motivo: `El tiempo máximo de permanencia venció el ${permanencia.fechaLimite}.`,
    }
  }
  const fueAcademico =
    participante.condicionAcademica === 'Suspendido' ||
    participante.movimientos.some(
      (m) =>
        m.estado === 'Aprobado' &&
        (m.tipo === 'Suspensión Académica' ||
          (m.tipo === 'Retiro' && m.causal === 'Motivos académicos')),
    )
  if (
    fueAcademico &&
    participante.reingresosAcademicosRealizados >=
      REGLAS_NORMATIVAS.MAX_REINGRESOS_ACADEMICOS
  ) {
    return {
      permitido: false,
      motivo:
        'Ya agotó el único reingreso permitido tras retiro o suspensión académica.',
    }
  }
  return {
    permitido: true,
    motivo: 'Elegible para reingreso dentro del tiempo máximo de permanencia.',
  }
}

export function getAlertasParticipante(participante) {
  if (!participante) return []
  const alertas = []

  if (participante.condicionAcademica === 'Aspirante') {
    const recaudos = getRecaudosAdmisionResumen(participante)
    if (!recaudos.isComplete && participante.admision?.estado !== 'Anulado') {
      alertas.push({
        nivel: 'warning',
        area: 'admision',
        mensaje: `Faltan ${recaudos.total - recaudos.completed} recaudos de ingreso`,
      })
    }
    return alertas
  }

  const indice = participante.trayectoria?.indiceAcademico ?? 0
  if (
    participante.condicionAcademica !== 'Egresado' &&
    indice > 0 &&
    indice < REGLAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA
  ) {
    alertas.push({
      nivel: 'danger',
      area: 'trayectoria',
      mensaje: `Índice (${indice.toFixed(2)}) bajo el mínimo de permanencia (14,50)`,
    })
  }

  const permanencia = getPermanenciaResumen(participante)
  if (permanencia.estado === 'Vencida') {
    alertas.push({
      nivel: 'danger',
      area: 'trayectoria',
      mensaje: `Permanencia máxima vencida (${permanencia.fechaLimite})`,
    })
  } else if (permanencia.estado === 'Por vencer') {
    alertas.push({
      nivel: 'warning',
      area: 'trayectoria',
      mensaje: `Permanencia próxima a vencer (${permanencia.mesesRestantes} meses)`,
    })
  }

  const enRepitenciaRiesgo =
    participante.trayectoria?.asignaturasCursadas?.some(
      (a) =>
        a.intento > 1 && a.estado === 'Cursando' && a.inasistenciaPct >= 15,
    )
  if (enRepitenciaRiesgo) {
    alertas.push({
      nivel: 'warning',
      area: 'trayectoria',
      mensaje: 'Inasistencia elevada en unidad curricular repetida (límite 25%)',
    })
  }

  const movimientosPendientes =
    participante.movimientos?.filter((m) => m.estado === 'Pendiente') ?? []
  if (movimientosPendientes.length === 1) {
    alertas.push({
      nivel: 'info',
      area: 'movimientos',
      mensaje: `Solicitud pendiente: ${movimientosPendientes[0].tipo}`,
    })
  } else if (movimientosPendientes.length > 1) {
    const tipos = movimientosPendientes.map((m) => m.tipo).join(', ')
    alertas.push({
      nivel: 'info',
      area: 'movimientos',
      mensaje: `${movimientosPendientes.length} solicitudes pendientes: ${tipos}`,
    })
  }

  return alertas
}

export function computeParticipantesStats(participantes) {
  const aspirantes = participantes.filter(
    (p) => p.condicionAcademica === 'Aspirante',
  )
  const cursantes = participantes.filter(
    (p) =>
      p.condicionAcademica !== 'Aspirante' &&
      p.condicionAcademica !== 'Egresado',
  )
  const activos = participantes.filter(
    (p) =>
      p.condicionAcademica === 'Activo' ||
      p.condicionAcademica === 'Solo Trabajo/Tesis',
  )
  const enRiesgo = participantes.filter(
    (p) =>
      p.condicionAcademica === 'En Riesgo' ||
      p.condicionAcademica === 'Suspendido' ||
      (p.condicionAcademica !== 'Aspirante' &&
        p.condicionAcademica !== 'Egresado' &&
        p.trayectoria.indiceAcademico > 0 &&
        p.trayectoria.indiceAcademico <
          REGLAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA),
  )
  const egresadosOCandidatos = participantes.filter(
    (p) => p.condicionAcademica === 'Egresado' || p.egreso.elegibleGrado,
  )
  const movimientosPendientes = participantes.reduce(
    (sum, p) =>
      sum + p.movimientos.filter((mov) => mov.estado === 'Pendiente').length,
    0,
  )

  return {
    total: participantes.length,
    aspirantes: aspirantes.length,
    aspirantesEntrevista: aspirantes.filter(
      (p) => p.admision.estado === 'Entrevista Programada',
    ).length,
    aspirantesRecaudosIncompletos: aspirantes.filter(
      (p) => !getRecaudosAdmisionResumen(p).isComplete,
    ).length,
    cursantes: cursantes.length,
    activos: activos.length,
    soloTrabajoTesis: participantes.filter(
      (p) => p.condicionAcademica === 'Solo Trabajo/Tesis',
    ).length,
    enRiesgo: enRiesgo.length,
    retirados: participantes.filter((p) => p.condicionAcademica === 'Retirado')
      .length,
    egresadosOCandidatos: egresadosOCandidatos.length,
    movimientosPendientes,
  }
}
