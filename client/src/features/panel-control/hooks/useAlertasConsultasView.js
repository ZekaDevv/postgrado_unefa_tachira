import { useCallback, useMemo, useState } from 'react'
import {
  computeConteosAlertas,
  generarAlertasNormativas,
} from '../utils/alertasEngine'
import {
  buildPerfilesParticipantes360,
  computeConteosConsulta360,
  filtrarPerfiles360,
} from '../utils/consulta360Builders'
import { usePanelControlData } from './usePanelControlData'

export function useAlertasConsultasView() {
  const {
    participantes,
    personalAcademico,
    investigaciones,
    atendidasMap,
    toggleAlertaAtendida,
  } = usePanelControlData()

  const [severidadFilter, setSeveridadFilter] = useState('todas')
  const [searchQuery, setSearchQuery] = useState('')
  const [quickFilter, setQuickFilter] = useState('todos')
  const [mostrarTodosPerfiles, setMostrarTodosPerfiles] = useState(false)

  const alertas = useMemo(
    () =>
      generarAlertasNormativas({
        participantes,
        personalAcademico,
        investigaciones,
        atendidasMap,
      }),
    [participantes, personalAcademico, investigaciones, atendidasMap],
  )

  const conteosAlertas = useMemo(() => computeConteosAlertas(alertas), [alertas])

  const alertasFiltradas = useMemo(() => {
    if (severidadFilter === 'todas') return alertas
    return alertas.filter((item) => item.severidad === severidadFilter)
  }, [alertas, severidadFilter])

  const perfiles360 = useMemo(
    () =>
      buildPerfilesParticipantes360({
        participantes,
        personalAcademico,
        investigaciones,
        alertas,
      }),
    [participantes, personalAcademico, investigaciones, alertas],
  )

  const conteosConsulta360 = useMemo(
    () => computeConteosConsulta360(perfiles360),
    [perfiles360],
  )

  const perfilesFiltrados = useMemo(
    () => filtrarPerfiles360(perfiles360, { searchQuery, quickFilter }),
    [perfiles360, searchQuery, quickFilter],
  )

  const clearSearch = useCallback(() => {
    setSearchQuery('')
  }, [])

  const consultarPorCedula = useCallback((cedula) => {
    if (!cedula || cedula === '—') return
    setQuickFilter('todos')
    setSearchQuery(cedula)
  }, [])

  return {
    severidadFilter,
    setSeveridadFilter,
    conteosAlertas,
    alertasFiltradas,
    toggleAlertaAtendida,
    searchQuery,
    setSearchQuery,
    clearSearch,
    quickFilter,
    setQuickFilter,
    conteosConsulta360,
    perfilesFiltrados,
    mostrarTodosPerfiles,
    setMostrarTodosPerfiles,
    consultarPorCedula,
  }
}
