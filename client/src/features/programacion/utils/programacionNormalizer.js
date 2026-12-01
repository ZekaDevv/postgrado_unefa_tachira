import {
  DIA_OFERTA,
  ESTADOS_COHORTE,
  ESTADOS_PERIODO,
  ESTADOS_SECCION,
  PROGRAMAS_CATALOGO,
} from '../constants/programacionConstants'

export function getProgramaById(programaId) {
  return (
    PROGRAMAS_CATALOGO.find((item) => item.id === programaId) ??
    PROGRAMAS_CATALOGO[0]
  )
}

export function parseAulaNumero(rawValue) {
  if (rawValue === null || rawValue === undefined || rawValue === '') return null
  if (typeof rawValue === 'number') {
    return Number.isInteger(rawValue) && rawValue > 0 ? rawValue : null
  }
  const match = /\d+/.exec(String(rawValue))
  if (!match) return null
  const parsed = Number.parseInt(match[0], 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null
}

function normalizeHorariosList(horarios) {
  if (!Array.isArray(horarios)) return []
  return horarios
    .filter((item) => item && typeof item === 'object')
    .map((item) => ({
      dia: DIA_OFERTA,
      horaInicio: String(item.horaInicio ?? '').trim(),
      horaFin: String(item.horaFin ?? '').trim(),
      aulaNumero: parseAulaNumero(item.aulaNumero),
    }))
}

export function normalizePeriodoRecord(raw) {
  const nowIso = new Date().toISOString()
  const fechas = raw?.fechas ?? {}
  return {
    id: String(raw?.id ?? '').trim(),
    codigo: String(raw?.codigo ?? '').trim(),
    nombre: String(raw?.nombre ?? '').trim(),
    estado: ESTADOS_PERIODO.includes(raw?.estado)
      ? raw.estado
      : ESTADOS_PERIODO[0],
    esActivo: Boolean(raw?.esActivo),
    fechas: {
      inicioClases: String(fechas.inicioClases ?? '').trim(),
      finClases: String(fechas.finClases ?? '').trim(),
    },
    observaciones: String(raw?.observaciones ?? '').trim(),
    createdAt: raw?.createdAt ?? nowIso,
    updatedAt: raw?.updatedAt ?? nowIso,
  }
}

export function normalizeCohorteRecord(raw) {
  const nowIso = new Date().toISOString()
  const programa = getProgramaById(raw?.programaId)
  const parsedTermino = Number.parseInt(raw?.termino, 10)
  const parsedCupo = Number.parseInt(raw?.cupoReferencial, 10)

  return {
    id: String(raw?.id ?? '').trim(),
    periodoId: String(raw?.periodoId ?? '').trim(),
    programaId: programa.id,
    programaNombre: String(raw?.programaNombre || programa.nombre).trim(),
    nivelPrograma: String(raw?.nivelPrograma || programa.nivel).trim(),
    codigoCohorte: String(raw?.codigoCohorte ?? '').trim(),
    termino:
      Number.isFinite(parsedTermino) && parsedTermino > 0 ? parsedTermino : 1,
    fechaApertura: String(raw?.fechaApertura ?? '').trim(),
    cupoReferencial:
      Number.isFinite(parsedCupo) && parsedCupo > 0 ? parsedCupo : 25,
    estado: ESTADOS_COHORTE.includes(raw?.estado)
      ? raw.estado
      : ESTADOS_COHORTE[0],
    observaciones: String(raw?.observaciones ?? '').trim(),
    createdAt: raw?.createdAt ?? nowIso,
    updatedAt: raw?.updatedAt ?? nowIso,
  }
}

export function normalizeSeccionRecord(raw) {
  const nowIso = new Date().toISOString()
  const programa = getProgramaById(raw?.programaId)
  const parsedTermino = Number.parseInt(raw?.termino, 10)
  const parsedUc = Number.parseInt(raw?.unidadesCredito, 10)
  const parsedCupo = Number.parseInt(raw?.cupoMaximo, 10)
  const rawDocente = raw?.docente ?? {}

  return {
    id: String(raw?.id ?? '').trim(),
    periodoId: String(raw?.periodoId ?? '').trim(),
    cohorteId: String(raw?.cohorteId ?? '').trim(),
    codigoCohorte: String(raw?.codigoCohorte ?? '').trim(),
    programaId: programa.id,
    programaNombre: String(raw?.programaNombre || programa.nombre).trim(),
    nivelPrograma: String(raw?.nivelPrograma || programa.nivel).trim(),
    termino:
      Number.isFinite(parsedTermino) && parsedTermino > 0 ? parsedTermino : 1,
    codigoAsignatura: String(raw?.codigoAsignatura ?? '')
      .trim()
      .toUpperCase(),
    nombreAsignatura: String(raw?.nombreAsignatura ?? '').trim(),
    seccion: String(raw?.seccion ?? '01').trim() || '01',
    unidadesCredito: Number.isFinite(parsedUc) && parsedUc > 0 ? parsedUc : 3,
    cupoMaximo: Number.isFinite(parsedCupo) && parsedCupo > 0 ? parsedCupo : 25,
    horarios: normalizeHorariosList(raw?.horarios),
    docente: {
      docenteId: String(rawDocente.docenteId ?? '').trim(),
      nombreCompleto: String(rawDocente.nombreCompleto ?? '').trim(),
      gradoAcademico: String(rawDocente.gradoAcademico ?? '').trim(),
      propuestoPorComite: Boolean(rawDocente.propuestoPorComite),
    },
    estado: ESTADOS_SECCION.includes(raw?.estado)
      ? raw.estado
      : ESTADOS_SECCION[0],
    observaciones: String(raw?.observaciones ?? '').trim(),
    createdAt: raw?.createdAt ?? nowIso,
    updatedAt: raw?.updatedAt ?? nowIso,
  }
}
