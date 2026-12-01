import { RotateCcw } from 'lucide-react'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import {
  CATEGORIAS_ACTIVIDAD,
  ESTADOS_ACTIVIDAD,
  PERIODOS_PLANIFICACION,
  PROGRAMAS_PLANIFICACION,
} from '../../constants/planificacionConstants'

export function CalendarioFiltersBar({
  searchQuery,
  onSearchChange,
  categoriaFilter,
  onCategoriaChange,
  programaFilter,
  onProgramaChange,
  periodoFilter,
  onPeriodoChange,
  estadoFilter,
  onEstadoChange,
  filteredCount,
  totalCount,
  hasActiveFilters,
  onReset,
}) {
  return (
    <section
      aria-label="Filtros del calendario maestro"
      className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-4">
          <label
            htmlFor="cal-search"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Buscar actividad, código o responsable
          </label>
          <SearchInput
            id="cal-search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Ej. CAL-003, defensa o Consejo"
          />
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="cal-filter-categoria"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Categoría
          </label>
          <Select
            id="cal-filter-categoria"
            value={categoriaFilter}
            onChange={(e) => onCategoriaChange(e.target.value)}
          >
            <option value="">Todas las categorías</option>
            {CATEGORIAS_ACTIVIDAD.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="cal-filter-programa"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Programa
          </label>
          <Select
            id="cal-filter-programa"
            value={programaFilter}
            onChange={(e) => onProgramaChange(e.target.value)}
          >
            <option value="">Todos</option>
            {PROGRAMAS_PLANIFICACION.map((prog) => (
              <option key={prog} value={prog}>
                {prog}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-1">
          <label
            htmlFor="cal-filter-periodo"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Período
          </label>
          <Select
            id="cal-filter-periodo"
            value={periodoFilter}
            onChange={(e) => onPeriodoChange(e.target.value)}
          >
            <option value="">Todos</option>
            {PERIODOS_PLANIFICACION.map((per) => (
              <option key={per} value={per}>
                {per}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="cal-filter-estado"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Estado
          </label>
          <Select
            id="cal-filter-estado"
            value={estadoFilter}
            onChange={(e) => onEstadoChange(e.target.value)}
          >
            <option value="">Todos</option>
            {ESTADOS_ACTIVIDAD.map((st) => (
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
          <strong className="text-ink">{totalCount}</strong> actividades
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
