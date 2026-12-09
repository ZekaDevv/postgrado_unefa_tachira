import { useCallback, useMemo, useState } from 'react'
import {
  buildProgramasSelectorCards,
  buscarEnPrograma,
  computeAlertasPorPrograma,
} from '../utils/panelControlSelectors'
import { usePanelControlData } from './usePanelControlData'
import { useProgramaSeleccionado } from './useProgramaSeleccionado'

export function useAlertasConsultasView() {
  const { participantes, personalAcademico, investigaciones } =
    usePanelControlData()
  const { programaSeleccionado, seleccionarPrograma, limpiarPrograma } =
    useProgramaSeleccionado()

  const [activeTab, setActiveTab] = useState('plazos')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedId, setSelectedId] = useState(null)

  const selectorCards = useMemo(
    () => buildProgramasSelectorCards({ participantes }),
    [participantes],
  )

  const alertasPorTab = useMemo(
    () =>
      computeAlertasPorPrograma(
        { participantes, personalAcademico, investigaciones },
        programaSeleccionado,
      ),
    [participantes, personalAcademico, investigaciones, programaSeleccionado],
  )

  const conteosTab = useMemo(
    () => ({
      plazos: alertasPorTab.plazos.length,
      permanencia: alertasPorTab.permanencia.length,
      tutoria: alertasPorTab.tutoria.length,
    }),
    [alertasPorTab],
  )

  const alertasVisibles = alertasPorTab[activeTab] ?? []

  const resultadosBusqueda = useMemo(
    () =>
      buscarEnPrograma(
        searchQuery,
        { participantes, personalAcademico, investigaciones },
        programaSeleccionado,
      ),
    [
      searchQuery,
      participantes,
      personalAcademico,
      investigaciones,
      programaSeleccionado,
    ],
  )

  const fichaSeleccionada = useMemo(() => {
    if (resultadosBusqueda.length === 0) return null
    if (selectedId) {
      const match = resultadosBusqueda.find((item) => item.id === selectedId)
      if (match) return match
    }
    return resultadosBusqueda[0]
  }, [resultadosBusqueda, selectedId])

  const handleSelectPrograma = useCallback(
    (nombre) => {
      setSearchQuery('')
      setSelectedId(null)
      setActiveTab('plazos')
      seleccionarPrograma(nombre)
    },
    [seleccionarPrograma],
  )

  const handleClearSearch = useCallback(() => {
    setSearchQuery('')
    setSelectedId(null)
  }, [])

  return {
    programaSeleccionado,
    seleccionarPrograma: handleSelectPrograma,
    limpiarPrograma,
    selectorCards,
    activeTab,
    setActiveTab,
    conteosTab,
    alertasVisibles,
    searchQuery,
    setSearchQuery,
    handleClearSearch,
    resultadosBusqueda,
    fichaSeleccionada,
    setSelectedId,
  }
}
