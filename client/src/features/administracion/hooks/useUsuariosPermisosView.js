import { useMemo, useState } from 'react'
import { matchesSearchQuery } from '../../../utils/search'
import { ROLES_SISTEMA, ROL_LABELS } from '../constants/administracionConstants'

export function useUsuariosPermisosView(usuarios) {
  const [activeTab, setActiveTab] = useState('usuarios')
  const [searchQuery, setSearchQuery] = useState('')
  const [rolFilter, setRolFilter] = useState('TODOS')
  const [estadoFilter, setEstadoFilter] = useState('TODOS')

  const filteredUsuarios = useMemo(() => {
    return usuarios.filter((item) => {
      if (rolFilter !== 'TODOS' && item.rol !== rolFilter) return false
      if (estadoFilter === 'ACTIVOS' && !item.activo) return false
      if (estadoFilter === 'INACTIVOS' && item.activo) return false

      return matchesSearchQuery(searchQuery, item, [
        item.usuario,
        item.cargo,
        item.correo,
        item.programaAsignado,
        ROL_LABELS[item.rol] ?? item.rol,
      ])
    })
  }, [usuarios, searchQuery, rolFilter, estadoFilter])

  const summary = useMemo(() => {
    const activos = usuarios.filter((u) => u.activo).length
    const inactivos = usuarios.length - activos
    const coordinadores = usuarios.filter(
      (u) => u.rol === 'COORDINADOR_PROGRAMA' && u.activo,
    ).length
    return {
      total: usuarios.length,
      activos,
      inactivos,
      rolesConfigurados: ROLES_SISTEMA.length,
      coordinadores,
    }
  }, [usuarios])

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    rolFilter !== 'TODOS' ||
    estadoFilter !== 'TODOS'

  const resetFilters = () => {
    setSearchQuery('')
    setRolFilter('TODOS')
    setEstadoFilter('TODOS')
  }

  return {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    rolFilter,
    setRolFilter,
    estadoFilter,
    setEstadoFilter,
    filteredUsuarios,
    summary,
    hasActiveFilters,
    resetFilters,
  }
}
