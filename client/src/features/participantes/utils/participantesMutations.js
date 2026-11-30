import { generateSequentialId } from '../../../utils/personFormatters'
import { REQUISITOS_GRADO } from '../constants/participantesConstants'
import {
  generateNextExpediente,
  normalizeParticipanteRecord,
} from './participantesNormalizer'

export function buildNewParticipanteRecord(records, nuevoRegistro) {
  const id = generateSequentialId(records, 'PART')
  const expediente =
    nuevoRegistro.expediente?.trim() || generateNextExpediente(records)

  return normalizeParticipanteRecord({
    ...nuevoRegistro,
    id,
    expediente,
    fechaPreinscripcion:
      nuevoRegistro.fechaPreinscripcion ||
      new Date().toISOString().slice(0, 10),
  })
}

export function applyToggleRecaudoAdmision(records, id, recaudoKey) {
  return records.map((item) => {
    if (item.id !== id) return item
    return normalizeParticipanteRecord({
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
}

export function applyCambioEstadoAdmision(
  records,
  id,
  nuevoEstado,
  extra = {},
) {
  const today = new Date().toISOString().slice(0, 10)
  return records.map((item) => {
    if (item.id !== id) return item
    const esAdmitido = nuevoEstado === 'Admitido'
    return normalizeParticipanteRecord({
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
}

export function buildCreatedMovimiento(records, movimiento) {
  const allMovs = records.flatMap((p) => p.movimientos)
  const movId = generateSequentialId(allMovs, 'MOV')
  return {
    id: movId,
    fechaSolicitud: new Date().toISOString().slice(0, 10),
    estado: 'Pendiente',
    resolucion: '',
    fechaResolucion: null,
    ...movimiento,
  }
}

export function applyResolucionMovimiento(
  records,
  participanteId,
  movimientoId,
  nuevoEstado,
  resolucion = '',
) {
  const today = new Date().toISOString().slice(0, 10)
  return records.map((item) => {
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
                (m.tipo === 'Retiro' && m.causal === 'Motivos académicos')),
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

    return normalizeParticipanteRecord({
      ...item,
      programa: nextPrograma,
      condicionAcademica: nextCondicion,
      cambiosProgramaRealizados: nextCambios,
      reingresosAcademicosRealizados: nextReingresos,
      movimientos: nextMovimientos,
    })
  })
}

export function applyToggleRequisitoGrado(records, id, requisitoKey) {
  return records.map((item) => {
    if (item.id !== id) return item
    const nextRequisitos = {
      ...item.egreso.requisitosGrado,
      [requisitoKey]: !item.egreso.requisitosGrado[requisitoKey],
    }
    const allCompleted = REQUISITOS_GRADO.every((r) =>
      Boolean(nextRequisitos[r.key]),
    )
    return normalizeParticipanteRecord({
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
}
