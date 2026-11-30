import { RotateCcw } from 'lucide-react'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import {
  ESTADOS_ADMISION,
  NOMBRES_PROGRAMAS,
  ORIGENES_TITULO,
} from '../../constants/participantesConstants'

export function AdmisionFiltersBar({
  searchQuery,
  onSearchChange,
  programaFilter,
  onProgramaChange,
  estadoFilter,
  onEstadoChange,
  origenFilter,
  onOrigenChange,
  filteredCount,
  totalCount,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section
      aria-label="Filtros de admisión e ingreso"
      className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-4">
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

        <div className="md:col-span-4">
          <label
            htmlFor="adm-filter-programa"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Programa de Postgrado
          </label>
          <Select
            id="adm-filter-programa"
            value={programaFilter}
            onChange={(e) => onProgramaChange(e.target.value)}
          >
            <option value="">Todos los programas</option>
            {NOMBRES_PROGRAMAS.map((programa) => (
              <option key={programa} value={programa}>
                {programa}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-2">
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

        <div className="md:col-span-2">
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
                    ? 'Univ. Extranjera'
                    : 'Univ. Nacional'}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-edge/70 pt-2 text-xs text-ink-muted">
        <span className="tabular-nums">
          Mostrando <strong className="text-ink">{filteredCount}</strong> de{' '}
          <strong className="text-ink">{totalCount}</strong> registros
        </span>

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
