import { useCallback, useMemo, useSyncExternalStore } from 'react'
import { createLocalStore } from '../../../utils/createLocalStore'
import {
  BANCO_TEMAS_INICIAL,
  LINEAS_INVESTIGACION_POR_PROGRAMA,
  PROGRAMAS_INVESTIGACION,
} from '../constants/investigacionConstants'
import investigacionMock from '../data/investigacionMock.json'
import {
  applyAprobarTema,
  applyAsignarJurado,
  applyCambioTutor,
  applyConsignarProyecto,
  applyEmitirVeredicto,
  applyGuardarActaEntrevistaPrivada,
  applyProgramarDefensa,
  applyRegistrarDictamenRevision,
  applySuspenderDefensa,
  applySustituirMiembroJurado,
  applyToggleDisponibilidadTema,
  applyUpdateExpediente,
  buildNewExpedienteInvestigacion,
  buildNewTemaBanco,
} from '../utils/investigacionMutations'
import {
  normalizeExpedienteInvestigacion,
  normalizeTemaBanco,
} from '../utils/investigacionNormalizer'
import { computeInvestigacionStats } from '../utils/investigacionSelectors'

export {
  calcularNotaArt110,
  calcularPromedioJurado,
  filterExpedientes,
  filterExpedientesPorFase,
  getAlertasPlazosExpediente,
  getFasePorEstado,
  getProgramaInvestigacionConfig,
  getReglasNivel,
  numeroALetrasCalificacion,
  validarComposicionJurado,
  validarGradoTutor,
} from '../utils/investigacionSelectors'

const STORAGE_KEY_EXPEDIENTES = 'unefa_postgrado_investigacion_v3'
const STORAGE_KEY_TEMAS = 'unefa_postgrado_investigacion_temas_v3'

const expedientesStore = createLocalStore({
  storageKey: STORAGE_KEY_EXPEDIENTES,
  initialData: investigacionMock,
  normalize: normalizeExpedienteInvestigacion,
})

const bancoTemasStore = createLocalStore({
  storageKey: STORAGE_KEY_TEMAS,
  initialData: BANCO_TEMAS_INICIAL,
  normalize: normalizeTemaBanco,
})

export function useInvestigacion() {
  const expedientes = useSyncExternalStore(
    expedientesStore.subscribe,
    expedientesStore.getSnapshot,
    expedientesStore.getSnapshot,
  )

  const bancoTemas = useSyncExternalStore(
    bancoTemasStore.subscribe,
    bancoTemasStore.getSnapshot,
    bancoTemasStore.getSnapshot,
  )

  const stats = useMemo(
    () => computeInvestigacionStats(expedientes, bancoTemas),
    [expedientes, bancoTemas],
  )

  const addExpediente = useCallback((payload) => {
    const current = expedientesStore.getSnapshot()
    const created = buildNewExpedienteInvestigacion(current, payload)
    expedientesStore.setRecords([created, ...current])
    return created
  }, [])

  const updateExpediente = useCallback((id, payload) => {
    const current = expedientesStore.getSnapshot()
    const nextRecords = applyUpdateExpediente(current, id, payload)
    const updatedRecord = nextRecords.find((item) => item.id === id) ?? null
    if (updatedRecord) {
      expedientesStore.setRecords(nextRecords)
    }
    return updatedRecord
  }, [])

  const aprobarTema = useCallback((id, payload) => {
    expedientesStore.setRecords((records) =>
      applyAprobarTema(records, id, payload),
    )
  }, [])

  const consignarProyecto = useCallback((id, payload) => {
    expedientesStore.setRecords((records) =>
      applyConsignarProyecto(records, id, payload),
    )
  }, [])

  const cambiarTutor = useCallback((id, payload) => {
    expedientesStore.setRecords((records) =>
      applyCambioTutor(records, id, payload),
    )
  }, [])

  const asignarJurado = useCallback((id, payload) => {
    expedientesStore.setRecords((records) =>
      applyAsignarJurado(records, id, payload),
    )
  }, [])

  const registrarDictamenRevision = useCallback((id, payload) => {
    expedientesStore.setRecords((records) =>
      applyRegistrarDictamenRevision(records, id, payload),
    )
  }, [])

  const guardarActaEntrevistaPrivada = useCallback((id, payload) => {
    expedientesStore.setRecords((records) =>
      applyGuardarActaEntrevistaPrivada(records, id, payload),
    )
  }, [])

  const programarDefensa = useCallback((id, payload) => {
    expedientesStore.setRecords((records) =>
      applyProgramarDefensa(records, id, payload),
    )
  }, [])

  const suspenderDefensa = useCallback((id, payload) => {
    expedientesStore.setRecords((records) =>
      applySuspenderDefensa(records, id, payload),
    )
  }, [])

  const sustituirMiembroJurado = useCallback((id, payload) => {
    expedientesStore.setRecords((records) =>
      applySustituirMiembroJurado(records, id, payload),
    )
  }, [])

  const emitirVeredicto = useCallback((id, payload) => {
    expedientesStore.setRecords((records) =>
      applyEmitirVeredicto(records, id, payload),
    )
  }, [])

  const addTemaBanco = useCallback((payload) => {
    const current = bancoTemasStore.getSnapshot()
    const created = buildNewTemaBanco(current, payload)
    bancoTemasStore.setRecords([created, ...current])
    return created
  }, [])

  const toggleDisponibilidadTema = useCallback((id) => {
    bancoTemasStore.setRecords((temas) =>
      applyToggleDisponibilidadTema(temas, id),
    )
  }, [])

  return {
    expedientes,
    bancoTemas,
    lineasPorPrograma: LINEAS_INVESTIGACION_POR_PROGRAMA,
    programas: PROGRAMAS_INVESTIGACION,
    stats,
    addExpediente,
    updateExpediente,
    aprobarTema,
    consignarProyecto,
    cambiarTutor,
    asignarJurado,
    registrarDictamenRevision,
    guardarActaEntrevistaPrivada,
    programarDefensa,
    suspenderDefensa,
    sustituirMiembroJurado,
    emitirVeredicto,
    addTemaBanco,
    toggleDisponibilidadTema,
  }
}
