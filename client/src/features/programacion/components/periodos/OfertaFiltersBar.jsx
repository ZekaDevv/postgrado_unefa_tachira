import { AlertTriangle, RotateCcw } from 'lucide-react'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { Select } from '../../../../components/ui/Select'
import { cn } from '../../../../utils/cn'
import {
  ESTADOS_SECCION,
  TERMINOS_CATALOGO,
} from '../../constants/programacionConstants'

export function OfertaFiltersBar({
  cohortesPrograma,
  filters,
  setters,
  alertasCount,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section
      aria-label="Filtros de oferta de secciones"
      className="rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
        <div className="sm:col-span-2 lg:col-span-4">
          <label
            htmlFor="ofe-search"
            className="mb-1 block text-xs font-semibold text-ink-secondary"
          >
            Asignatura, docente o aula
          </label>
          <SearchInput
            id="ofe-search"
            value={filters.searchQuery}
            onChange={(e) => setters.setSearchQuery(e.target.value)}
            onClear={() => setters.setSearchQuery('')}
            placeholder="Buscar por código, asignatura, docente o aula"
          />
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="ofe-filter-cohorte"
            className="mb-1 block text-xs font-semibold text-ink-secondary"
          >
            Cohorte
          </label>
          <Select
            id="ofe-filter-cohorte"
            value={filters.cohorteFilter}
            onChange={(e) => setters.setCohorteFilter(e.target.value)}
          >
            <option value="">Todas</option>
            {cohortesPrograma.map((coh) => (
              <option key={coh.id} value={coh.id}>
                Cohorte {coh.codigoCohorte} · Término {coh.termino}
              </option>
            ))}
          </Select>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="ofe-filter-termino"
            className="mb-1 block text-xs font-semibold text-ink-secondary"
          >
            Término
          </label>
          <Select
            id="ofe-filter-termino"
            value={filters.terminoFilter}
            onChange={(e) => setters.setTerminoFilter(e.target.value)}
          >
            <option value="">Todos</option>
            {TERMINOS_CATALOGO.map((t) => (
              <option key={t} value={String(t)}>
                Término {t}
              </option>
            ))}
          </Select>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="ofe-filter-estado"
            className="mb-1 block text-xs font-semibold text-ink-secondary"
          >
            Estado
          </label>
          <Select
            id="ofe-filter-estado"
            value={filters.estadoFilter}
            onChange={(e) => setters.setEstadoFilter(e.target.value)}
          >
            <option value="">Todos</option>
            {ESTADOS_SECCION.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </Select>
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:col-span-2 lg:justify-end">
          <button
            type="button"
            onClick={() => setters.setOnlyAlertas((prev) => !prev)}
            aria-pressed={filters.onlyAlertas}
            className={cn(
              'inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-xs font-semibold whitespace-nowrap transition-colors',
              filters.onlyAlertas
                ? 'border-warning bg-warning-bg text-warning'
                : 'border-edge-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink',
            )}
          >
            <AlertTriangle size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Con observaciones</span>
            <span className="font-mono tabular-nums">({alertasCount})</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              aria-label="Limpiar filtros"
              className="inline-flex h-10 items-center gap-1 px-2 text-xs font-medium text-accent hover:text-accent-hover"
            >
              <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Limpiar</span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
