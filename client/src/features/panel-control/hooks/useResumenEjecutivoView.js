import { useEffect, useMemo, useState } from 'react'
import {
  buildProgramasComparativa,
  buildRutaInvestigacionSteps,
  computeResumenEjecutivoMetrics,
} from '../utils/panelControlSelectors'
import { usePanelControlData } from './usePanelControlData'

export function useResumenEjecutivoView() {
  const { participantes, personalAcademico, investigaciones } =
    usePanelControlData()
  const [nivelFilter, setNivelFilter] = useState('Todos')
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setIsReady(true)
    })
    return () => cancelAnimationFrame(frameId)
  }, [])

  const resumen = useMemo(
    () =>
      computeResumenEjecutivoMetrics(
        participantes,
        personalAcademico,
        investigaciones,
        nivelFilter,
      ),
    [participantes, personalAcademico, investigaciones, nivelFilter],
  )

  const rutaInvestigacion = useMemo(
    () =>
      buildRutaInvestigacionSteps(participantes, investigaciones, nivelFilter),
    [participantes, investigaciones, nivelFilter],
  )

  const programasComparativa = useMemo(
    () =>
      buildProgramasComparativa(
        participantes,
        personalAcademico,
        investigaciones,
        nivelFilter,
      ),
    [participantes, personalAcademico, investigaciones, nivelFilter],
  )

  return {
    nivelFilter,
    setNivelFilter,
    isReady,
    resumen,
    rutaInvestigacion,
    programasComparativa,
  }
}
