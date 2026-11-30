import { RotateCcw } from 'lucide-react'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import {
  COHORTES_DISPONIBLES,
  CONDICIONES_ACADEMICAS,
  NOMBRES_PROGRAMAS,
} from '../../constants/participantesConstants'

export function TrayectoriaFiltersBar({
  searchQuery,
  onSearchChange,
  programaFilter,
  onProgramaChange,
  cohorteFilter,
  onCohorteChange,
  condicionFilter,
  onCondicionChange,
  filteredCount,
  totalCount,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section
      aria-label="Filtros de trayectoria académica"
      className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-4">
          <label
            htmlFor="tray-search"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Buscar por cédula, expediente o nombre
          </label>
          <SearchInput
            id="tray-search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Ej. V-15.308.771, EXP-2024 o Peña"
          />
        </div>

        <div className="md:col-span-4">
          <label
            htmlFor="tray-filter-programa"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Programa de Postgrado
          </label>
          <Select
            id="tray-filter-programa"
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
            htmlFor="tray-filter-cohorte"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Cohorte
          </label>
          <Select
            id="tray-filter-cohorte"
            value={cohorteFilter}
            onChange={(e) => onCohorteChange(e.target.value)}
          >
            <option value="">Todas</option>
            {COHORTES_DISPONIBLES.map((cohorte) => (
              <option key={cohorte} value={cohorte}>
                {cohorte}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="tray-filter-condicion"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Condición
          </label>
          <Select
            id="tray-filter-condicion"
            value={condicionFilter}
            onChange={(e) => onCondicionChange(e.target.value)}
          >
            <option value="">Todas</option>
            {CONDICIONES_ACADEMICAS.filter((c) => c !== 'Aspirante').map(
              (cond) => (
                <option key={cond} value={cond}>
                  {cond}
                </option>
              ),
            )}
          </Select>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-edge/70 pt-2 text-xs text-ink-muted">
        <span className="tabular-nums">
          Mostrando <strong className="text-ink">{filteredCount}</strong> de{' '}
          <strong className="text-ink">{totalCount}</strong> participantes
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
