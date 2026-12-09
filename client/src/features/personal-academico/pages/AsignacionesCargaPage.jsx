import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { ChevronDown, FileDown, FileText, Printer } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import {
  ProgramScopeBar,
  ProgramScopeGrid,
} from '../../../components/ui/ProgramScopeSelector'
import { SearchInput } from '../../../components/ui/SearchInput'
import { cn } from '../../../utils/cn'
import { useInvestigacion } from '../../investigacion/hooks/useInvestigacion'
import { AsignacionesTable } from '../components/asignaciones/AsignacionesTable'
import { CargaDocenteModal } from '../components/asignaciones/CargaDocenteModal'
import { CargaPrintableSheet } from '../components/asignaciones/CargaPrintableSheet'
import { useAsignacionesCargaView } from '../hooks/useAsignacionesCargaView'
import { usePersonalAcademico } from '../hooks/usePersonalAcademico'
import {
  PERSONAL_SCOPE_OPTIONS,
  usePersonalProgramaScope,
} from '../hooks/usePersonalProgramaScope'
import { exportCargaAsTxt } from '../utils/cargaExportHelpers'

const FILTER_MODES = [
  { id: 'todos', label: 'Docentes del programa' },
  { id: 'unidades', label: 'Con unidades curriculares' },
  { id: 'tutorias', label: 'Con tutorías activas' },
  { id: 'jurados', label: 'En jurados evaluadores' },
]

export function AsignacionesCargaPage() {
  const {
    personal,
    filteredPersonal,
    searchQuery,
    setSearchQuery,
    resetFilters,
    assignUnidadCurricular,
    removeUnidadCurricular,
  } = usePersonalAcademico()
  const { expedientes } = useInvestigacion()
  const {
    programaSeleccionado,
    nivelPrograma,
    seleccionarPrograma,
    limpiarPrograma,
  } = usePersonalProgramaScope()

  const {
    activeKpiFilter,
    setActiveKpiFilter,
    isTutoresFilter,
    clearUrlFilters,
    programGroups,
    enrichedProgram,
    counts,
    rows,
  } = useAsignacionesCargaView(
    personal,
    filteredPersonal,
    expedientes,
    programaSeleccionado,
  )

  const [searchParams, setSearchParams] = useSearchParams()
  const paramBuscar = searchParams.get('buscar') ?? ''
  useEffect(() => {
    if (paramBuscar) {
      setSearchQuery(paramBuscar)
    }
  }, [paramBuscar, setSearchQuery])

  const [modalState, setModalState] = useState({ personId: null, mode: 'view' })
  const [isExportOpen, setIsExportOpen] = useState(false)
  const exportMenuRef = useRef(null)

  useEffect(() => {
    if (!isExportOpen) return undefined
    const onPointerDown = (event) => {
      if (!exportMenuRef.current?.contains(event.target)) {
        setIsExportOpen(false)
      }
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsExportOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isExportOpen])

  if (!programaSeleccionado) {
    return (
      <ProgramScopeGrid
        title="Carga Académica"
        groups={programGroups}
        onSelect={seleccionarPrograma}
      />
    )
  }

  const modalRow = modalState.personId
    ? (enrichedProgram.find((r) => r.person.id === modalState.personId) ?? null)
    : null
  const hasFilters = Boolean(
    searchQuery.trim() ||
      (activeKpiFilter && activeKpiFilter !== 'todos') ||
      isTutoresFilter,
  )
  const handleClearAll = () => {
    resetFilters()
    setActiveKpiFilter('todos')
    clearUrlFilters()
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Carga Académica
        </h1>

        <div ref={exportMenuRef} className="relative self-start sm:self-auto">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => setIsExportOpen((prev) => !prev)}
            aria-expanded={isExportOpen}
            aria-haspopup="menu"
          >
            <FileDown size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar</span>
            <ChevronDown size={14} strokeWidth={1.75} aria-hidden="true" />
          </Button>

          {isExportOpen && (
            <div
              role="menu"
              aria-label="Opciones de exportación"
              className="absolute right-0 z-30 mt-1.5 w-56 rounded-[var(--radius-md)] border border-edge bg-surface-elevated p-1 shadow-md"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setIsExportOpen(false)
                  window.print()
                }}
                className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-left text-xs font-medium text-ink transition-colors hover:bg-surface-subtle"
              >
                <Printer size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Exportar PDF / Imprimir</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setIsExportOpen(false)
                  exportCargaAsTxt(rows)
                }}
                className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-left text-xs font-medium text-ink transition-colors hover:bg-surface-subtle"
              >
                <FileText size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Exportar Texto Plano (.txt)</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <ProgramScopeBar
        badgeLabel={nivelPrograma}
        selectedValue={programaSeleccionado}
        selectedLabel={programaSeleccionado}
        options={PERSONAL_SCOPE_OPTIONS}
        onSelect={(prog) => {
          seleccionarPrograma(prog)
          handleClearAll()
        }}
        onClear={() => {
          limpiarPrograma()
          handleClearAll()
        }}
      />

      <div
        role="group"
        aria-label="Filtros rápidos de carga académica del programa"
        className="grid grid-cols-2 divide-x divide-y divide-edge overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-xs lg:grid-cols-4 lg:divide-y-0"
      >
        {FILTER_MODES.map((item) => {
          const isActive = activeKpiFilter === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveKpiFilter(item.id)}
              aria-pressed={isActive}
              className={cn(
                'flex flex-col items-start px-4 py-3 text-left transition-colors duration-150',
                isActive
                  ? 'bg-surface-subtle'
                  : 'bg-surface hover:bg-surface-subtle/50',
              )}
            >
              <span
                className={cn(
                  'text-xs font-medium tracking-wide uppercase',
                  isActive ? 'text-accent' : 'text-ink-muted',
                )}
              >
                {item.label}
              </span>
              <span className="mt-1 font-mono text-lg font-medium text-ink tabular-nums">
                {counts[item.id]}
              </span>
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-2 rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-sm">
          <SearchInput
            id="carga-search"
            value={searchQuery}
            onChange={(event) => {
              const val = event.target.value
              setSearchQuery(val)
              if (!val && paramBuscar) {
                setSearchParams(
                  (prev) => {
                    const next = new URLSearchParams(prev)
                    next.delete('buscar')
                    return next
                  },
                  { replace: true },
                )
              }
            }}
            onClear={() => {
              setSearchQuery('')
              if (paramBuscar) {
                setSearchParams(
                  (prev) => {
                    const next = new URLSearchParams(prev)
                    next.delete('buscar')
                    return next
                  },
                  { replace: true },
                )
              }
            }}
            placeholder="Buscar por cédula o docente..."
            aria-label="Buscar por cédula o docente"
          />
        </div>

        <span className="text-xs text-ink-muted tabular-nums">
          Mostrando <strong className="text-ink">{rows.length}</strong> de{' '}
          <strong className="text-ink">{enrichedProgram.length}</strong>{' '}
          docentes del programa
        </span>
      </div>

      <AsignacionesTable
        rows={rows}
        hasFilters={hasFilters}
        onClearAll={handleClearAll}
        onViewCartilla={(personId) =>
          setModalState({ personId, mode: 'view' })
        }
        onAssignCarga={(personId) =>
          setModalState({ personId, mode: 'assign' })
        }
      />

      <CargaDocenteModal
        person={modalRow?.person ?? null}
        mode={modalState.mode}
        trabajosInvestigacion={modalRow?.trabajos ?? null}
        onClose={() => setModalState({ personId: null, mode: 'view' })}
        onAssignUnidad={assignUnidadCurricular}
        onRemoveUnidad={removeUnidadCurricular}
      />

      <CargaPrintableSheet rows={rows} />
    </div>
  )
}
