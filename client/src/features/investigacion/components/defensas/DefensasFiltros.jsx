import { Button } from '../../../../components/ui/Button'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import { cn } from '../../../../utils/cn'
import { NOMBRES_PROGRAMAS_INVESTIGACION } from '../../constants/investigacionConstants'
import {
  ESTADOS_FASE_DEFENSAS,
  TABS_DEFENSAS,
  formatEstadoCierreFormal,
} from '../../hooks/useDefensasVeredictosView'

export function DefensasFiltros({
  activeTab,
  onTabChange,
  tabCounts,
  searchQuery,
  onSearchChange,
  programaFilter,
  onProgramaChange,
  estadoFilter,
  onEstadoChange,
  hasActiveFilters,
  onResetFilters,
  onOpenExport,
  totalVisible,
}) {
  return (
    <section aria-label="Resumen y filtros de defensas y veredictos" className="space-y-3">
      <div
        role="tablist"
        aria-label="Filtrar expedientes de defensa por etapa"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
      >
        {TABS_DEFENSAS.map((tab) => {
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

      <div className="flex flex-col gap-2.5 rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs lg:flex-row lg:items-center">
        <div className="flex-1">
          <SearchInput
            id="inv-def-search"
            aria-label="Buscar por cédula, participante o título de investigación"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Buscar por cédula, participante o título de investigación..."
          />
        </div>

        <div className="w-full lg:w-72">
          <Select
            id="inv-def-programa"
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

        <div className="w-full lg:w-64">
          <Select
            id="inv-def-estado"
            aria-label="Filtrar por estado de cierre"
            value={estadoFilter}
            onChange={(e) => onEstadoChange(e.target.value)}
          >
            <option value="">Todos los estados</option>
            {ESTADOS_FASE_DEFENSAS.map((st) => (
              <option key={st} value={st}>
                {formatEstadoCierreFormal(st)}
              </option>
            ))}
          </Select>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {hasActiveFilters && (
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={onResetFilters}
            >
              Limpiar filtros
            </Button>
          )}
          <Button
            type="button"
            variant="secondary"
            size="md"
            disabled={totalVisible === 0}
            onClick={onOpenExport}
          >
            Exportar Listado
          </Button>
        </div>
      </div>
    </section>
  )
}
