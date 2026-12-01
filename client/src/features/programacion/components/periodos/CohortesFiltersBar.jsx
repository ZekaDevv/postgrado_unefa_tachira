import { Plus, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import {
  COBERTURA_OFERTA_FILTERS,
  ESTADOS_COHORTE,
  TERMINOS_CATALOGO,
} from '../../constants/programacionConstants'

export function CohortesFiltersBar({
  programas,
  searchQuery,
  onSearchChange,
  programaFilter,
  onProgramaChange,
  terminoFilter,
  onTerminoChange,
  estadoFilter,
  onEstadoChange,
  coberturaFilter,
  onCoberturaChange,
  filteredCount,
  totalCount,
  hasActiveFilters,
  onResetFilters,
  onCreateCohorte,
}) {
  return (
    <section
      aria-label="Filtros de cohortes del período"
      className="space-y-3 rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-3">
          <label
            htmlFor="coh-search"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Buscar cohorte o programa
          </label>
          <SearchInput
            id="coh-search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            placeholder="Ej. 2026-I, DIE o Gerencia"
          />
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="coh-filter-programa"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Programa
          </label>
          <Select
            id="coh-filter-programa"
            value={programaFilter}
            onChange={(e) => onProgramaChange(e.target.value)}
          >
            <option value="">Todos los programas</option>
            {programas.map((prog) => (
              <option key={prog.id} value={prog.id}>
                {prog.id} — {prog.nombre}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="coh-filter-termino"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Término
          </label>
          <Select
            id="coh-filter-termino"
            value={terminoFilter}
            onChange={(e) => onTerminoChange(e.target.value)}
          >
            <option value="">Todos</option>
            {TERMINOS_CATALOGO.map((t) => (
              <option key={t} value={String(t)}>
                Término {t}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="coh-filter-estado"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Estado
          </label>
          <Select
            id="coh-filter-estado"
            value={estadoFilter}
            onChange={(e) => onEstadoChange(e.target.value)}
          >
            <option value="">Todos</option>
            {ESTADOS_COHORTE.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="coh-filter-cobertura"
            className="mb-1 block text-xs font-semibold tracking-wider text-ink-secondary uppercase"
          >
            Oferta
          </label>
          <Select
            id="coh-filter-cobertura"
            value={coberturaFilter}
            onChange={(e) => onCoberturaChange(e.target.value)}
          >
            {COBERTURA_OFERTA_FILTERS.map((opt) => (
              <option key={opt.value || 'all'} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-edge/70 pt-2.5 text-xs text-ink-muted">
        <span className="tabular-nums">
          Mostrando <strong className="text-ink">{filteredCount}</strong> de{' '}
          <strong className="text-ink">{totalCount}</strong> cohortes del
          período
        </span>

        <div className="flex flex-wrap items-center gap-3">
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

          <Button
            variant="primary"
            size="sm"
            onClick={() => onCreateCohorte('')}
          >
            <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Habilitar Cohorte</span>
          </Button>
        </div>
      </div>
    </section>
  )
}
