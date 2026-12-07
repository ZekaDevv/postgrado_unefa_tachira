import { useMemo, useState } from 'react'
import {
  ProgramScopeBar,
  ProgramScopeGrid,
} from '../../../components/ui/ProgramScopeSelector'
import { ActaDefensaPrintSheet } from '../components/defensas/ActaDefensaPrintSheet'
import { DefensasEvaluadasTabla } from '../components/defensas/DefensasEvaluadasTabla'
import { DefensasFiltros } from '../components/defensas/DefensasFiltros'
import { DefensasTabla } from '../components/defensas/DefensasTabla'
import { ProgramarDefensaModal } from '../components/defensas/ProgramarDefensaModal'
import { VeredictoActaModal } from '../components/defensas/VeredictoActaModal'
import { ExpedienteDetalleModal } from '../components/shared/ExpedienteDetalleModal'
import { ExportarInvestigacionModal } from '../components/shared/ExportarInvestigacionModal'
import { useDefensasVeredictosView } from '../hooks/useDefensasVeredictosView'
import { useInvestigacion } from '../hooks/useInvestigacion'
import {
  INVESTIGACION_SCOPE_OPTIONS,
  buildInvestigacionProgramGroups,
  useInvestigacionProgramaScope,
} from '../hooks/useInvestigacionProgramaScope'

const ESTADOS_LOGISTICA = new Set([
  'Apto para Defensa',
  'Defensa Programada',
  'Suspendida / Reprogramada',
])

export function DefensasVeredictosPage() {
  const {
    expedientes,
    programarDefensa,
    suspenderDefensa,
    sustituirMiembroJurado,
    emitirVeredicto,
  } = useInvestigacion()

  const {
    programaSeleccionado,
    nivelPrograma,
    seleccionarPrograma,
    limpiarPrograma,
  } = useInvestigacionProgramaScope()

  const {
    countByPrograma,
    searchQuery,
    setSearchQuery,
    filteredList,
    hasActiveFilters,
    resetFilters,
  } = useDefensasVeredictosView(expedientes, programaSeleccionado)

  const [viewingId, setViewingId] = useState(null)
  const [programarTargetId, setProgramarTargetId] = useState(null)
  const [veredictoTargetId, setVeredictoTargetId] = useState(null)
  const [printingId, setPrintingId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const programGroups = useMemo(
    () => buildInvestigacionProgramGroups(countByPrograma, 'defensas'),
    [countByPrograma],
  )

  const { proximasDefensas, evaluadosYCierre } = useMemo(() => {
    const proximas = []
    const evaluados = []
    for (const item of filteredList) {
      if (ESTADOS_LOGISTICA.has(item.estado)) {
        proximas.push(item)
      } else {
        evaluados.push(item)
      }
    }
    proximas.sort((a, b) =>
      (a.defensa?.fecha || '9999-12-31').localeCompare(
        b.defensa?.fecha || '9999-12-31',
      ),
    )
    return { proximasDefensas: proximas, evaluadosYCierre: evaluados }
  }, [filteredList])

  if (!programaSeleccionado) {
    return (
      <ProgramScopeGrid
        title="Defensas y Veredictos"
        groups={programGroups}
        onSelect={seleccionarPrograma}
      />
    )
  }

  const viewingExpediente = viewingId
    ? (expedientes.find((item) => item.id === viewingId) ?? null)
    : null
  const programarTarget = programarTargetId
    ? (expedientes.find((item) => item.id === programarTargetId) ?? null)
    : null
  const veredictoTarget = veredictoTargetId
    ? (expedientes.find((item) => item.id === veredictoTargetId) ?? null)
    : null
  const printingExpediente = printingId
    ? (expedientes.find((item) => item.id === printingId) ?? null)
    : null

  const handleImprimirActa = (item) => {
    setPrintingId(item.id)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.print()
      })
    })
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-5">
      <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        Defensas y Veredictos
      </h1>

      <ProgramScopeBar
        badgeLabel={nivelPrograma}
        selectedValue={programaSeleccionado}
        selectedLabel={programaSeleccionado}
        options={INVESTIGACION_SCOPE_OPTIONS}
        onSelect={(prog) => {
          seleccionarPrograma(prog)
          resetFilters()
        }}
        onClear={() => {
          limpiarPrograma()
          resetFilters()
        }}
      />

      <DefensasFiltros
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
        onOpenExport={() => setIsExportOpen(true)}
        totalVisible={filteredList.length}
      />

      <DefensasTabla
        items={proximasDefensas}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
        onView={setViewingId}
        onProgramarDefensa={(item) => setProgramarTargetId(item.id)}
        onRegistrarVeredicto={(item) => setVeredictoTargetId(item.id)}
      />

      <DefensasEvaluadasTabla
        items={evaluadosYCierre}
        onView={setViewingId}
        onRegistrarVeredicto={(item) => setVeredictoTargetId(item.id)}
        onImprimirActa={handleImprimirActa}
      />

      <ExpedienteDetalleModal
        expediente={viewingExpediente}
        onClose={() => setViewingId(null)}
      />

      {programarTarget && (
        <ProgramarDefensaModal
          key={programarTarget.id}
          expediente={programarTarget}
          onClose={() => setProgramarTargetId(null)}
          onProgramar={(id, payload) => {
            programarDefensa(id, payload)
            setProgramarTargetId(null)
          }}
          onSuspender={(id, payload) => {
            suspenderDefensa(id, payload)
            setProgramarTargetId(null)
          }}
          onSustituirJurado={sustituirMiembroJurado}
        />
      )}

      {veredictoTarget && (
        <VeredictoActaModal
          key={veredictoTarget.id}
          expediente={veredictoTarget}
          onClose={() => setVeredictoTargetId(null)}
          onConfirm={(id, payload) => {
            emitirVeredicto(id, payload)
            setVeredictoTargetId(null)
          }}
        />
      )}

      <ExportarInvestigacionModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        vista="defensas"
        registros={filteredList}
      />

      <ActaDefensaPrintSheet expediente={printingExpediente} />
    </div>
  )
}
