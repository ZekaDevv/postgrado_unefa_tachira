import { RotateCcw } from 'lucide-react'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import {
  MODALIDADES_GRADO,
  NOMBRES_PROGRAMAS,
} from '../../constants/participantesConstants'

export function EgresoFiltersBar({
  searchQuery,
  onSearchChange,
  programaFilter,
  onProgramaChange,
  modalidadFilter,
  onModalidadChange,
  mostrarTodosCursantes,
  onToggleTodosCursantes,
  filteredCount,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section
      aria-label="Filtros de egreso y grado"
      className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-5">
          <label
            htmlFor="egr-search"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Buscar candidato o egresado
          </label>
          <SearchInput
            id="egr-search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Ej. Becerra, Sánchez o EXP-2023"
          />
        </div>

        <div className="md:col-span-4">
          <label
            htmlFor="egr-filter-programa"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Programa de Postgrado
          </label>
          <Select
            id="egr-filter-programa"
            value={programaFilter}
            onChange={(e) => onProgramaChange(e.target.value)}
          >
            <option value="">Todos los programas</option>
            {NOMBRES_PROGRAMAS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="egr-filter-modalidad"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Modalidad de Grado
          </label>
          <Select
            id="egr-filter-modalidad"
            value={modalidadFilter}
            onChange={(e) => onModalidadChange(e.target.value)}
          >
            <option value="">Todas</option>
            {MODALIDADES_GRADO.map((mod) => (
              <option key={mod} value={mod}>
                {mod}
              </option>
            ))}
            <option value="SIN_DEFINIR">Por definir</option>
          </Select>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-edge/70 pt-2 text-xs text-ink-muted">
        <div className="flex flex-wrap items-center gap-4">
          <span className="tabular-nums">
            Mostrando <strong className="text-ink">{filteredCount}</strong>{' '}
            registros
          </span>

          <label className="inline-flex cursor-pointer items-center gap-2 text-ink-secondary">
            <input
              type="checkbox"
              checked={mostrarTodosCursantes}
              onChange={(e) => onToggleTodosCursantes(e.target.checked)}
              className="h-3.5 w-3.5 rounded-[var(--radius-xs)] border-edge-strong accent-accent"
            />
            <span>Incluir todos los cursantes activos</span>
          </label>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 font-medium text-accent hover:text-accent-hover"
          >
            <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Limpiar filtros</span>
          </button>
        )}
      </div>
    </section>
  )
}
