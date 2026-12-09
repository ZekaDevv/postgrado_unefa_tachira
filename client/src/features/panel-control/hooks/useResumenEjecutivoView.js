import { useEffect, useMemo, useState } from 'react'
import {
  buildProgramasSelectorCards,
  computeAvanceInvestigacionesPrograma,
  computeMetricasPrograma,
  computeProximasDefensasHitosPrograma,
  computeSituacionAcademicaPrograma,
} from '../utils/panelControlSelectors'
import { usePanelControlData } from './usePanelControlData'
import { useProgramaSeleccionado } from './useProgramaSeleccionado'

export function useResumenEjecutivoView() {
  const { participantes, personalAcademico, investigaciones } =
    usePanelControlData()
  const { programaSeleccionado, seleccionarPrograma, limpiarPrograma } =
    useProgramaSeleccionado()
  const [isAnimated, setIsAnimated] = useState(false)

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setIsAnimated(true)
    })
    return () => cancelAnimationFrame(frameId)
  }, [programaSeleccionado])

  const selectorCards = useMemo(
    () => buildProgramasSelectorCards({ participantes }),
    [participantes],
  )

  const metricas = useMemo(
    () =>
      computeMetricasPrograma(
        { participantes, personalAcademico, investigaciones },
        programaSeleccionado,
      ),
    [participantes, personalAcademico, investigaciones, programaSeleccionado],
  )

  const avanceInvestigaciones = useMemo(
    () =>
      computeAvanceInvestigacionesPrograma(
        investigaciones,
        programaSeleccionado,
      ),
    [investigaciones, programaSeleccionado],
  )

  const situacionAcademica = useMemo(
    () =>
      computeSituacionAcademicaPrograma(participantes, programaSeleccionado),
    [participantes, programaSeleccionado],
  )

  const proximasHitos = useMemo(
    () =>
      computeProximasDefensasHitosPrograma(
        investigaciones,
        programaSeleccionado,
      ),
    [investigaciones, programaSeleccionado],
  )

  return {
    programaSeleccionado,
    seleccionarPrograma,
    limpiarPrograma,
    selectorCards,
    metricas,
    avanceInvestigaciones,
    situacionAcademica,
    proximasHitos,
    isAnimated,
  }
}
