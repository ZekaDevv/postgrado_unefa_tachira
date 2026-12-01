import { useCallback, useMemo, useState } from 'react'
import {
  buildAlertasNormativas,
  buscarTransversal360,
} from '../utils/panelControlSelectors'
import { usePanelControlData } from './usePanelControlData'

export function useAlertasConsultasView() {
  const { participantes, personalAcademico, investigaciones } =
    usePanelControlData()

  const [categoriaFilter, setCategoriaFilter] = useState('Todas')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedKey, setSelectedKey] = useState(null)

  const alertasNormativas = useMemo(
    () =>
      buildAlertasNormativas({
        participantes,
        personalAcademico,
        investigaciones,
      }),
    [participantes, personalAcademico, investigaciones],
  )

  const conteoPorCategoria = useMemo(() => {
    const counts = {
      Todas: alertasNormativas.length,
      'Plazos de Investigación': 0,
      'Permanencia e Índice': 0,
      'Asignación Académica': 0,
    }
    for (const alerta of alertasNormativas) {
      if (Object.hasOwn(counts, alerta.categoria)) {
        counts[alerta.categoria] += 1
      }
    }
    return counts
  }, [alertasNormativas])

  const alertasFiltradas = useMemo(() => {
    if (categoriaFilter === 'Todas') return alertasNormativas
    return alertasNormativas.filter(
      (alerta) => alerta.categoria === categoriaFilter,
    )
  }, [alertasNormativas, categoriaFilter])

  const resultadosBusqueda = useMemo(
    () =>
      buscarTransversal360(
        searchQuery,
        { participantes, personalAcademico, investigaciones },
        alertasNormativas,
      ),
    [
      searchQuery,
      participantes,
      personalAcademico,
      investigaciones,
      alertasNormativas,
    ],
  )

  const selectedFicha = useMemo(() => {
    if (resultadosBusqueda.length === 0) return null
    if (selectedKey) {
      const match = resultadosBusqueda.find((item) => item.key === selectedKey)
      if (match) return match
    }
    return resultadosBusqueda[0]
  }, [resultadosBusqueda, selectedKey])

  const handleSearchChange = useCallback((nextQuery) => {
    setSearchQuery(nextQuery)
    if (!nextQuery.trim()) {
      setSelectedKey(null)
    }
  }, [])

  const handleClearSearch = useCallback(() => {
    setSearchQuery('')
    setSelectedKey(null)
  }, [])

  const handleConsultarCedula = useCallback((cedula) => {
    if (!cedula || cedula === '—') return
    setSearchQuery(cedula)
    setSelectedKey(null)
  }, [])

  return {
    categoriaFilter,
    setCategoriaFilter,
    conteoPorCategoria,
    alertasFiltradas,
    searchQuery,
    handleSearchChange,
    handleClearSearch,
    resultadosBusqueda,
    selectedFicha,
    setSelectedKey,
    handleConsultarCedula,
  }
}
