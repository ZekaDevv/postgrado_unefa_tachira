import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, FileDown, FileText, Printer } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { SearchInput } from '../../../components/ui/SearchInput'
import { cn } from '../../../utils/cn'
import { useInvestigacion } from '../../investigacion/hooks/useInvestigacion'
import { AsignacionesTable } from '../components/asignaciones/AsignacionesTable'
import { CargaDocenteModal } from '../components/asignaciones/CargaDocenteModal'
import { CargaPrintableSheet } from '../components/asignaciones/CargaPrintableSheet'
import {
  getTrabajosDocenteInvestigacion,
  usePersonalAcademico,
} from '../hooks/usePersonalAcademico'
import { exportCargaAsTxt } from '../utils/cargaExportHelpers'

const FILTER_MODES = [
  { id: 'todos', label: 'Todos los docentes' },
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

  const [activeKpiFilter, setActiveKpiFilter] = useState('todos')
  const [modalState, setModalState] = useState({ personId: null, mode: 'view' })
  const [isExportOpen, setIsExportOpen] = useState(false)
  const exportMenuRef = useRef(null)

  useEffect(() => {
    if (!isExportOpen) return undefined
    const handlePointerDown = (event) => {
      if (!exportMenuRef.current?.contains(event.target)) {
        setIsExportOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsExportOpen(false)
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isExportOpen])

  const enrichedAll = useMemo(() => {
    return personal.map((person) => {
      const trabajos = getTrabajosDocenteInvestigacion(person, expedientes)
      return {
        person,
        trabajos,
        totalTutorias: trabajos.totalTutorias,
        totalJurados: trabajos.totalJurados,
      }
    })
  }, [personal, expedientes])

  const counts = useMemo(() => {
    return {
      todos: enrichedAll.length,
      unidades: enrichedAll.filter(
        (r) => r.person.unidadesCurriculares.length > 0,
      ).length,
      tutorias: enrichedAll.filter((r) => r.totalTutorias > 0).length,
      jurados: enrichedAll.filter((r) => r.totalJurados > 0).length,
    }
  }, [enrichedAll])

  const filteredIdsSet = useMemo(
    () => new Set(filteredPersonal.map((p) => p.id)),
    [filteredPersonal],
  )

  const rows = useMemo(() => {
    return enrichedAll
      .filter((row) => {
        if (!filteredIdsSet.has(row.person.id)) return false
        if (activeKpiFilter === 'unidades') {
          return row.person.unidadesCurriculares.length > 0
        }
        if (activeKpiFilter === 'tutorias') return row.totalTutorias > 0
        if (activeKpiFilter === 'jurados') return row.totalJurados > 0
        return true
      })
      .sort(
        (a, b) =>
          b.totalTutorias +
          b.totalJurados -
          (a.totalTutorias + a.totalJurados),
      )
  }, [enrichedAll, filteredIdsSet, activeKpiFilter])

  const modalRow = modalState.personId
    ? (enrichedAll.find((r) => r.person.id === modalState.personId) ?? null)
    : null

  const hasFilters = Boolean(
    searchQuery.trim() || activeKpiFilter !== 'todos',
  )

  const handleClearAll = () => {
    resetFilters()
    setActiveKpiFilter('todos')
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      {/* Cabecera */}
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

      {/* Franja horizontal única dividida por bordes finos 1px con 4 conteos clicables */}
      <div
        role="group"
        aria-label="Filtros rápidos de carga académica"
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

      {/* Búsqueda directa */}
      <div className="flex flex-col gap-2 rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-sm">
          <SearchInput
            id="carga-search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            onClear={() => setSearchQuery('')}
            placeholder="Buscar por cédula o docente..."
            aria-label="Buscar por cédula o docente"
          />
        </div>

        <span className="text-xs text-ink-muted tabular-nums">
          Mostrando <strong className="text-ink">{rows.length}</strong> de{' '}
          <strong className="text-ink">{personal.length}</strong> docentes
        </span>
      </div>

      {/* Tabla principal */}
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

      {/* Modal de Cartilla y Asignación */}
      <CargaDocenteModal
        person={modalRow?.person ?? null}
        mode={modalState.mode}
        trabajosInvestigacion={modalRow?.trabajos ?? null}
        onClose={() => setModalState({ personId: null, mode: 'view' })}
        onAssignUnidad={assignUnidadCurricular}
        onRemoveUnidad={removeUnidadCurricular}
      />

      {/* Hoja formal de impresión aislada vía createPortal */}
      <CargaPrintableSheet rows={rows} />
    </div>
  )
}
