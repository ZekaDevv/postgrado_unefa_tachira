import { useCallback, useSyncExternalStore } from 'react'
import { createLocalStore } from '../../../utils/createLocalStore'
import cohortesMock from '../data/cohortesMock.json'
import periodosMock from '../data/periodosMock.json'
import seccionesOfertaMock from '../data/seccionesOfertaMock.json'
import {
  applyToggleSuspenderSeccion,
  applyUpsertCohorte,
  applyUpsertPeriodo,
  applyUpsertSeccion,
} from '../utils/programacionMutations'
import {
  normalizeCohorteRecord,
  normalizePeriodoRecord,
  normalizeSeccionRecord,
} from '../utils/programacionNormalizer'

const periodosStore = createLocalStore({
  storageKey: 'unefa-postgrado-programacion-periodos-v4',
  initialData: periodosMock,
  normalize: normalizePeriodoRecord,
})

const cohortesStore = createLocalStore({
  storageKey: 'unefa-postgrado-programacion-cohortes-v4',
  initialData: cohortesMock,
  normalize: normalizeCohorteRecord,
})

const seccionesStore = createLocalStore({
  storageKey: 'unefa-postgrado-programacion-secciones-v4',
  initialData: seccionesOfertaMock,
  normalize: normalizeSeccionRecord,
})

export function useProgramacion() {
  const periodos = useSyncExternalStore(
    periodosStore.subscribe,
    periodosStore.getSnapshot,
    periodosStore.getSnapshot,
  )

  const cohortes = useSyncExternalStore(
    cohortesStore.subscribe,
    cohortesStore.getSnapshot,
    cohortesStore.getSnapshot,
  )

  const secciones = useSyncExternalStore(
    seccionesStore.subscribe,
    seccionesStore.getSnapshot,
    seccionesStore.getSnapshot,
  )

  const savePeriodo = useCallback((form, editingId = null) => {
    const current = periodosStore.getSnapshot()
    const { nextPeriodos, saved } = applyUpsertPeriodo(current, form, editingId)
    periodosStore.setRecords(nextPeriodos)
    return saved
  }, [])

  const saveCohorte = useCallback((form, periodoId, editingId = null) => {
    const currentCohortes = cohortesStore.getSnapshot()
    const currentSecciones = seccionesStore.getSnapshot()
    const { nextCohortes, nextSecciones, saved } = applyUpsertCohorte(
      currentCohortes,
      currentSecciones,
      form,
      periodoId,
      editingId,
    )
    cohortesStore.setRecords(nextCohortes)
    if (nextSecciones !== currentSecciones) {
      seccionesStore.setRecords(nextSecciones)
    }
    return saved
  }, [])

  const saveSeccion = useCallback(
    (form, { periodoId, cohorte, docenteSeleccionado }, editingId = null) => {
      const current = seccionesStore.getSnapshot()
      const { nextSecciones, saved } = applyUpsertSeccion(
        current,
        form,
        { periodoId, cohorte, docenteSeleccionado },
        editingId,
      )
      seccionesStore.setRecords(nextSecciones)
      return saved
    },
    [],
  )

  const toggleSuspenderSeccion = useCallback((seccionId) => {
    seccionesStore.setRecords((records) =>
      applyToggleSuspenderSeccion(records, seccionId),
    )
  }, [])

  return {
    periodos,
    cohortes,
    secciones,
    savePeriodo,
    saveCohorte,
    saveSeccion,
    toggleSuspenderSeccion,
  }
}
