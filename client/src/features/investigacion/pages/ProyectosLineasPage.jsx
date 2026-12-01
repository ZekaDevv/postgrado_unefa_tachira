import { useMemo, useState } from 'react'
import { Button } from '../../../components/ui/Button'
import { cn } from '../../../utils/cn'
import { CambioTutorModal } from '../components/proyectos/CambioTutorModal'
import { LineasBancoModal } from '../components/proyectos/LineasBancoModal'
import { ProyectoFormModal } from '../components/proyectos/ProyectoFormModal'
import { ProyectosFiltros } from '../components/proyectos/ProyectosFiltros'
import { ProyectosTabla } from '../components/proyectos/ProyectosTabla'
import { ExpedienteDetalleModal } from '../components/shared/ExpedienteDetalleModal'
import { ExportarInvestigacionModal } from '../components/shared/ExportarInvestigacionModal'
import { useInvestigacion } from '../hooks/useInvestigacion'
import { useProyectosLineasView } from '../hooks/useProyectosLineasView'

const SEGMENTOS_RESUMEN = [
  { id: 'todos', label: 'Todos', estados: null },
  {
    id: 'comite',
    label: 'Propuesta en Comité',
    estados: ['Propuesta en Comité'],
  },
  {
    id: 'desarrollo',
    label: 'En Desarrollo',
    estados: ['Tema Aprobado', 'Proyecto en Desarrollo'],
  },
  {
    id: 'consignados',
    label: 'Consignados',
    estados: ['Proyecto Consignado'],
  },
]

export function ProyectosLineasPage() {
  const {
    expedientes,
    bancoTemas,
    addExpediente,
    updateExpediente,
    aprobarTema,
    consignarProyecto,
    cambiarTutor,
    addTemaBanco,
  } = useInvestigacion()

  const {
    searchQuery,
    setSearchQuery,
    programaFilter,
    setProgramaFilter,
    lineaFilter,
    setLineaFilter,
    estadoFilter,
    setEstadoFilter,
    lineasDisponibles,
    summary,
    expedientesFase,
    filteredList,
    hasActiveFilters,
    resetFilters,
  } = useProyectosLineasView(expedientes)

  const [activeSegment, setActiveSegment] = useState('todos')
  const [viewingId, setViewingId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [selectedTemaBanco, setSelectedTemaBanco] = useState(null)
  const [cambioTutorId, setCambioTutorId] = useState(null)
  const [isBancoOpen, setIsBancoOpen] = useState(false)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const segmentCounts = {
    todos: summary.total,
    comite: summary.enComite,
    desarrollo: summary.enDesarrollo,
    consignados: summary.consignados,
  }

  const visibleItems = useMemo(() => {
    const seg = SEGMENTOS_RESUMEN.find((s) => s.id === activeSegment)
    if (!seg?.estados) return filteredList
    return filteredList.filter((item) => seg.estados.includes(item.estado))
  }, [filteredList, activeSegment])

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
    setSelectedTemaBanco(null)
    setIsFormOpen(true)
  }

  const handleOpenEdit = (item) => {
    setEditingId(item.id)
    setSelectedTemaBanco(null)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingId(null)
    setSelectedTemaBanco(null)
  }

  const handleSaveForm = (payload) => {
    if (editingId) {
      updateExpediente(editingId, payload)
    } else {
      addExpediente(payload)
    }
    handleCloseForm()
  }

  const handleSelectTemaParaProyecto = (tema) => {
    setIsBancoOpen(false)
    setEditingId(null)
    setSelectedTemaBanco(tema)
    setIsFormOpen(true)
  }

  const handleResetAll = () => {
    setActiveSegment('todos')
    resetFilters()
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
            onClick={() => setIsBancoOpen(true)}
            className="shrink-0"
          >
            Líneas y Banco de Temas
          </Button>

          <Button
            variant="secondary"
            size="md"
            disabled={visibleItems.length === 0}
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

      <nav
        aria-label="Resumen por etapa de proyectos"
        className="border border-edge bg-surface"
      >
        <div
          role="tablist"
          aria-label="Filtrar proyectos por etapa"
          className="grid grid-cols-2 divide-y divide-edge sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          {SEGMENTOS_RESUMEN.map((seg) => {
            const active = activeSegment === seg.id
            return (
              <button
                key={seg.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSegment(seg.id)}
                className={cn(
                  'flex flex-col items-start px-4 py-3 text-left transition-colors',
                  active
                    ? 'bg-surface-subtle font-semibold text-ink'
                    : 'bg-surface text-ink-secondary hover:bg-surface-subtle/50 hover:text-ink',
                )}
              >
                <span className="text-xl font-semibold text-ink tabular-nums">
                  {segmentCounts[seg.id] ?? 0}
                </span>
                <span className="mt-0.5 text-xs">{seg.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      <ProyectosFiltros
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        programaFilter={programaFilter}
        onProgramaChange={setProgramaFilter}
        lineaFilter={lineaFilter}
        onLineaChange={setLineaFilter}
        lineasDisponibles={lineasDisponibles}
        estadoFilter={estadoFilter}
        onEstadoChange={setEstadoFilter}
        filteredCount={visibleItems.length}
        totalCount={expedientesFase.length}
        hasActiveFilters={hasActiveFilters || activeSegment !== 'todos'}
        onResetFilters={handleResetAll}
      />

      <ProyectosTabla
        items={visibleItems}
        hasActiveFilters={hasActiveFilters || activeSegment !== 'todos'}
        onResetFilters={handleResetAll}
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
          key={editingId ?? selectedTemaBanco?.id ?? 'nuevo-proyecto'}
          expediente={editingExpediente}
          temaBanco={selectedTemaBanco}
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
        isOpen={isBancoOpen}
        onClose={() => setIsBancoOpen(false)}
        bancoTemas={bancoTemas}
        onAddTema={addTemaBanco}
        onSelectTemaParaProyecto={handleSelectTemaParaProyecto}
      />

      <ExportarInvestigacionModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        vista="proyectos"
        registros={visibleItems}
      />
    </div>
  )
}
