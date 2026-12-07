import { JERARQUIA_GRADOS } from '../constants/programacionConstants'

export function sortPeriodosCronologicamente(periodos = []) {
  return [...periodos].sort((a, b) => {
    const dateCmp = String(b.fechas?.inicioClases ?? '').localeCompare(
      String(a.fechas?.inicioClases ?? ''),
    )
    if (dateCmp !== 0) return dateCmp
    return String(b.codigo ?? '').localeCompare(String(a.codigo ?? ''))
  })
}

export function timeToMinutes(hhmm) {
  const match = /^(\d{2}):(\d{2})$/.exec(String(hhmm ?? '').trim())
  if (!match) return null
  return Number.parseInt(match[1], 10) * 60 + Number.parseInt(match[2], 10)
}

export function horariosSolapan(a, b) {
  if (!a || !b) return false
  const startA = timeToMinutes(a.horaInicio)
  const endA = timeToMinutes(a.horaFin)
  const startB = timeToMinutes(b.horaInicio)
  const endB = timeToMinutes(b.horaFin)
  if (startA === null || endA === null || startB === null || endB === null) {
    return false
  }
  return startA < endB && startB < endA
}

export function isGradoDocenteInferior(gradoDocente, nivelPrograma) {
  if (!gradoDocente || !nivelPrograma) return false
  const rankDoc = JERARQUIA_GRADOS[gradoDocente] ?? 0
  const rankProg = JERARQUIA_GRADOS[nivelPrograma] ?? 0
  return rankDoc > 0 && rankProg > 0 && rankDoc < rankProg
}

export function formatAulaLabel(aulaNumero) {
  if (Number.isInteger(aulaNumero) && aulaNumero > 0) {
    return `Aula ${aulaNumero}`
  }
  return 'Sin aula'
}

export function formatHorarioLine(bloque) {
  const rango =
    bloque.horaInicio && bloque.horaFin
      ? `${bloque.horaInicio} a ${bloque.horaFin}`
      : 'horario por definir'
  return `Sábado ${rango} · ${formatAulaLabel(bloque.aulaNumero)}`
}

export function detectarChoquesHorario(seccion, seccionesPeriodo = []) {
  const choquesDocente = []
  const choquesAula = []

  if (
    !seccion ||
    seccion.estado === 'Suspendida' ||
    seccion.estado === 'Cerrada' ||
    !Array.isArray(seccion.horarios) ||
    seccion.horarios.length === 0
  ) {
    return { choquesDocente, choquesAula }
  }

  const docenteId = seccion.docente?.docenteId ?? ''

  for (const otra of seccionesPeriodo) {
    if (
      otra.id === seccion.id ||
      otra.periodoId !== seccion.periodoId ||
      otra.estado === 'Suspendida' ||
      otra.estado === 'Cerrada'
    ) {
      continue
    }

    for (const bA of seccion.horarios) {
      for (const bB of otra.horarios ?? []) {
        if (!horariosSolapan(bA, bB)) continue

        if (docenteId && otra.docente?.docenteId === docenteId) {
          choquesDocente.push({
            seccionId: otra.id,
            codigoAsignatura: otra.codigoAsignatura,
            seccion: otra.seccion,
            rango: `${bA.horaInicio}–${bA.horaFin}`,
          })
        }

        const aulaA = Number.isInteger(bA.aulaNumero) ? bA.aulaNumero : null
        const aulaB = Number.isInteger(bB.aulaNumero) ? bB.aulaNumero : null
        if (aulaA && aulaB && aulaA === aulaB) {
          choquesAula.push({
            seccionId: otra.id,
            codigoAsignatura: otra.codigoAsignatura,
            seccion: otra.seccion,
            aulaNumero: aulaA,
            rango: `${bA.horaInicio}–${bA.horaFin}`,
          })
        }
      }
    }
  }

  return { choquesDocente, choquesAula }
}

export function evaluarAlertasSeccion(
  seccion,
  { seccionesPeriodo = [], docentesById = {} } = {},
) {
  if (seccion.estado === 'Suspendida' || seccion.estado === 'Cerrada') {
    return {
      alertas: [],
      choques: { choquesDocente: [], choquesAula: [] },
      docenteLive: seccion.docente?.docenteId
        ? (docentesById[seccion.docente.docenteId] ?? null)
        : null,
    }
  }

  const alertas = []
  const docenteId = seccion.docente?.docenteId ?? ''
  const docenteLive = docenteId ? (docentesById[docenteId] ?? null) : null
  const gradoEfectivo =
    docenteLive?.gradoAcademico || seccion.docente?.gradoAcademico || ''

  if (docenteLive && !docenteLive.disponible) {
    alertas.push({
      code: 'DOCENTE_NO_DISPONIBLE',
      severity: 'warning',
      label: 'Docente no disponible',
      detail: `${docenteLive.nombreCompleto} figura como no disponible en Personal Académico.`,
    })
  }

  if (isGradoDocenteInferior(gradoEfectivo, seccion.nivelPrograma)) {
    alertas.push({
      code: 'GRADO_DOCENTE_INFERIOR',
      severity: 'warning',
      label: 'Grado docente inferior',
      detail: `Grado del docente (${gradoEfectivo}) inferior al nivel del programa (${seccion.nivelPrograma}).`,
    })
  }

  const horarios = seccion.horarios ?? []
  const faltaHorario =
    horarios.length === 0 ||
    horarios.some((b) => !b.horaInicio || !b.horaFin || !b.aulaNumero)

  if (faltaHorario) {
    alertas.push({
      code: 'SIN_HORARIO_O_ESPACIO',
      severity: 'warning',
      label: 'Sin horario o aula asignada',
      detail: 'Completa el horario sabatino y la numeración de aula.',
    })
  }

  const choques = detectarChoquesHorario(seccion, seccionesPeriodo)
  if (choques.choquesDocente.length > 0) {
    const first = choques.choquesDocente[0]
    alertas.push({
      code: 'CHOQUE_DOCENTE',
      severity: 'danger',
      label: 'Choque de horario',
      detail: `Coincide el sábado (${first.rango}) con ${first.codigoAsignatura} Sección ${first.seccion}.`,
    })
  }

  if (choques.choquesAula.length > 0) {
    const first = choques.choquesAula[0]
    alertas.push({
      code: 'CHOQUE_AULA',
      severity: 'danger',
      label: 'Choque de aula',
      detail: `Aula ${first.aulaNumero} ocupada el sábado (${first.rango}) por ${first.codigoAsignatura} Sección ${first.seccion}.`,
    })
  }

  return { alertas, choques, docenteLive }
}

export function enrichSeccionesPeriodo(seccionesPeriodo = [], docentesById = {}) {
  return seccionesPeriodo.map((sec) => {
    const { alertas, choques, docenteLive } = evaluarAlertasSeccion(sec, {
      seccionesPeriodo,
      docentesById,
    })
    return {
      ...sec,
      _docenteLive: docenteLive,
      _choques: choques,
      _alertas: alertas,
      _hasAlertas: alertas.length > 0,
    }
  })
}

export function computePeriodoKpis(
  cohortesPeriodo = [],
  enrichedSecciones = [],
) {
  const totalCohortes = cohortesPeriodo.length
  const cohortesEnEscolaridad = cohortesPeriodo.filter(
    (c) => c.estado === 'En Escolaridad',
  ).length

  const activas = enrichedSecciones.filter((s) => s.estado !== 'Suspendida')
  const doctoradoCount = activas.filter(
    (s) => s.nivelPrograma === 'Doctorado',
  ).length
  const maestriaCount = activas.filter(
    (s) => s.nivelPrograma === 'Maestría',
  ).length

  const docentesUnicos = new Set(
    activas.map((s) => s.docente?.docenteId).filter(Boolean),
  )
  const alertasOfertaCount = enrichedSecciones.filter((s) => s._hasAlertas).length

  return {
    totalCohortes,
    cohortesEnEscolaridad,
    totalSeccionesOfertadas: activas.length,
    doctoradoCount,
    maestriaCount,
    docentesAsignadosCount: docentesUnicos.size,
    alertasOfertaCount,
  }
}

export function buildProgramaOfertaResumen(
  programas = [],
  cohortesPeriodo = [],
  seccionesPeriodo = [],
) {
  return programas.map((prog) => {
    const cohortesCount = cohortesPeriodo.filter(
      (c) => c.programaId === prog.id,
    ).length
    const seccionesCount = seccionesPeriodo.filter(
      (s) => s.programaId === prog.id && s.estado !== 'Suspendida',
    ).length

    return {
      ...prog,
      cohortesCount,
      seccionesCount,
    }
  })
}

export function enrichCohortesConInscritos(
  cohortesPeriodo = [],
  participantes = [],
) {
  return cohortesPeriodo.map((coh) => {
    const inscritosCount = participantes.filter(
      (p) =>
        p.programa === coh.programaNombre &&
        p.cohorte === coh.codigoCohorte &&
        p.condicionAcademica !== 'Aspirante' &&
        p.condicionAcademica !== 'Retirado',
    ).length
    return {
      ...coh,
      _inscritosCount: inscritosCount,
    }
  })
}
