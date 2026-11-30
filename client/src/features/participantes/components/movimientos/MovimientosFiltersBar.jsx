import { RotateCcw } from 'lucide-react'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import {
  ESTADOS_SOLICITUD,
  NOMBRES_PROGRAMAS,
  TIPOS_MOVIMIENTO,
} from '../../constants/participantesConstants'

export function MovimientosFiltersBar({
  searchQuery,
  onSearchChange,
  tipoFilter,
  onTipoChange,
  programaFilter,
  onProgramaChange,
  estadoFilter,
  onEstadoChange,
  filteredCount,
  totalCount,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section
      aria-label="Filtros de movimientos académicos"
      className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-4">
          <label
            htmlFor="mov-search"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Buscar por código, cédula o participante
          </label>
          <SearchInput
            id="mov-search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Ej. MOV-007, Ramírez o V-18.340"
          />
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="mov-filter-tipo"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Tipo de Movimiento
          </label>
          <Select
            id="mov-filter-tipo"
            value={tipoFilter}
            onChange={(e) => onTipoChange(e.target.value)}
          >
            <option value="">Todos los tipos</option>
            {TIPOS_MOVIMIENTO.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="mov-filter-programa"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Programa
          </label>
          <Select
            id="mov-filter-programa"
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

        <div className="md:col-span-2">
          <label
            htmlFor="mov-filter-estado"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Estado
          </label>
          <Select
            id="mov-filter-estado"
            value={estadoFilter}
            onChange={(e) => onEstadoChange(e.target.value)}
          >
            <option value="">Todos</option>
            {ESTADOS_SOLICITUD.map((st) => (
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
          <strong className="text-ink">{totalCount}</strong> movimientos
        </span>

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
