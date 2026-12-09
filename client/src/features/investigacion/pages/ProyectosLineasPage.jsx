import { useMemo, useState } from 'react'
import { Button } from '../../../components/ui/Button'
import {
  ProgramScopeBar,
  ProgramScopeGrid,
} from '../../../components/ui/ProgramScopeSelector'
import { CambioTutorModal } from '../components/proyectos/CambioTutorModal'
import { LineasBancoModal } from '../components/proyectos/LineasBancoModal'
import { ProyectoFormModal } from '../components/proyectos/ProyectoFormModal'
import { ProyectosFiltros } from '../components/proyectos/ProyectosFiltros'
import { ProyectosLineasSidebar } from '../components/proyectos/ProyectosLineasSidebar'
import { ProyectosTabla } from '../components/proyectos/ProyectosTabla'
import { ExpedienteDetalleModal } from '../components/shared/ExpedienteDetalleModal'
import { ExportarInvestigacionModal } from '../components/shared/ExportarInvestigacionModal'
import { useInvestigacion } from '../hooks/useInvestigacion'
import {
  INVESTIGACION_SCOPE_OPTIONS,
  buildInvestigacionProgramGroups,
  useInvestigacionProgramaScope,
} from '../hooks/useInvestigacionProgramaScope'
import { useProyectosLineasView } from '../hooks/useProyectosLineasView'

export function ProyectosLineasPage() {
  const {
    expedientes,
    addExpediente,
    updateExpediente,
    aprobarTema,
    consignarProyecto,
    cambiarTutor,
  } = useInvestigacion()

  const {
    programaSeleccionado,
    nivelPrograma,
    seleccionarPrograma,
    limpiarPrograma,
  } = useInvestigacionProgramaScope()

  const {
    countByPrograma,
    programExpedientes,
    searchQuery,
    setSearchQuery,
    lineaFilter,
    setLineaFilter,
    estadoFilter,
    setEstadoFilter,
    lineasDisponibles,
    filteredList,
    hasActiveFilters,
    resetFilters,
  } = useProyectosLineasView(expedientes, programaSeleccionado)

  const [viewingId, setViewingId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [cambioTutorId, setCambioTutorId] = useState(null)
  const [isLineasOpen, setIsLineasOpen] = useState(false)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const programGroups = useMemo(
    () => buildInvestigacionProgramGroups(countByPrograma, 'proyectos'),
    [countByPrograma],
  )

  const countsByLinea = useMemo(() => {
    const counts = {}
    for (const item of programExpedientes) {
      counts[item.lineaInvestigacion] =
        (counts[item.lineaInvestigacion] ?? 0) + 1
    }
    return counts
  }, [programExpedientes])

  if (!programaSeleccionado) {
    return (
      <ProgramScopeGrid
        title="Proyectos y Líneas"
        groups={programGroups}
        onSelect={seleccionarPrograma}
      />
    )
  }

  const viewingExpediente = viewingId
    ? (expedientes.find((item) => item.id === viewingId) ?? null)
    : null
  const editingExpediente = editingId
    ? (expedientes.find((item) => item.id === editingId) ?? null)
    : null
  const cambioTutorExpediente = cambioTutorId
    ? (expedientes.find((item) => item.id === cambioTutorId) ?? null)
    : null

  const handleOpenCreate = () => {
    setEditingId(null)
    setIsFormOpen(true)
  }

  const handleOpenEdit = (item) => {
    setEditingId(item.id)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingId(null)
  }

  const handleSaveForm = (payload) => {
    if (editingId) {
      updateExpediente(editingId, payload)
    } else {
      addExpediente(payload)
    }
    handleCloseForm()
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Proyectos y Líneas
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="md"
            disabled={filteredList.length === 0}
            onClick={() => setIsExportOpen(true)}
            className="shrink-0"
          >
            Exportar Listado
          </Button>

          <Button
            variant="primary"
            size="md"
            onClick={handleOpenCreate}
            className="shrink-0"
          >
            Registrar Proyecto
          </Button>
        </div>
      </div>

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

      <ProyectosFiltros
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        estadoFilter={estadoFilter}
        onEstadoChange={setEstadoFilter}
        filteredCount={filteredList.length}
        totalCount={programExpedientes.length}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[30%_1fr] lg:items-start">
        <ProyectosLineasSidebar
          lineas={lineasDisponibles}
          countsByLinea={countsByLinea}
          totalCount={programExpedientes.length}
          selectedLinea={lineaFilter}
          onSelectLinea={setLineaFilter}
          onOpenCatalogo={() => setIsLineasOpen(true)}
        />

        <ProyectosTabla
          items={filteredList}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={resetFilters}
          onView={setViewingId}
          onEdit={handleOpenEdit}
          onCambiarTutor={(item) => setCambioTutorId(item.id)}
          onAprobarTema={(item) =>
            aprobarTema(item.id, {
              actaComite: 'Acta Ordinaria 2026',
              observaciones: 'Tema aprobado por Comité Académico.',
            })
          }
          onConsignarProyecto={(item) =>
            consignarProyecto(item.id, {
              prerrequisitosVerificados: true,
              autorizacionEscritaTutor: true,
            })
          }
        />
      </div>

      <ExpedienteDetalleModal
        expediente={viewingExpediente}
        onClose={() => setViewingId(null)}
        onEdit={(item) => {
          setViewingId(null)
          handleOpenEdit(item)
        }}
      />

      {isFormOpen && (
        <ProyectoFormModal
          key={editingId ?? `nuevo-proyecto-${programaSeleccionado}`}
          expediente={editingExpediente}
          defaultPrograma={programaSeleccionado}
          onClose={handleCloseForm}
          onSave={handleSaveForm}
        />
      )}

      {cambioTutorExpediente && (
        <CambioTutorModal
          key={cambioTutorExpediente.id}
          expediente={cambioTutorExpediente}
          onClose={() => setCambioTutorId(null)}
          onConfirm={(id, payload) => {
            cambiarTutor(id, payload)
            setCambioTutorId(null)
          }}
        />
      )}

      <LineasBancoModal
        isOpen={isLineasOpen}
        onClose={() => setIsLineasOpen(false)}
      />

      <ExportarInvestigacionModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        vista="proyectos"
        registros={filteredList}
      />
    </div>
  )
}
