import { cn } from '../../../../utils/cn'
import { EstadosProcesoGrid } from './EstadosProcesoGrid'
import { PeriodosTable } from './PeriodosTable'
import { ProgramasFiltersBar } from './ProgramasFiltersBar'

const SUBCATALOGOS = [
  { id: 'periodos', label: 'Períodos y Cohortes' },
  { id: 'estados', label: 'Estados de Proceso' },
]

export function CatalogosSistemaSection({
  activeCatalogo,
  onSelectCatalogo,
  searchQuery,
  onSearchChange,
  nivelFilter,
  onNivelChange,
  estadoFilter,
  onEstadoChange,
  filteredPeriodos,
  totalPeriodos,
  estadosProceso,
  hasActiveFilters,
  onResetFilters,
  onEditPeriodo,
  onConfigureProceso,
}) {
  return (
    <div className="space-y-4">
      <div
        role="tablist"
        aria-label="Catálogos auxiliares del sistema"
        className="inline-flex flex-wrap items-center gap-1 rounded-[var(--radius-md)] border border-edge bg-surface p-1"
      >
        {SUBCATALOGOS.map((sub) => {
          const isSelected = activeCatalogo === sub.id
          return (
            <button
              key={sub.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCatalogo(sub.id)}
              className={cn(
                'cursor-pointer rounded-[var(--radius-sm)] px-3 py-1.5 text-sm font-medium transition-colors',
                isSelected
                  ? 'bg-brand text-on-brand'
                  : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink',
              )}
            >
              {sub.label}
            </button>
          )
        })}
      </div>

      {activeCatalogo === 'periodos' && (
        <>
          <ProgramasFiltersBar
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            nivelFilter={nivelFilter}
            onNivelChange={onNivelChange}
            estadoFilter={estadoFilter}
            onEstadoChange={onEstadoChange}
            filteredCount={filteredPeriodos.length}
            totalCount={totalPeriodos}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={onResetFilters}
            showCatalogSelects={false}
          />

          <PeriodosTable items={filteredPeriodos} onEdit={onEditPeriodo} />
        </>
      )}

      {activeCatalogo === 'estados' && (
        <EstadosProcesoGrid
          items={estadosProceso}
          onConfigure={onConfigureProceso}
        />
      )}
    </div>
  )
}
