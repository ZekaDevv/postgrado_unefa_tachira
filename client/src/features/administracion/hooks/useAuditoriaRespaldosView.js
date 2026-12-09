import { useMemo, useState } from 'react'
import { normalizeSearchText } from '../../../utils/search'
import { ROL_LABELS } from '../constants/administracionConstants'

export function useAuditoriaRespaldosView(auditoria) {
  const [activeTab, setActiveTab] = useState('auditoria')
  const [searchQuery, setSearchQuery] = useState('')
  const [moduloFilter, setModuloFilter] = useState('TODOS')
  const [accionFilter, setAccionFilter] = useState('TODAS')
  const [fechaFilter, setFechaFilter] = useState('')

  const filteredAuditoria = useMemo(() => {
    const query = normalizeSearchText(searchQuery)
    return auditoria.filter((item) => {
      if (moduloFilter !== 'TODOS' && item.modulo !== moduloFilter) return false
      if (accionFilter !== 'TODAS' && item.accion !== accionFilter) return false
      if (fechaFilter && !item.fechaHora.startsWith(fechaFilter)) return false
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
  }, [auditoria, searchQuery, moduloFilter, accionFilter, fechaFilter])

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    moduloFilter !== 'TODOS' ||
    accionFilter !== 'TODAS' ||
    fechaFilter !== ''

  const resetFilters = () => {
    setSearchQuery('')
    setModuloFilter('TODOS')
    setAccionFilter('TODAS')
    setFechaFilter('')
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
    fechaFilter,
    setFechaFilter,
    filteredAuditoria,
    hasActiveFilters,
    resetFilters,
  }
}
