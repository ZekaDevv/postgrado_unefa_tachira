import { generateSequentialId } from '../../../utils/personFormatters'
import { DIA_OFERTA } from '../constants/programacionConstants'
import {
  getProgramaById,
  normalizeCohorteRecord,
  normalizePeriodoRecord,
  normalizeSeccionRecord,
  parseAulaNumero,
} from './programacionNormalizer'

export function applyUpsertPeriodo(periodos, form, editingId = null) {
  const nowIso = new Date().toISOString()
  const basePayload = {
    codigo: form.codigo.trim(),
    nombre: form.nombre.trim(),
    estado: form.estado,
    esActivo: Boolean(form.esActivo),
    fechas: {
      inicioClases: form.inicioClases,
      finClases: form.finClases,
    },
    observaciones: form.observaciones.trim(),
    updatedAt: nowIso,
  }

  let saved = null
  let nextPeriodos

  if (editingId) {
    nextPeriodos = periodos.map((item) => {
      if (item.id !== editingId) {
        return basePayload.esActivo ? { ...item, esActivo: false } : item
      }
      saved = normalizePeriodoRecord({
        ...item,
        ...basePayload,
        id: item.id,
        createdAt: item.createdAt,
      })
      return saved
    })
  } else {
    const slug = basePayload.codigo.replace(/[^a-zA-Z0-9-]/g, '-')
    let candidateId = `PER-${slug}`
    if (periodos.some((item) => item.id === candidateId)) {
      candidateId = generateSequentialId(periodos, 'PER')
    }
    saved = normalizePeriodoRecord({
      ...basePayload,
      id: candidateId,
      createdAt: nowIso,
    })
    const cleared = basePayload.esActivo
      ? periodos.map((item) => ({ ...item, esActivo: false }))
      : periodos
    nextPeriodos = [saved, ...cleared]
  }

  return { nextPeriodos, saved }
}

export function applyUpsertCohorte(
  cohortes,
  secciones,
  form,
  periodoId,
  editingId = null,
) {
  const nowIso = new Date().toISOString()
  const programa = getProgramaById(form.programaId)
  const basePayload = {
    periodoId,
    programaId: programa.id,
    programaNombre: programa.nombre,
    nivelPrograma: programa.nivel,
    codigoCohorte: form.codigoCohorte.trim(),
    termino: Number.parseInt(form.termino, 10) || 1,
    fechaApertura: form.fechaApertura,
    cupoReferencial: Number.parseInt(form.cupoReferencial, 10) || 25,
    estado: form.estado,
    observaciones: form.observaciones.trim(),
    updatedAt: nowIso,
  }

  let saved = null
  let nextCohortes
  let nextSecciones = secciones

  if (editingId) {
    nextCohortes = cohortes.map((item) => {
      if (item.id !== editingId) return item
      saved = normalizeCohorteRecord({
        ...item,
        ...basePayload,
        id: item.id,
        createdAt: item.createdAt,
      })
      return saved
    })

    if (saved) {
      nextSecciones = secciones.map((sec) => {
        if (sec.cohorteId !== editingId) return sec
        return normalizeSeccionRecord({
          ...sec,
          programaId: saved.programaId,
          programaNombre: saved.programaNombre,
          nivelPrograma: saved.nivelPrograma,
          codigoCohorte: saved.codigoCohorte,
          termino: saved.termino,
          updatedAt: nowIso,
        })
      })
    }
  } else {
    const id = generateSequentialId(cohortes, 'COH')
    saved = normalizeCohorteRecord({
      ...basePayload,
      id,
      createdAt: nowIso,
    })
    nextCohortes = [saved, ...cohortes]
  }

  return { nextCohortes, nextSecciones, saved }
}

export function applyUpsertSeccion(
  secciones,
  form,
  { periodoId, cohorte, docenteSeleccionado },
  editingId = null,
) {
  const nowIso = new Date().toISOString()
  const basePayload = {
    periodoId,
    cohorteId: cohorte?.id ?? form.cohorteId,
    codigoCohorte: cohorte?.codigoCohorte ?? '',
    programaId: cohorte?.programaId ?? '',
    programaNombre: cohorte?.programaNombre ?? '',
    nivelPrograma: cohorte?.nivelPrograma ?? '',
    termino: cohorte?.termino ?? 1,
    codigoAsignatura: form.codigoAsignatura.trim().toUpperCase(),
    nombreAsignatura: form.nombreAsignatura.trim(),
    seccion: form.seccion.trim(),
    unidadesCredito: Number.parseInt(form.unidadesCredito, 10) || 3,
    cupoMaximo: Number.parseInt(form.cupoMaximo, 10) || 25,
    horarios: form.horarios.map((h) => ({
      dia: DIA_OFERTA,
      horaInicio: h.horaInicio,
      horaFin: h.horaFin,
      aulaNumero: parseAulaNumero(h.aulaNumero),
    })),
    docente: {
      docenteId: docenteSeleccionado?.id ?? '',
      nombreCompleto: docenteSeleccionado?.nombreCompleto ?? '',
      gradoAcademico: docenteSeleccionado?.gradoAcademico ?? '',
      propuestoPorComite: Boolean(form.propuestoPorComite),
    },
    estado: form.estado,
    observaciones: form.observaciones.trim(),
    updatedAt: nowIso,
  }

  let saved = null
  let nextSecciones

  if (editingId) {
    nextSecciones = secciones.map((item) => {
      if (item.id !== editingId) return item
      saved = normalizeSeccionRecord({
        ...item,
        ...basePayload,
        id: item.id,
        createdAt: item.createdAt,
      })
      return saved
    })
  } else {
    const id = generateSequentialId(secciones, 'OFE')
    saved = normalizeSeccionRecord({
      ...basePayload,
      id,
      createdAt: nowIso,
    })
    nextSecciones = [saved, ...secciones]
  }

  return { nextSecciones, saved }
}

export function applyToggleSuspenderSeccion(secciones, seccionId) {
  const nowIso = new Date().toISOString()
  return secciones.map((item) => {
    if (item.id !== seccionId || item.estado === 'Cerrada') return item
    const nextEstado = item.estado === 'Suspendida' ? 'Ofertada' : 'Suspendida'
    return {
      ...item,
      estado: nextEstado,
      updatedAt: nowIso,
    }
  })
}
