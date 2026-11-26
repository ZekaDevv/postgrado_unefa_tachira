import { useCallback, useMemo, useSyncExternalStore } from 'react'
import participantesMock from '../../data/participantesMock.json'
import {
  PROGRAMAS_POSTGRADO,
  RECAUDOS_ADMISION,
  REGLAS_NORMATIVAS,
  REQUISITOS_GRADO,
} from './participantesConstants'

const STORAGE_KEY = 'unefa-postgrado-participantes-v3'

const DEFAULT_RECAUDOS = RECAUDOS_ADMISION.reduce((acc, item) => {
  acc[item.key] = false
  return acc
}, {})

const DEFAULT_REQUISITOS_GRADO = REQUISITOS_GRADO.reduce((acc, item) => {
  acc[item.key] = item.key === 'sinProcesoDisciplinario'
  return acc
}, {})

function normalizeRecord(record) {
  const origenTitulo =
    record.origenTitulo === 'Nacional' || record.origenTitulo === 'Extranjero'
      ? record.origenTitulo
      : 'UNEFA'

  let rawTelefono = String(record.telefono ?? '').trim()
  if (rawTelefono.startsWith('+58')) {
    rawTelefono = rawTelefono.replace(/^\+58\s*/, '0').trim()
  }

  const rawRecaudos = record.admision?.recaudos ?? {}
  const recaudos = { ...DEFAULT_RECAUDOS }
  for (const item of RECAUDOS_ADMISION) {
    recaudos[item.key] = Boolean(rawRecaudos[item.key])
  }

  const rawRequisitos = record.egreso?.requisitosGrado ?? {}
  const requisitosGrado = { ...DEFAULT_REQUISITOS_GRADO }
  for (const item of REQUISITOS_GRADO) {
    if (item.key === 'sinProcesoDisciplinario') {
      requisitosGrado[item.key] =
        rawRequisitos[item.key] === undefined
          ? true
          : Boolean(rawRequisitos[item.key])
    } else {
      requisitosGrado[item.key] = Boolean(rawRequisitos[item.key])
    }
  }

  const trajectory = record.trayectoria ?? {}
  const reconocidas = trajectory.unidadesCreditoReconocidas ?? {}

  return {
    id: String(record.id ?? ''),
    expediente: String(record.expediente ?? '').trim(),
    cedula: String(record.cedula ?? '').trim(),
    nombres: String(record.nombres ?? '').trim(),
    apellidos: String(record.apellidos ?? '').trim(),
    telefono: rawTelefono,
    correo: String(record.correo ?? '').trim(),
    origenTitulo,
    tituloPregrado: String(record.tituloPregrado ?? '').trim(),
    universidadOrigen: String(record.universidadOrigen ?? '').trim(),
    esExtranjeroResidente: Boolean(record.esExtranjeroResidente),
    programa: String(record.programa ?? PROGRAMAS_POSTGRADO[0].nombre),
    cohorte: String(record.cohorte ?? '2026-I'),
    periodoIngreso: String(record.periodoIngreso ?? '2026-2'),
    fechaPreinscripcion: record.fechaPreinscripcion ?? null,
    fechaIngreso: record.fechaIngreso ?? null,
    condicionAcademica: String(record.condicionAcademica ?? 'Aspirante'),
    periodoActual: record.periodoActual ?? null,
    terminoActual:
      record.terminoActual === null || record.terminoActual === undefined
        ? null
        : Number(record.terminoActual),
    inscritoPeriodoActual: Boolean(record.inscritoPeriodoActual),
    admision: {
      estado: String(record.admision?.estado ?? 'Preinscrito'),
      fechaEntrevista: record.admision?.fechaEntrevista ?? null,
      puntajeBaremo:
        record.admision?.puntajeBaremo === null ||
        record.admision?.puntajeBaremo === undefined
          ? null
          : Number(record.admision.puntajeBaremo),
      propuestaInvestigacion: {
        tituloTentativo: String(
          record.admision?.propuestaInvestigacion?.tituloTentativo ?? '',
        ).trim(),
        lineaInvestigacion: String(
          record.admision?.propuestaInvestigacion?.lineaInvestigacion ?? '',
        ).trim(),
      },
      recaudos,
      observaciones: String(record.admision?.observaciones ?? '').trim(),
    },
    trayectoria: {
      unidadesCreditoAprobadas: Math.max(
        0,
        Number(trajectory.unidadesCreditoAprobadas ?? 0),
      ),
      unidadesCreditoReconocidas: {
        internas: Math.max(0, Number(reconocidas.internas ?? 0)),
        externas: Math.max(0, Number(reconocidas.externas ?? 0)),
      },
      unidadesCreditoAcreditadas: Math.max(
        0,
        Number(trajectory.unidadesCreditoAcreditadas ?? 0),
      ),
      indiceAcademico: Math.max(
        0,
        Math.min(20, Number(trajectory.indiceAcademico ?? 0)),
      ),
      prorrogaAprobadaAnios: Math.max(
        0,
        Number(trajectory.prorrogaAprobadaAnios ?? 0),
      ),
      idiomaInstrumental: {
        idioma: String(trajectory.idiomaInstrumental?.idioma ?? 'Inglés'),
        estado: String(trajectory.idiomaInstrumental?.estado ?? 'Pendiente'),
        nota:
          trajectory.idiomaInstrumental?.nota === null ||
          trajectory.idiomaInstrumental?.nota === undefined
            ? null
            : Number(trajectory.idiomaInstrumental.nota),
      },
      estudiosIndividualizados: {
        aprobados: Math.max(
          0,
          Number(trajectory.estudiosIndividualizados?.aprobados ?? 0),
        ),
        enCurso: Boolean(trajectory.estudiosIndividualizados?.enCurso),
      },
      investigacion: {
        etapa: String(trajectory.investigacion?.etapa ?? 'Sin iniciar'),
        tituloTrabajo: String(
          trajectory.investigacion?.tituloTrabajo ?? '',
        ).trim(),
        lineaInvestigacion: String(
          trajectory.investigacion?.lineaInvestigacion ?? '',
        ).trim(),
        tutorNombre: String(
          trajectory.investigacion?.tutorNombre ?? '',
        ).trim(),
      },
      asignaturasCursadas: Array.isArray(trajectory.asignaturasCursadas)
        ? trajectory.asignaturasCursadas.map((item) => ({
            codigo: String(item.codigo ?? '').trim(),
            nombre: String(item.nombre ?? '').trim(),
            uc: Math.max(0, Number(item.uc ?? 0)),
            periodo: String(item.periodo ?? '').trim(),
            calificacion:
              item.calificacion === null || item.calificacion === undefined
                ? null
                : Number(item.calificacion),
            estado: String(item.estado ?? 'Cursando'),
            intento: Number(item.intento ?? 1),
            inasistenciaPct: Math.max(0, Number(item.inasistenciaPct ?? 0)),
            pruebaSuficiencia: Boolean(item.pruebaSuficiencia),
          }))
        : [],
    },
    movimientos: Array.isArray(record.movimientos)
      ? record.movimientos.map((mov) => ({
          id: String(mov.id ?? ''),
          tipo: String(mov.tipo ?? 'Retiro'),
          causal: mov.causal ?? null,
          programaDestino: mov.programaDestino ?? null,
          fechaSolicitud: String(mov.fechaSolicitud ?? ''),
          periodo: String(mov.periodo ?? ''),
          motivo: String(mov.motivo ?? '').trim(),
          estado: String(mov.estado ?? 'Pendiente'),
          resolucion: String(mov.resolucion ?? '').trim(),
          fechaResolucion: mov.fechaResolucion ?? null,
        }))
      : [],
    cambiosProgramaRealizados: Math.max(
      0,
      Number(record.cambiosProgramaRealizados ?? 0),
    ),
    reingresosAcademicosRealizados: Math.max(
      0,
      Number(record.reingresosAcademicosRealizados ?? 0),
    ),
    egreso: {
      elegibleGrado: Boolean(record.egreso?.elegibleGrado),
      modalidadGrado: record.egreso?.modalidadGrado ?? null,
      fechaEgreso: record.egreso?.fechaEgreso ?? null,
      requisitosGrado,
    },
  }
}

function loadInitialRecords() {
  const fallback = participantesMock.map(normalizeRecord)
  if (typeof window === 'undefined') return fallback

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed) || parsed.length === 0) return fallback
    return parsed.map(normalizeRecord)
  } catch {
    return fallback
  }
}

let recordsStore = loadInitialRecords()
const listeners = new Set()

function persistStore(nextRecords) {
  recordsStore = nextRecords
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRecords))
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return recordsStore
}

function generateNextId(records, prefix = 'PART') {
  const pattern = new RegExp(`^${prefix}-(\\d+)$`, 'i')
  const maxNumber = records.reduce((max, item) => {
    const match = pattern.exec(item.id)
    if (!match) return max
    const parsed = Number.parseInt(match[1], 10)
    return Number.isNaN(parsed) ? max : Math.max(max, parsed)
  }, 0)
  return `${prefix}-${String(maxNumber + 1).padStart(3, '0')}`
}

function generateNextExpediente(records) {
  const year = new Date().getFullYear()
  const maxSeq = records.reduce((max, item) => {
    const match = /^EXP-\d{4}-(\d+)$/i.exec(item.expediente)
    if (!match) return max
    const parsed = Number.parseInt(match[1], 10)
    return Number.isNaN(parsed) ? max : Math.max(max, parsed)
  }, 0)
  return `EXP-${year}-${String(maxSeq + 1).padStart(3, '0')}`
}

export function getNombreCompleto(participante) {
  if (!participante) return ''
  return `${participante.nombres ?? ''} ${participante.apellidos ?? ''}`.trim()
}

export function getApellidosYNombres(participante) {
  if (!participante) return ''
  const apellidos = String(participante.apellidos ?? '').trim()
  const nombres = String(participante.nombres ?? '').trim()
  if (apellidos && nombres) return `${apellidos}, ${nombres}`
  return apellidos || nombres || '—'
}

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
  if (internas > 0) {
    return `${internas} UC internas (UNEFA)`
  }
  if (externas > 0) {
    return `${externas} UC externas`
  }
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
  if (estado === 'Cursando Curso') {
    return 'Cursando idioma'
  }
  return 'Pendiente'
}

/**
 * Devuelve la lista exacta de recaudos obligatorios según el origen del título
 */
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

/**
 * Calcula la vigencia del tiempo máximo de permanencia (Art. 74: 4 años maestrías,
 * 5 años doctorados + prórroga aprobada si aplica).
 */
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

  return {
    estado,
    aniosPermitidos,
    fechaLimite,
    mesesRestantes,
  }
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

/**
 * Valida requisitos reglamentarios para solicitar cambio de programa (Arts. 75–76).
 */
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

/**
 * Evalúa las alertas activas de un participante para las 3 vistas.
 */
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

  const enRepitenciaRiesgo = participante.trayectoria?.asignaturasCursadas?.some(
    (a) =>
      a.intento > 1 &&
      a.estado === 'Cursando' &&
      a.inasistenciaPct >= 15,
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

export function useParticipantes() {
  const participantes = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getSnapshot,
  )

  const stats = useMemo(() => {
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
        sum +
        p.movimientos.filter((mov) => mov.estado === 'Pendiente').length,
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
  }, [participantes])

  const addParticipante = useCallback((nuevoRegistro) => {
    const id = generateNextId(recordsStore, 'PART')
    const expediente =
      nuevoRegistro.expediente?.trim() || generateNextExpediente(recordsStore)
    const created = normalizeRecord({
      ...nuevoRegistro,
      id,
      expediente,
      fechaPreinscripcion:
        nuevoRegistro.fechaPreinscripcion ||
        new Date().toISOString().slice(0, 10),
    })
    persistStore([created, ...recordsStore])
    return created
  }, [])

  const updateParticipante = useCallback((id, datosActualizados) => {
    let updatedRecord = null
    const nextRecords = recordsStore.map((item) => {
      if (item.id !== id) return item
      updatedRecord = normalizeRecord({
        ...item,
        ...datosActualizados,
        id: item.id,
        expediente: item.expediente,
      })
      return updatedRecord
    })
    if (updatedRecord) persistStore(nextRecords)
    return updatedRecord
  }, [])

  const toggleRecaudoAdmision = useCallback((id, recaudoKey) => {
    const nextRecords = recordsStore.map((item) => {
      if (item.id !== id) return item
      return normalizeRecord({
        ...item,
        admision: {
          ...item.admision,
          recaudos: {
            ...item.admision.recaudos,
            [recaudoKey]: !item.admision.recaudos[recaudoKey],
          },
        },
      })
    })
    persistStore(nextRecords)
  }, [])

  const cambiarEstadoAdmision = useCallback((id, nuevoEstado, extra = {}) => {
    const today = new Date().toISOString().slice(0, 10)
    const nextRecords = recordsStore.map((item) => {
      if (item.id !== id) return item
      const esAdmitido = nuevoEstado === 'Admitido'
      return normalizeRecord({
        ...item,
        fechaIngreso: esAdmitido ? item.fechaIngreso || today : item.fechaIngreso,
        condicionAcademica: esAdmitido
          ? item.condicionAcademica === 'Aspirante'
            ? 'Activo'
            : item.condicionAcademica
          : item.condicionAcademica,
        periodoActual: esAdmitido
          ? item.periodoActual || item.periodoIngreso
          : item.periodoActual,
        terminoActual: esAdmitido ? item.terminoActual || 1 : item.terminoActual,
        inscritoPeriodoActual: esAdmitido ? true : item.inscritoPeriodoActual,
        admision: {
          ...item.admision,
          estado: nuevoEstado,
          ...extra,
        },
      })
    })
    persistStore(nextRecords)
  }, [])

  const registrarMovimiento = useCallback((participanteId, movimiento) => {
    const allMovs = recordsStore.flatMap((p) => p.movimientos)
    const movId = generateNextId(allMovs, 'MOV')
    const createdMov = {
      id: movId,
      fechaSolicitud: new Date().toISOString().slice(0, 10),
      estado: 'Pendiente',
      resolucion: '',
      fechaResolucion: null,
      ...movimiento,
    }

    const nextRecords = recordsStore.map((item) => {
      if (item.id !== participanteId) return item
      return normalizeRecord({
        ...item,
        movimientos: [createdMov, ...item.movimientos],
      })
    })
    persistStore(nextRecords)
    return createdMov
  }, [])

  const resolverMovimiento = useCallback(
    (participanteId, movimientoId, nuevoEstado, resolucion = '') => {
      const today = new Date().toISOString().slice(0, 10)
      const nextRecords = recordsStore.map((item) => {
        if (item.id !== participanteId) return item

        let movimientoAprobado = null
        const nextMovimientos = item.movimientos.map((mov) => {
          if (mov.id !== movimientoId) return mov
          const updated = {
            ...mov,
            estado: nuevoEstado,
            resolucion: resolucion || mov.resolucion,
            fechaResolucion: today,
          }
          if (nuevoEstado === 'Aprobado') {
            movimientoAprobado = updated
          }
          return updated
        })

        let nextCondicion = item.condicionAcademica
        let nextPrograma = item.programa
        let nextCambios = item.cambiosProgramaRealizados
        let nextReingresos = item.reingresosAcademicosRealizados

        if (movimientoAprobado) {
          if (movimientoAprobado.tipo === 'Retiro') {
            nextCondicion = 'Retirado'
          } else if (movimientoAprobado.tipo === 'Suspensión Académica') {
            nextCondicion = 'Suspendido'
          } else if (movimientoAprobado.tipo === 'Reingreso') {
            const fueRetiroAcademico =
              item.condicionAcademica === 'Suspendido' ||
              item.movimientos.some(
                (m) =>
                  m.estado === 'Aprobado' &&
                  (m.tipo === 'Suspensión Académica' ||
                    (m.tipo === 'Retiro' &&
                      m.causal === 'Motivos académicos')),
              )
            nextCondicion = 'Activo'
            if (fueRetiroAcademico) {
              nextReingresos += 1
            }
          } else if (
            movimientoAprobado.tipo === 'Cambio de Programa' &&
            movimientoAprobado.programaDestino
          ) {
            nextPrograma = movimientoAprobado.programaDestino
            nextCambios += 1
          }
        }

        return normalizeRecord({
          ...item,
          programa: nextPrograma,
          condicionAcademica: nextCondicion,
          cambiosProgramaRealizados: nextCambios,
          reingresosAcademicosRealizados: nextReingresos,
          movimientos: nextMovimientos,
        })
      })
      persistStore(nextRecords)
    },
    [],
  )

  const toggleRequisitoGrado = useCallback((id, requisitoKey) => {
    const nextRecords = recordsStore.map((item) => {
      if (item.id !== id) return item
      const nextRequisitos = {
        ...item.egreso.requisitosGrado,
        [requisitoKey]: !item.egreso.requisitosGrado[requisitoKey],
      }
      const allCompleted = REQUISITOS_GRADO.every((r) =>
        Boolean(nextRequisitos[r.key]),
      )
      return normalizeRecord({
        ...item,
        condicionAcademica: allCompleted ? 'Egresado' : item.condicionAcademica,
        egreso: {
          ...item.egreso,
          elegibleGrado:
            nextRequisitos.cargaAcademicaAprobada &&
            nextRequisitos.trabajoOTesisAprobado,
          fechaEgreso: allCompleted
            ? item.egreso.fechaEgreso || new Date().toISOString().slice(0, 10)
            : item.egreso.fechaEgreso,
          requisitosGrado: nextRequisitos,
        },
      })
    })
    persistStore(nextRecords)
  }, [])

  const actualizarEgreso = useCallback((id, datosEgreso) => {
    const nextRecords = recordsStore.map((item) => {
      if (item.id !== id) return item
      return normalizeRecord({
        ...item,
        egreso: {
          ...item.egreso,
          ...datosEgreso,
        },
      })
    })
    persistStore(nextRecords)
  }, [])

  return {
    participantes,
    stats,
    addParticipante,
    updateParticipante,
    toggleRecaudoAdmision,
    cambiarEstadoAdmision,
    registrarMovimiento,
    resolverMovimiento,
    toggleRequisitoGrado,
    actualizarEgreso,
  }
}
