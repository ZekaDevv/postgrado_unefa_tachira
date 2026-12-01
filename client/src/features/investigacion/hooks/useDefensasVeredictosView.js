import { useCallback, useMemo, useState } from 'react'
import { getNombreCompleto } from '../../../utils/personFormatters'
import { matchesSearchQuery } from '../../../utils/search'
import {
  filterExpedientesPorFase,
  numeroALetrasCalificacion,
} from '../utils/investigacionSelectors'

export const ESTADOS_FASE_DEFENSAS = [
  'Apto para Defensa',
  'Defensa Programada',
  'Suspendida / Reprogramada',
  'Aprobado (Pend. Tomo)',
  'Cerrado / Consignado',
  'No Aprobado',
]

export const TABS_DEFENSAS = [
  { id: 'todos', label: 'Todos los expedientes', estados: null },
  {
    id: 'porProgramar',
    label: 'Por programar defensa',
    estados: ['Apto para Defensa', 'Suspendida / Reprogramada'],
  },
  {
    id: 'programadas',
    label: 'Defensas programadas',
    estados: ['Defensa Programada'],
  },
  {
    id: 'pendienteTomo',
    label: 'Pendientes por tomo corregido',
    estados: ['Aprobado (Pend. Tomo)'],
  },
  {
    id: 'cerrados',
    label: 'Cerrados y evaluados',
    estados: ['Cerrado / Consignado', 'No Aprobado'],
  },
]

const ESTADO_CIERRE_FORMAL = {
  'Apto para Defensa': 'Apto para defensa',
  'Defensa Programada': 'Defensa programada',
  'Suspendida / Reprogramada': 'Suspendida y reprogramada',
  'Aprobado (Pend. Tomo)': 'Pendiente de tomo corregido (10 días)',
  'Cerrado / Consignado': 'Cerrado y consignado en Secretaría',
  'No Aprobado': 'No aprobado',
}

export function formatEstadoCierreFormal(estado) {
  return ESTADO_CIERRE_FORMAL[estado] ?? estado
}

export function formatVeredictoFormal(veredicto) {
  if (!veredicto || !veredicto.resultado) {
    return { evaluado: false, calificacionTexto: '', veredictoTexto: 'Pendiente de evaluación' }
  }

  const notaDefinitiva =
    veredicto.notaDefinitiva ??
    (veredicto.notaFinal !== null && veredicto.notaFinal !== undefined
      ? Math.round(Number(veredicto.notaFinal))
      : null)

  const notaEnLetras =
    veredicto.notaEnLetras ||
    (notaDefinitiva !== null ? numeroALetrasCalificacion(notaDefinitiva) : '')

  const calificacionTexto =
    notaDefinitiva !== null ? `${notaDefinitiva} — ${notaEnLetras}` : ''

  let veredictoTexto = veredicto.resultado
  if (veredicto.menciones?.length > 0) {
    veredictoTexto = `Aprobado con mención ${veredicto.menciones.join(' y ')}`
  } else if (veredicto.resultado === 'No Aprobado') {
    veredictoTexto = 'No Aprobado'
  }

  return { evaluado: true, calificacionTexto, veredictoTexto }
}

export function getJuradoDefensaDetalle(expediente) {
  const activos = (expediente?.jurado?.principales ?? []).filter(
    (m) => !m.inhibido,
  )
  const presIdx = activos.findIndex((m) => m.rolJurado === 'Presidente')
  const idxPres = presIdx >= 0 ? presIdx : 0
  const presidenteItem = activos[idxPres] ?? null
  const otrosPrincipales = activos.filter((_, idx) => idx !== idxPres)

  const formatMiembro = (miembro) => {
    if (!miembro) return ''
    const base = getNombreCompleto(miembro)
    const ext = miembro.procedencia === 'Externo' ? ' (Externo)' : ''
    const sust = miembro.sustituyoA
      ? ` — Suplente en sustitución de ${miembro.sustituyoA}`
      : ''
    return `${base}${ext}${sust}`
  }

  return {
    presidente: formatMiembro(presidenteItem),
    tutor: expediente?.tutor ? getNombreCompleto(expediente.tutor) : 'Sin tutor asignado',
    principales: otrosPrincipales.map(formatMiembro),
  }
}

export function getEvaluadoresActivosJurado(expediente) {
  if (!expediente) return []
  const activos = (expediente.jurado?.principales ?? []).filter(
    (m) => !m.inhibido,
  )
  const presIdx = activos.findIndex((m) => m.rolJurado === 'Presidente')
  const idxPres = presIdx >= 0 ? presIdx : 0
  const presidente = activos[idxPres]
  const otros = activos.filter((_, i) => i !== idxPres)

  const lista = []
  if (presidente) {
    lista.push({
      personalId: presidente.personalId,
      cedula: presidente.cedula,
      nombre: getNombreCompleto(presidente),
      rol: 'Presidente del Jurado',
    })
  }
  if (expediente.tutor) {
    lista.push({
      personalId: expediente.tutor.personalId,
      cedula: expediente.tutor.cedula,
      nombre: getNombreCompleto(expediente.tutor),
      rol: 'Tutor',
    })
  }
  for (const m of otros) {
    lista.push({
      personalId: m.personalId,
      cedula: m.cedula,
      nombre: getNombreCompleto(m),
      rol: m.sustituyoA ? 'Miembro Principal (Suplente incorporado)' : 'Miembro Principal',
    })
  }
  return lista
}

export function useDefensasVeredictosView(expedientes) {
  const [activeTab, setActiveTab] = useState('todos')
  const [searchQuery, setSearchQuery] = useState('')
  const [programaFilter, setProgramaFilter] = useState('')
  const [estadoFilter, setEstadoFilter] = useState('')

  const expedientesFase = useMemo(
    () => filterExpedientesPorFase(expedientes, 'defensas'),
    [expedientes],
  )

  const tabCounts = useMemo(() => {
    const counts = { todos: expedientesFase.length }
    for (const tab of TABS_DEFENSAS) {
      if (!tab.estados) continue
      counts[tab.id] = expedientesFase.filter((item) =>
        tab.estados.includes(item.estado),
      ).length
    }
    return counts
  }, [expedientesFase])

  const filteredList = useMemo(() => {
    const tabConfig = TABS_DEFENSAS.find((t) => t.id === activeTab)
    return expedientesFase.filter((item) => {
      if (tabConfig?.estados && !tabConfig.estados.includes(item.estado)) {
        return false
      }
      if (programaFilter && item.programa !== programaFilter) return false
      if (estadoFilter && item.estado !== estadoFilter) return false

      return matchesSearchQuery(searchQuery, item.participante, [
        item.codigo,
        item.titulo,
        item.programa,
        getNombreCompleto(item.tutor),
      ])
    })
  }, [expedientesFase, activeTab, programaFilter, estadoFilter, searchQuery])

  const hasActiveFilters = Boolean(
    searchQuery.trim() || programaFilter || estadoFilter,
  )

  const resetFilters = useCallback(() => {
    setSearchQuery('')
    setProgramaFilter('')
    setEstadoFilter('')
  }, [])

  return {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    programaFilter,
    setProgramaFilter,
    estadoFilter,
    setEstadoFilter,
    tabCounts,
    filteredList,
    hasActiveFilters,
    resetFilters,
  }
}
