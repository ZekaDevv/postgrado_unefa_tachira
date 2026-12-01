import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import { cn } from '../../../../utils/cn'
import { NOMBRES_PROGRAMAS_INVESTIGACION } from '../../constants/investigacionConstants'
import { TABS_ENTREVISTAS } from '../../hooks/useEntrevistasRevisionesView'

export function EntrevistasFiltros({
  activeTab,
  onTabChange,
  tabCounts,
  searchQuery,
  onSearchChange,
  programaFilter,
  onProgramaChange,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section
      aria-label="Filtros y resumen por etapa"
      className="space-y-3"
    >
      <div
        role="tablist"
        aria-label="Filtrar expedientes por etapa"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
      >
        {TABS_ENTREVISTAS.map((tab) => {
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                'flex flex-col items-start justify-between rounded-[var(--radius-lg)] border px-4 py-3 text-left transition-colors',
                active
                  ? 'border-edge-strong bg-surface-subtle ring-1 ring-edge-strong'
                  : 'border-edge bg-surface hover:bg-surface-subtle/60',
              )}
            >
              <span className="text-xl font-semibold text-ink tabular-nums">
                {tabCounts[tab.id] ?? 0}
              </span>
              <span
                className={cn(
                  'mt-0.5 text-xs',
                  active ? 'font-semibold text-ink' : 'text-ink-secondary',
                )}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-2.5 rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs sm:flex-row sm:items-center">
        <div className="flex-1">
          <SearchInput
            id="inv-rev-search"
            aria-label="Buscar por cédula, participante o título de investigación"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Buscar por cédula, participante o título de investigación..."
          />
        </div>

        <div className="w-full sm:w-80">
          <Select
            id="inv-rev-programa"
            aria-label="Filtrar por programa académico"
            value={programaFilter}
            onChange={(e) => onProgramaChange(e.target.value)}
          >
            <option value="">Todos los programas académicos</option>
            {NOMBRES_PROGRAMAS_INVESTIGACION.map((prog) => (
              <option key={prog} value={prog}>
                {prog}
              </option>
            ))}
          </Select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:bg-surface-subtle"
          >
            Limpiar filtros
          </button>
        )}
      </div>
    </section>
  )
}
