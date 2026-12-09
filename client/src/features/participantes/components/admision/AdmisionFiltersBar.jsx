import { RotateCcw } from 'lucide-react'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import {
  ESTADOS_ADMISION,
  ORIGENES_TITULO,
} from '../../constants/participantesConstants'

export function AdmisionFiltersBar({
  searchQuery,
  onSearchChange,
  estadoFilter,
  onEstadoChange,
  origenFilter,
  onOrigenChange,
  filteredCount,
  totalCount,
  selectedCount = 0,
  onClearSelection,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section
      aria-label="Filtros de admisión e ingreso"
      className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-6">
          <label
            htmlFor="adm-search"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Buscar por cédula, nombre o universidad
          </label>
          <SearchInput
            id="adm-search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Ej. V-21.482.910, Rivas o ULA"
          />
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="adm-filter-estado"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Estado
          </label>
          <Select
            id="adm-filter-estado"
            value={estadoFilter}
            onChange={(e) => onEstadoChange(e.target.value)}
          >
            <option value="">Todos</option>
            {ESTADOS_ADMISION.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="adm-filter-origen"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Procedencia
          </label>
          <Select
            id="adm-filter-origen"
            value={origenFilter}
            onChange={(e) => onOrigenChange(e.target.value)}
          >
            <option value="">Todas</option>
            {ORIGENES_TITULO.map((origen) => (
              <option key={origen} value={origen}>
                {origen === 'UNEFA'
                  ? 'Egresado UNEFA'
                  : origen === 'Extranjero'
                    ? 'Universidad Extranjera'
                    : 'Universidad Nacional'}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-edge/70 pt-2 text-xs text-ink-muted">
        <div className="flex flex-wrap items-center gap-3 tabular-nums">
          <span>
            Mostrando <strong className="text-ink">{filteredCount}</strong> de{' '}
            <strong className="text-ink">{totalCount}</strong> registros del
            programa
          </span>
          {selectedCount > 0 && (
            <>
              <span aria-hidden="true" className="text-edge-strong">
                |
              </span>
              <span className="font-medium text-accent">
                {selectedCount}{' '}
                {selectedCount === 1 ? 'seleccionado' : 'seleccionados'}
              </span>
              {onClearSelection && (
                <button
                  type="button"
                  onClick={onClearSelection}
                  className="text-xs text-ink-muted underline hover:text-ink"
                >
                  Deseleccionar todos
                </button>
              )}
            </>
          )}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 font-medium text-accent transition-colors hover:text-accent-hover"
          >
            <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Limpiar filtros</span>
          </button>
        )}
      </div>
    </section>
  )
}
