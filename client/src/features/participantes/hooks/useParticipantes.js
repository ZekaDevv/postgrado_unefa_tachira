import { useCallback, useMemo, useSyncExternalStore } from 'react'
import { createLocalStore } from '../../../utils/createLocalStore'
import participantesMock from '../data/participantesMock.json'
import {
  applyCambioEstadoAdmision,
  applyResolucionMovimiento,
  applyToggleRecaudoAdmision,
  applyToggleRequisitoGrado,
  buildCreatedMovimiento,
  buildNewParticipanteRecord,
} from '../utils/participantesMutations'
import { normalizeParticipanteRecord } from '../utils/participantesNormalizer'
import { computeParticipantesStats } from '../utils/participantesSelectors'

export {
  formatIdiomaLabel,
  formatReconocidasLabel,
  getAlertasParticipante,
  getApellidosYNombres,
  getNombreCompleto,
  getPermanenciaResumen,
  getProgramaConfig,
  getRecaudosAdmisionResumen,
  getRecaudosRequeridosPorOrigen,
  getRequisitosGradoResumen,
  puedeCambiarPrograma,
  puedeReingresar,
} from '../utils/participantesSelectors'

const STORAGE_KEY = 'unefa-postgrado-participantes-v5'

const participantesStore = createLocalStore({
  storageKey: STORAGE_KEY,
  initialData: participantesMock,
  normalize: normalizeParticipanteRecord,
})

export function useParticipantes() {
  const participantes = useSyncExternalStore(
    participantesStore.subscribe,
    participantesStore.getSnapshot,
    participantesStore.getSnapshot,
  )

  const stats = useMemo(
    () => computeParticipantesStats(participantes),
    [participantes],
  )

  const addParticipante = useCallback((nuevoRegistro) => {
    const current = participantesStore.getSnapshot()
    const created = buildNewParticipanteRecord(current, nuevoRegistro)
    participantesStore.setRecords([created, ...current])
    return created
  }, [])

  const updateParticipante = useCallback((id, datosActualizados) => {
    let updatedRecord = null
    const current = participantesStore.getSnapshot()
    const nextRecords = current.map((item) => {
      if (item.id !== id) return item
      updatedRecord = normalizeParticipanteRecord({
        ...item,
        ...datosActualizados,
        id: item.id,
        expediente: item.expediente,
      })
      return updatedRecord
    })
    if (updatedRecord) {
      participantesStore.setRecords(nextRecords)
    }
    return updatedRecord
  }, [])

  const toggleRecaudoAdmision = useCallback((id, recaudoKey) => {
    participantesStore.setRecords((records) =>
      applyToggleRecaudoAdmision(records, id, recaudoKey),
    )
  }, [])

  const cambiarEstadoAdmision = useCallback((id, nuevoEstado, extra = {}) => {
    participantesStore.setRecords((records) =>
      applyCambioEstadoAdmision(records, id, nuevoEstado, extra),
    )
  }, [])

  const registrarMovimiento = useCallback((participanteId, movimiento) => {
    const current = participantesStore.getSnapshot()
    const createdMov = buildCreatedMovimiento(current, movimiento)
    const nextRecords = current.map((item) => {
      if (item.id !== participanteId) return item
      return normalizeParticipanteRecord({
        ...item,
        movimientos: [createdMov, ...item.movimientos],
      })
    })
    participantesStore.setRecords(nextRecords)
    return createdMov
  }, [])

  const resolverMovimiento = useCallback(
    (participanteId, movimientoId, nuevoEstado, resolucion = '') => {
      participantesStore.setRecords((records) =>
        applyResolucionMovimiento(
          records,
          participanteId,
          movimientoId,
          nuevoEstado,
          resolucion,
        ),
      )
    },
    [],
  )

  const toggleRequisitoGrado = useCallback((id, requisitoKey) => {
    participantesStore.setRecords((records) =>
      applyToggleRequisitoGrado(records, id, requisitoKey),
    )
  }, [])

  const actualizarEgreso = useCallback((id, datosEgreso) => {
    participantesStore.setRecords((records) =>
      records.map((item) => {
        if (item.id !== id) return item
        return normalizeParticipanteRecord({
          ...item,
          egreso: {
            ...item.egreso,
            ...datosEgreso,
          },
        })
      }),
    )
  }, [])

  return {
    participantes,
    stats,
    addParticipante,
    updateParticipante,
    toggleRecaudoAdmision,
    cambiarEstadoAdmision,
    registrarMovimiento,
    resolverMovimiento,
    toggleRequisitoGrado,
    actualizarEgreso,
  }
}
