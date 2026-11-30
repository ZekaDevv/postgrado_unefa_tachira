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

export function useMovimientosEgresoView(participantes) {
  const [activeTab, setActiveTab] = useState('movimientos')

  const [movSearch, setMovSearch] = useState('')
  const [movTipoFilter, setMovTipoFilter] = useState('')
  const [movEstadoFilter, setMovEstadoFilter] = useState('')
  const [movProgramaFilter, setMovProgramaFilter] = useState('')

  const [egrSearch, setEgrSearch] = useState('')
  const [egrProgramaFilter, setEgrProgramaFilter] = useState('')
  const [egrModalidadFilter, setEgrModalidadFilter] = useState('')
  const [mostrarTodosCursantes, setMostrarTodosCursantes] = useState(false)

  const allMovimientos = useMemo(() => {
    const items = []
    for (const p of participantes) {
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
  }, [participantes])

  const egresoBaseList = useMemo(() => {
    return participantes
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
  }, [participantes, mostrarTodosCursantes])

  const summary = useMemo(() => {
    const pendientes = allMovimientos.filter(
      (item) => item.movimiento.estado === 'Pendiente',
    ).length
    const resueltos = allMovimientos.length - pendientes
    const candidatos = participantes.filter(
      (p) =>
        p.condicionAcademica !== 'Egresado' &&
        (p.egreso.elegibleGrado ||
          p.condicionAcademica === 'Solo Trabajo/Tesis'),
    ).length
    const egresados = participantes.filter(
      (p) => p.condicionAcademica === 'Egresado',
    ).length

    return { pendientes, resueltos, candidatos, egresados }
  }, [allMovimientos, participantes])

  const filteredMovimientos = useMemo(() => {
    return allMovimientos.filter(({ participante, movimiento }) => {
      if (movTipoFilter && movimiento.tipo !== movTipoFilter) return false
      if (movEstadoFilter && movimiento.estado !== movEstadoFilter) return false
      if (movProgramaFilter && participante.programa !== movProgramaFilter) {
        return false
      }
      return matchesSearchQuery(movSearch, participante, [
        movimiento.id,
        movimiento.motivo,
      ])
    })
  }, [
    allMovimientos,
    movSearch,
    movTipoFilter,
    movEstadoFilter,
    movProgramaFilter,
  ])

  const filteredEgreso = useMemo(() => {
    return egresoBaseList.filter((item) => {
      if (egrProgramaFilter && item.programa !== egrProgramaFilter) return false
      if (egrModalidadFilter) {
        if (egrModalidadFilter === 'SIN_DEFINIR') {
          if (item.egreso.modalidadGrado) return false
        } else if (item.egreso.modalidadGrado !== egrModalidadFilter) {
          return false
        }
      }
      return matchesSearchQuery(egrSearch, item, [item.expediente])
    })
  }, [egresoBaseList, egrSearch, egrProgramaFilter, egrModalidadFilter])

  const hasMovFilters = Boolean(
    movSearch.trim() || movTipoFilter || movEstadoFilter || movProgramaFilter,
  )

  const hasEgrFilters = Boolean(
    egrSearch.trim() ||
      egrProgramaFilter ||
      egrModalidadFilter ||
      mostrarTodosCursantes,
  )

  const resetMovFilters = useCallback(() => {
    setMovSearch('')
    setMovTipoFilter('')
    setMovEstadoFilter('')
    setMovProgramaFilter('')
  }, [])

  const resetEgrFilters = useCallback(() => {
    setEgrSearch('')
    setEgrProgramaFilter('')
    setEgrModalidadFilter('')
    setMostrarTodosCursantes(false)
  }, [])

  return {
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
    movProgramaFilter,
    setMovProgramaFilter,
    filteredMovimientos,
    hasMovFilters,
    resetMovFilters,
    egrSearch,
    setEgrSearch,
    egrProgramaFilter,
    setEgrProgramaFilter,
    egrModalidadFilter,
    setEgrModalidadFilter,
    mostrarTodosCursantes,
    setMostrarTodosCursantes,
    filteredEgreso,
    hasEgrFilters,
    resetEgrFilters,
  }
}
