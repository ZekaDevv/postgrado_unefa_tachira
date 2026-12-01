import { useCallback, useMemo, useSyncExternalStore } from 'react'
import { createLocalStore } from '../../../utils/createLocalStore'
import { useInvestigacion } from '../../investigacion/hooks/useInvestigacion'
import { useParticipantes } from '../../participantes/hooks/useParticipantes'
import { usePersonalAcademico } from '../../personal-academico/hooks/usePersonalAcademico'

const STORAGE_KEY_ALERTAS_ATENDIDAS =
  'unefa-postgrado-panel-alertas-atendidas-v1'

function normalizeAtendidaRecord(item) {
  if (!item || typeof item.id !== 'string') return null
  return {
    id: item.id,
    fechaAtencion:
      typeof item.fechaAtencion === 'string'
        ? item.fechaAtencion
        : new Date().toISOString().slice(0, 10),
  }
}

const alertasAtendidasStore = createLocalStore({
  storageKey: STORAGE_KEY_ALERTAS_ATENDIDAS,
  initialData: [],
  normalize: (raw) => normalizeAtendidaRecord(raw) ?? { id: '', fechaAtencion: '' },
})

export function usePanelControlData() {
  const { participantes } = useParticipantes()
  const { personal } = usePersonalAcademico()
  const { expedientes, bancoTemas } = useInvestigacion()

  const atendidasRecords = useSyncExternalStore(
    alertasAtendidasStore.subscribe,
    alertasAtendidasStore.getSnapshot,
    alertasAtendidasStore.getSnapshot,
  )

  const atendidasMap = useMemo(() => {
    const map = new Map()
    for (const rec of atendidasRecords) {
      if (rec?.id) map.set(rec.id, rec.fechaAtencion)
    }
    return map
  }, [atendidasRecords])

  const toggleAlertaAtendida = useCallback((alertaId) => {
    if (!alertaId) return
    alertasAtendidasStore.setRecords((prev) => {
      const exists = prev.some((item) => item.id === alertaId)
      if (exists) {
        return prev.filter((item) => item.id !== alertaId)
      }
      return [
        { id: alertaId, fechaAtencion: new Date().toISOString().slice(0, 10) },
        ...prev,
      ]
    })
  }, [])

  const restablecerAlertasAtendidas = useCallback(() => {
    alertasAtendidasStore.setRecords([])
  }, [])

  return {
    participantes,
    personalAcademico: personal,
    investigaciones: expedientes,
    bancoTemas,
    atendidasRecords,
    atendidasMap,
    toggleAlertaAtendida,
    restablecerAlertasAtendidas,
  }
}
