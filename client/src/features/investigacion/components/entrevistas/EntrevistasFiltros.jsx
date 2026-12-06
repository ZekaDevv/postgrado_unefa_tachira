import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import { cn } from '../../../../utils/cn'
import { NOMBRES_PROGRAMAS_INVESTIGACION } from '../../constants/investigacionConstants'
import { TABS_ENTREVISTAS } from '../../hooks/useEntrevistasRevisionesView'

const PASOS_LABELS = {
  todas: 'Todos',
  jurado: 'Por designar jurado',
  revision: 'En revisión de proyecto',
  entrevista: 'En entrevista privada',
  aptas: 'Aptos a defensa',
}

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
      aria-label="Pasos y filtros de entrevistas y revisiones"
      className="space-y-3"
    >
      <div
        role="tablist"
        aria-label="Etapas secuenciales de revisión"
        className="grid grid-cols-1 divide-y divide-edge overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-y-0"
      >
        {TABS_ENTREVISTAS.map((tab, index) => {
          const active = activeTab === tab.id
          const label = PASOS_LABELS[tab.id] ?? tab.label
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                'flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors',
                active
                  ? 'bg-accent-subtle text-accent'
                  : 'bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink',
              )}
            >
              <span
                className={cn(
                  'text-sm',
                  active ? 'font-semibold text-accent' : 'font-medium text-ink',
                )}
              >
                <span className="mr-1.5 font-mono text-xs tabular-nums opacity-75">
                  {index + 1}.
                </span>
                {label}
              </span>
              <span
                className={cn(
                  'shrink-0 text-sm font-semibold tabular-nums',
                  active ? 'text-accent' : 'text-ink',
                )}
              >
                {tabCounts[tab.id] ?? 0}
              </span>
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 sm:flex-row sm:items-center">
        <div className="flex-1">
          <SearchInput
            id="inv-rev-search"
            aria-label="Buscar por cédula, participante o título"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Buscar por cédula, participante o título..."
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
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3.5 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle"
          >
            Limpiar filtros
          </button>
        )}
      </div>
    </section>
  )
}
