import { Label } from '../../../../components/ui/Label'
import { SearchInput } from '../../../../components/ui/SearchInput'
import { cn } from '../../../../utils/cn'
import { FichaUnificada360 } from './FichaUnificada360'

export function ConsultaTransversal360({
  searchQuery,
  onSearchChange,
  onClearSearch,
  resultados,
  selectedFicha,
  onSelectFicha,
}) {
  const hasQuery = searchQuery.trim().length > 0

  return (
    <section
      aria-labelledby="consulta-transversal-heading"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge px-6 py-4">
        <h2
          id="consulta-transversal-heading"
          className="font-serif text-[1.375rem] font-semibold tracking-tight text-ink"
        >
          Consulta Transversal 360°
        </h2>
        {hasQuery && (
          <span className="font-mono text-xs font-semibold tabular-nums text-ink-secondary">
            {resultados.length} coincidencia(s)
          </span>
        )}
      </div>

      <div className="border-b border-edge px-6 py-4">
        <Label
          htmlFor="consulta-transversal-360"
          className="mb-2 block text-xs font-semibold text-ink-secondary"
        >
          Cédula o nombre
        </Label>
        <SearchInput
          id="consulta-transversal-360"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          onClear={onClearSearch}
          placeholder="V-20.114.875 o Beatriz Contreras"
        />
      </div>

      {!hasQuery ? (
        <div className="px-6 py-10 text-center text-sm text-ink-secondary">
          Ingrese cédula o nombre.
        </div>
      ) : resultados.length === 0 ? (
        <div className="px-6 py-10 text-center text-sm text-ink-secondary">
          Sin coincidencias.
        </div>
      ) : (
        <div>
          <ul
            aria-label="Resultados de consulta transversal"
            className="max-h-56 divide-y divide-edge overflow-y-auto"
          >
            {resultados.map((item) => {
              const isSelected = selectedFicha?.key === item.key
              return (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => onSelectFicha(item.key)}
                    aria-pressed={isSelected}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 px-6 py-3.5 text-left transition-all duration-300',
                      isSelected
                        ? 'border-l-4 border-l-brand bg-surface-subtle'
                        : 'border-l-4 border-l-transparent hover:bg-surface-subtle/50',
                    )}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {item.nombreCompleto}
                      </p>
                      <p className="mt-0.5 truncate text-xs font-medium text-ink-secondary">
                        {item.tipoLabel} ·{' '}
                        <span className="font-mono tabular-nums">
                          {item.cedula}
                        </span>
                      </p>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 text-xs font-semibold',
                        isSelected ? 'text-accent' : 'text-ink-secondary',
                      )}
                    >
                      {isSelected ? 'Activo' : 'Ver'}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          {selectedFicha && (
            <FichaUnificada360 key={selectedFicha.key} ficha={selectedFicha} />
          )}
        </div>
      )}
    </section>
  )
}
