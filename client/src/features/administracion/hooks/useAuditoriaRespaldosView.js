import { useMemo, useState } from 'react'
import { getTodayIsoDate } from '../../../utils/fileDownload'
import { normalizeSearchText } from '../../../utils/search'
import { ROL_LABELS } from '../constants/administracionConstants'

export function useAuditoriaRespaldosView(auditoria, respaldos) {
  const [activeTab, setActiveTab] = useState('auditoria')
  const [searchQuery, setSearchQuery] = useState('')
  const [moduloFilter, setModuloFilter] = useState('TODOS')
  const [accionFilter, setAccionFilter] = useState('TODAS')
  const [resultadoFilter, setResultadoFilter] = useState('TODOS')

  const filteredAuditoria = useMemo(() => {
    const query = normalizeSearchText(searchQuery)
    return auditoria.filter((item) => {
      if (moduloFilter !== 'TODOS' && item.modulo !== moduloFilter) return false
      if (accionFilter !== 'TODAS' && item.accion !== accionFilter) return false
      if (resultadoFilter !== 'TODOS' && item.resultado !== resultadoFilter) {
        return false
      }
      if (!query) return true

      return (
        normalizeSearchText(item.id).includes(query) ||
        normalizeSearchText(item.usuario).includes(query) ||
        normalizeSearchText(ROL_LABELS[item.rol] ?? item.rol).includes(query) ||
        normalizeSearchText(item.modulo).includes(query) ||
        normalizeSearchText(item.entidad).includes(query) ||
        normalizeSearchText(item.detalle).includes(query)
      )
    })
  }, [auditoria, searchQuery, moduloFilter, accionFilter, resultadoFilter])

  const summary = useMemo(() => {
    const todayPrefix = getTodayIsoDate()
    const accionesHoy = auditoria.filter((item) =>
      item.fechaHora.startsWith(todayPrefix),
    ).length
    const denegados = auditoria.filter(
      (item) => item.resultado === 'Denegado' || item.resultado === 'Advertencia',
    ).length
    const ultimoRespaldo = respaldos[0]?.fechaHora ?? 'Sin respaldos'

    return {
      totalEventos: auditoria.length,
      accionesHoy,
      denegados,
      totalRespaldos: respaldos.length,
      ultimoRespaldo,
    }
  }, [auditoria, respaldos])

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    moduloFilter !== 'TODOS' ||
    accionFilter !== 'TODAS' ||
    resultadoFilter !== 'TODOS'

  const resetFilters = () => {
    setSearchQuery('')
    setModuloFilter('TODOS')
    setAccionFilter('TODAS')
    setResultadoFilter('TODOS')
  }

  return {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    moduloFilter,
    setModuloFilter,
    accionFilter,
    setAccionFilter,
    resultadoFilter,
    setResultadoFilter,
    filteredAuditoria,
    summary,
    hasActiveFilters,
    resetFilters,
  }
}
