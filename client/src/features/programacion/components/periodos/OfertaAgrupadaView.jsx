import { Plus, RotateCcw } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { OfertaCohorteCard } from './OfertaCohorteCard'

export function OfertaAgrupadaView({
  grupos,
  totalPeriodoCount,
  hasActiveFilters,
  onResetFilters,
  onCreateSeccion,
  onEditCohorte,
  onView,
  onEdit,
  onToggleSuspender,
}) {
  if (grupos.length === 0) {
    return (
      <section
        aria-label="Oferta agrupada por programa y cohorte"
        className="rounded-[var(--radius-lg)] border border-edge bg-surface px-6 py-12 text-center shadow-xs"
      >
        {totalPeriodoCount === 0 ? (
          <>
            <p className="text-sm font-medium text-ink">
              Este período aún no tiene secciones ofertadas.
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Crea secciones asociadas a las cohortes habilitadas del período.
            </p>
            <Button
              variant="primary"
              size="sm"
              onClick={() => onCreateSeccion('')}
              className="mt-4"
            >
              <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Crear primera sección</span>
            </Button>
          </>
        ) : (
          <>
            <p className="text-sm font-medium text-ink">
              No se encontraron secciones con los filtros aplicados.
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Ajusta los criterios o limpia los filtros activos.
            </p>
            {hasActiveFilters && (
              <Button
                variant="secondary"
                size="sm"
                onClick={onResetFilters}
                className="mt-4"
              >
                <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Limpiar filtros</span>
              </Button>
            )}
          </>
        )}
      </section>
    )
  }

  return (
    <section
      aria-label="Oferta académica agrupada por programa y cohorte"
      className="space-y-4"
    >
      {grupos.map(({ cohorte, secciones }) => (
        <OfertaCohorteCard
          key={cohorte.id}
          cohorte={cohorte}
          secciones={secciones}
          onCreateSeccion={onCreateSeccion}
          onEditCohorte={onEditCohorte}
          onView={onView}
          onEdit={onEdit}
          onToggleSuspender={onToggleSuspender}
        />
      ))}
    </section>
  )
}
