import { useCallback, useSyncExternalStore } from 'react'
import { createLocalStore } from '../../../utils/createLocalStore'
import { getTodayIsoDate } from '../../../utils/fileDownload'
import calendarioMock from '../data/calendarioMock.json'
import compromisosMock from '../data/compromisosMock.json'
import {
  generateNextCode,
  normalizeActividad,
  normalizeCompromiso,
} from '../utils/planificacionNormalizer'

const CALENDARIO_STORAGE_KEY = 'unefa-postgrado-planificacion-calendario-v1'
const COMPROMISOS_STORAGE_KEY = 'unefa-postgrado-planificacion-compromisos-v2'

const calendarioStore = createLocalStore({
  storageKey: CALENDARIO_STORAGE_KEY,
  initialData: calendarioMock,
  normalize: normalizeActividad,
})

const compromisosStore = createLocalStore({
  storageKey: COMPROMISOS_STORAGE_KEY,
  initialData: compromisosMock,
  normalize: normalizeCompromiso,
})

export function useCalendarioMaestro() {
  const actividades = useSyncExternalStore(
    calendarioStore.subscribe,
    calendarioStore.getSnapshot,
    calendarioStore.getSnapshot,
  )

  const addActividad = useCallback((payload) => {
    const current = calendarioStore.getSnapshot()
    const created = normalizeActividad({
      ...payload,
      id: generateNextCode(current, 'CAL'),
    })
    calendarioStore.setRecords([created, ...current])
    return created
  }, [])

  const updateActividad = useCallback((id, payload) => {
    calendarioStore.setRecords((records) =>
      records.map((item) =>
        item.id === id
          ? normalizeActividad({ ...item, ...payload, id: item.id })
          : item,
      ),
    )
  }, [])

  const cambiarEstadoActividad = useCallback((id, estado, evidencia = '') => {
    calendarioStore.setRecords((records) =>
      records.map((item) =>
        item.id === id
          ? normalizeActividad({
              ...item,
              estado,
              evidencia: evidencia || item.evidencia,
            })
          : item,
      ),
    )
  }, [])

  return {
    actividades,
    addActividad,
    updateActividad,
    cambiarEstadoActividad,
  }
}

export function useCompromisos() {
  const compromisos = useSyncExternalStore(
    compromisosStore.subscribe,
    compromisosStore.getSnapshot,
    compromisosStore.getSnapshot,
  )

  const addCompromiso = useCallback((payload) => {
    const current = compromisosStore.getSnapshot()
    const created = normalizeCompromiso({
      ...payload,
      id: generateNextCode(current, 'COMP'),
      fechaCumplimiento:
        payload.estado === 'Cumplido'
          ? payload.fechaCumplimiento || getTodayIsoDate()
          : payload.fechaCumplimiento || null,
    })
    compromisosStore.setRecords([created, ...current])
    return created
  }, [])

  const updateCompromiso = useCallback((id, payload) => {
    compromisosStore.setRecords((records) =>
      records.map((item) =>
        item.id === id
          ? normalizeCompromiso({
              ...item,
              ...payload,
              id: item.id,
              fechaCumplimiento:
                payload.estado === 'Cumplido'
                  ? payload.fechaCumplimiento || getTodayIsoDate()
                  : payload.fechaCumplimiento || null,
            })
          : item,
      ),
    )
  }, [])

  const actualizarSeguimientoCompromiso = useCallback(
    (id, { estado, evidencia, fechaPrevista }) => {
      const today = getTodayIsoDate()
      compromisosStore.setRecords((records) =>
        records.map((item) => {
          if (item.id !== id) return item
          return normalizeCompromiso({
            ...item,
            estado,
            fechaPrevista: fechaPrevista || item.fechaPrevista,
            fechaCumplimiento:
              estado === 'Cumplido' ? item.fechaCumplimiento || today : null,
            evidencia: evidencia !== undefined ? evidencia : item.evidencia,
          })
        }),
      )
    },
    [],
  )

  return {
    compromisos,
    addCompromiso,
    updateCompromiso,
    actualizarSeguimientoCompromiso,
  }
}
