import { useInvestigacion } from '../../investigacion/hooks/useInvestigacion'
import { useParticipantes } from '../../participantes/hooks/useParticipantes'
import { usePersonalAcademico } from '../../personal-academico/hooks/usePersonalAcademico'

export function usePanelControlData() {
  const { participantes } = useParticipantes()
  const { personal } = usePersonalAcademico()
  const { expedientes, bancoTemas } = useInvestigacion()

  return {
    participantes,
    personalAcademico: personal,
    investigaciones: expedientes,
    bancoTemas,
  }
}
