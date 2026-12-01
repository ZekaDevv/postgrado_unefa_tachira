import { RotateCcw } from 'lucide-react'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import {
  ESTADOS_COMPROMISO,
  ORIGENES_COMPROMISO,
  PROGRAMAS_PLANIFICACION,
} from '../../constants/planificacionConstants'

export function CompromisosFiltersBar({
  searchQuery,
  onSearchChange,
  origenFilter,
  onOrigenChange,
  programaFilter,
  onProgramaChange,
  estadoFilter,
  onEstadoChange,
  filteredCount,
  totalCount,
  hasActiveFilters,
  onReset,
}) {
  return (
    <section
      aria-label="Filtros de compromisos y acuerdos"
      className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-4">
          <label
            htmlFor="comp-search"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Buscar código, acuerdo o responsable
          </label>
          <SearchInput
            id="comp-search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Ej. COMP-001, jurados o Secretaría"
          />
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="comp-filter-origen"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Instancia
          </label>
          <Select
            id="comp-filter-origen"
            value={origenFilter}
            onChange={(e) => onOrigenChange(e.target.value)}
          >
            <option value="">Todas las instancias</option>
            {ORIGENES_COMPROMISO.map((orig) => (
              <option key={orig} value={orig}>
                {orig}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="comp-filter-programa"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Programa
          </label>
          <Select
            id="comp-filter-programa"
            value={programaFilter}
            onChange={(e) => onProgramaChange(e.target.value)}
          >
            <option value="">Todos los programas</option>
            {PROGRAMAS_PLANIFICACION.map((prog) => (
              <option key={prog} value={prog}>
                {prog}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="comp-filter-estado"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Estado
          </label>
          <Select
            id="comp-filter-estado"
            value={estadoFilter}
            onChange={(e) => onEstadoChange(e.target.value)}
          >
            <option value="">Todos</option>
            {ESTADOS_COMPROMISO.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-edge/70 pt-2 text-xs text-ink-muted">
        <span className="tabular-nums">
          Mostrando <strong className="text-ink">{filteredCount}</strong> de{' '}
          <strong className="text-ink">{totalCount}</strong> compromisos
        </span>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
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
