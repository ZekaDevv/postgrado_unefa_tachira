import { useMemo, useState } from 'react'
import { BookMarked, Compass, Plus } from 'lucide-react'
import { Badge } from '../../../../components/ui/Badge'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { Select } from '../../../../components/ui/Select'
import { cn } from '../../../../utils/cn'
import { NOMBRES_PROGRAMAS_INVESTIGACION } from '../../constants/investigacionConstants'
import {
  LineasOficialesGrid,
  SugerirTemaBancoForm,
} from './LineasBancoCatalogo'

export function LineasBancoModal({
  isOpen,
  onClose,
  bancoTemas,
  onAddTema,
  onSelectTemaParaProyecto,
}) {
  const [activeTab, setActiveTab] = useState('banco')
  const [programaFiltro, setProgramaFiltro] = useState('')
  const [showNewForm, setShowNewForm] = useState(false)

  const temasFiltrados = useMemo(() => {
    if (!programaFiltro) return bancoTemas
    return bancoTemas.filter((t) => t.programa === programaFiltro)
  }, [bancoTemas, programaFiltro])

  const handleAddTema = (nuevoTema) => {
    onAddTema(nuevoTema)
    setShowNewForm(false)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="3xl"
      ariaLabelledBy="lineas-banco-title"
    >
      <Modal.Header>
        <div>
          <h2
            id="lineas-banco-title"
            className="font-serif text-xl font-semibold text-ink"
          >
            Líneas Oficiales y Banco de Temas
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Catálogo normativo de líneas por programa y propuestas avaladas por
            los Comités Académicos.
          </p>
        </div>
        <Modal.CloseButton onClick={onClose} />
      </Modal.Header>

      <Modal.Body className="space-y-4">
        <div
          role="tablist"
          aria-label="Secciones del catálogo de investigación"
          className="flex flex-wrap items-center justify-between gap-2 border-b border-edge pb-2.5"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'banco'}
              onClick={() => setActiveTab('banco')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-[var(--radius-md)] px-3 py-1.5 text-xs font-semibold transition-colors',
                activeTab === 'banco'
                  ? 'bg-brand text-on-brand'
                  : 'bg-surface-subtle text-ink-secondary hover:text-ink',
              )}
            >
              <BookMarked size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Banco de Temas ({bancoTemas.length})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'lineas'}
              onClick={() => setActiveTab('lineas')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-[var(--radius-md)] px-3 py-1.5 text-xs font-semibold transition-colors',
                activeTab === 'lineas'
                  ? 'bg-brand text-on-brand'
                  : 'bg-surface-subtle text-ink-secondary hover:text-ink',
              )}
            >
              <Compass size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Líneas Oficiales (5 Programas)</span>
            </button>
          </div>

          {activeTab === 'banco' && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setShowNewForm((prev) => !prev)}
            >
              <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{showNewForm ? 'Cerrar Formulario' : 'Sugerir Tema'}</span>
            </Button>
          )}
        </div>

        {activeTab === 'banco' ? (
          <div className="space-y-4">
            {showNewForm && (
              <SugerirTemaBancoForm
                onAddTema={handleAddTema}
                onCancel={() => setShowNewForm(false)}
              />
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <Select
                aria-label="Filtrar banco de temas por programa"
                value={programaFiltro}
                onChange={(e) => setProgramaFiltro(e.target.value)}
                className="max-w-sm"
              >
                <option value="">Todos los programas</option>
                {NOMBRES_PROGRAMAS_INVESTIGACION.map((prog) => (
                  <option key={prog} value={prog}>
                    {prog}
                  </option>
                ))}
              </Select>
              <span className="text-xs text-ink-muted tabular-nums">
                {temasFiltrados.length} tema(s) en catálogo
              </span>
            </div>

            <div className="space-y-2.5">
              {temasFiltrados.map((tema) => (
                <article
                  key={tema.id}
                  className="flex flex-col justify-between gap-3 rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-ink-muted tabular-nums">
                        {tema.id}
                      </span>
                      <Badge
                        className={
                          tema.disponible
                            ? 'border-success-border bg-success-bg text-success'
                            : 'border-edge-strong bg-surface-subtle text-ink-muted'
                        }
                      >
                        {tema.disponible ? 'Disponible' : 'Asignado'}
                      </Badge>
                      <span className="text-xs font-medium text-accent">
                        {tema.programa}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-ink">
                      {tema.titulo}
                    </h3>
                    <p className="text-xs text-ink-secondary">
                      Línea: {tema.lineaInvestigacion}
                      {tema.descripcion ? ` · ${tema.descripcion}` : ''}
                    </p>
                  </div>

                  {tema.disponible && onSelectTemaParaProyecto && (
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => onSelectTemaParaProyecto(tema)}
                      className="shrink-0"
                    >
                      Iniciar Proyecto
                    </Button>
                  )}
                </article>
              ))}
            </div>
          </div>
        ) : (
          <LineasOficialesGrid />
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button type="button" variant="secondary" onClick={onClose}>
          Cerrar
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
