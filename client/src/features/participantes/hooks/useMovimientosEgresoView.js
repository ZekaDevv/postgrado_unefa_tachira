import { useCallback, useMemo, useState } from 'react'
import { matchesSearchQuery } from '../../../utils/search'
import {
  getProgramaConfig,
  getRequisitosGradoResumen,
} from '../utils/participantesSelectors'

const ESTADO_MOV_ORDER = {
  Pendiente: 1,
  Aprobado: 2,
  Rechazado: 3,
}

export function useMovimientosEgresoView(participantes, programaSeleccionado) {
  const [activeTab, setActiveTab] = useState('movimientos')

  const [movSearch, setMovSearch] = useState('')
  const [movTipoFilter, setMovTipoFilter] = useState('')
  const [movEstadoFilter, setMovEstadoFilter] = useState('')

  const [egrSearch, setEgrSearch] = useState('')
  const [egrModalidadFilter, setEgrModalidadFilter] = useState('')
  const [mostrarTodosCursantes, setMostrarTodosCursantes] = useState(false)

  const countByPrograma = useMemo(() => {
    const map = new Map()
    for (const p of participantes) {
      if (p.condicionAcademica === 'Aspirante') continue
      const weight =
        p.movimientos.length > 0 ||
        p.condicionAcademica === 'Egresado' ||
        p.egreso.elegibleGrado ||
        p.condicionAcademica === 'Solo Trabajo/Tesis'
          ? 1
          : 0
      if (weight > 0) {
        map.set(p.programa, (map.get(p.programa) ?? 0) + 1)
      }
    }
    return map
  }, [participantes])

  const programParticipantes = useMemo(() => {
    if (!programaSeleccionado) return []
    return participantes.filter((p) => p.programa === programaSeleccionado)
  }, [participantes, programaSeleccionado])

  const allMovimientos = useMemo(() => {
    const items = []
    for (const p of programParticipantes) {
      for (const mov of p.movimientos) {
        items.push({ participante: p, movimiento: mov })
      }
    }
    return items.sort((a, b) => {
      const rankA = ESTADO_MOV_ORDER[a.movimiento.estado] ?? 9
      const rankB = ESTADO_MOV_ORDER[b.movimiento.estado] ?? 9
      if (rankA !== rankB) return rankA - rankB
      return String(b.movimiento.fechaSolicitud).localeCompare(
        String(a.movimiento.fechaSolicitud),
      )
    })
  }, [programParticipantes])

  const egresoBaseList = useMemo(() => {
    return programParticipantes
      .filter((p) => {
        if (p.condicionAcademica === 'Aspirante') return false
        if (mostrarTodosCursantes) return true
        return (
          p.condicionAcademica === 'Egresado' ||
          p.egreso.elegibleGrado ||
          p.condicionAcademica === 'Solo Trabajo/Tesis'
        )
      })
      .map((p) => ({
        ...p,
        _programaCfg: getProgramaConfig(p.programa),
        _reqGrado: getRequisitosGradoResumen(p),
      }))
      .sort((a, b) => {
        if (
          a.condicionAcademica === 'Egresado' &&
          b.condicionAcademica !== 'Egresado'
        ) {
          return 1
        }
        if (
          b.condicionAcademica === 'Egresado' &&
          a.condicionAcademica !== 'Egresado'
        ) {
          return -1
        }
        return b._reqGrado.completed - a._reqGrado.completed
      })
  }, [programParticipantes, mostrarTodosCursantes])

  const summary = useMemo(() => {
    const pendientes = allMovimientos.filter(
      (item) => item.movimiento.estado === 'Pendiente',
    ).length
    const resueltos = allMovimientos.length - pendientes
    const candidatos = programParticipantes.filter(
      (p) =>
        p.condicionAcademica !== 'Egresado' &&
        (p.egreso.elegibleGrado ||
          p.condicionAcademica === 'Solo Trabajo/Tesis'),
    ).length
    const egresados = programParticipantes.filter(
      (p) => p.condicionAcademica === 'Egresado',
    ).length

    return { pendientes, resueltos, candidatos, egresados }
  }, [allMovimientos, programParticipantes])

  const filteredMovimientos = useMemo(() => {
    return allMovimientos.filter(({ participante, movimiento }) => {
      if (movTipoFilter && movimiento.tipo !== movTipoFilter) return false
      if (movEstadoFilter && movimiento.estado !== movEstadoFilter) return false
      return matchesSearchQuery(movSearch, participante, [
        movimiento.id,
        movimiento.motivo,
      ])
    })
  }, [allMovimientos, movSearch, movTipoFilter, movEstadoFilter])

  const filteredEgreso = useMemo(() => {
    return egresoBaseList.filter((item) => {
      if (egrModalidadFilter) {
        if (egrModalidadFilter === 'SIN_DEFINIR') {
          if (item.egreso.modalidadGrado) return false
        } else if (item.egreso.modalidadGrado !== egrModalidadFilter) {
          return false
        }
      }
      return matchesSearchQuery(egrSearch, item, [item.expediente])
    })
  }, [egresoBaseList, egrSearch, egrModalidadFilter])

  const hasMovFilters = Boolean(
    movSearch.trim() || movTipoFilter || movEstadoFilter,
  )

  const hasEgrFilters = Boolean(
    egrSearch.trim() || egrModalidadFilter || mostrarTodosCursantes,
  )

  const resetMovFilters = useCallback(() => {
    setMovSearch('')
    setMovTipoFilter('')
    setMovEstadoFilter('')
  }, [])

  const resetEgrFilters = useCallback(() => {
    setEgrSearch('')
    setEgrModalidadFilter('')
    setMostrarTodosCursantes(false)
  }, [])

  return {
    countByPrograma,
    programParticipantes,
    activeTab,
    setActiveTab,
    allMovimientos,
    summary,
    movSearch,
    setMovSearch,
    movTipoFilter,
    setMovTipoFilter,
    movEstadoFilter,
    setMovEstadoFilter,
    filteredMovimientos,
    hasMovFilters,
    resetMovFilters,
    egrSearch,
    setEgrSearch,
    egrModalidadFilter,
    setEgrModalidadFilter,
    mostrarTodosCursantes,
    setMostrarTodosCursantes,
    filteredEgreso,
    hasEgrFilters,
    resetEgrFilters,
  }
}
