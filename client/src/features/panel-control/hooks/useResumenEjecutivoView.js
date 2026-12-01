import { useMemo, useState } from 'react'
import { generarAlertasNormativas } from '../utils/alertasEngine'
import { computeProximasDefensas } from '../utils/resumenAgendaSelectors'
import {
  computeDistribucionProgramas,
  computeKpisResumen,
  computePipelineInvestigacion,
} from '../utils/resumenSelectors'
import { usePanelControlData } from './usePanelControlData'

export function useResumenEjecutivoView() {
  const { participantes, personalAcademico, investigaciones, atendidasMap } =
    usePanelControlData()
  const [nivelFilter, setNivelFilter] = useState('Todos')
  const [isExportModalOpen, setIsExportModalOpen] = useState(false)

  const kpis = useMemo(
    () =>
      computeKpisResumen({
        participantes,
        personalAcademico,
        investigaciones,
        nivelFilter,
      }),
    [participantes, personalAcademico, investigaciones, nivelFilter],
  )

  const pipelineEtapas = useMemo(
    () => computePipelineInvestigacion(investigaciones, nivelFilter),
    [investigaciones, nivelFilter],
  )

  const programasDistribucion = useMemo(
    () =>
      computeDistribucionProgramas(
        participantes,
        investigaciones,
        nivelFilter,
      ),
    [participantes, investigaciones, nivelFilter],
  )

  const proximasDefensas = useMemo(
    () => computeProximasDefensas(investigaciones, nivelFilter),
    [investigaciones, nivelFilter],
  )

  const alertasPendientesCount = useMemo(() => {
    const alertas = generarAlertasNormativas({
      participantes,
      personalAcademico,
      investigaciones,
      atendidasMap,
    })
    return alertas.filter((a) => !a.atendida).length
  }, [participantes, personalAcademico, investigaciones, atendidasMap])

  return {
    nivelFilter,
    setNivelFilter,
    isExportModalOpen,
    setIsExportModalOpen,
    kpis,
    pipelineEtapas,
    programasDistribucion,
    proximasDefensas,
    alertasPendientesCount,
  }
}
