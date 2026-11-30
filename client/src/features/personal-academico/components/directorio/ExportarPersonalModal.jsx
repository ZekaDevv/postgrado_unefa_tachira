import { useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { FileText, Printer, X } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { PERSONAL_EXPORT_COLUMNS } from '../../constants/personalAcademicoConstants'
import { exportPersonalAsTxt } from '../../utils/personalExportHelpers'
import { PersonalPrintableSheet } from './PersonalPrintableSheet'

export function ExportarPersonalModal({
  isOpen,
  onClose,
  personal = [],
  filteredPersonal = [],
  selectedIds = [],
  onClearSelection,
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  const [columnas, setColumnas] = useState(() => {
    const initialState = {}
    PERSONAL_EXPORT_COLUMNS.forEach((col) => {
      initialState[col.id] = col.defaultChecked
    })
    return initialState
  })

  const [incluirInactivos, setIncluirInactivos] = useState(false)

  const isSeleccionManual = selectedIds.length > 0

  const registrosAExportar = useMemo(() => {
    if (isSeleccionManual) {
      return personal.filter((p) => selectedIds.includes(p.id))
    }
    if (incluirInactivos) {
      return filteredPersonal
    }
    return filteredPersonal.filter((p) => p.disponible)
  }, [
    isSeleccionManual,
    personal,
    selectedIds,
    incluirInactivos,
    filteredPersonal,
  ])

  const inactivosFiltrados = useMemo(() => {
    if (isSeleccionManual) return 0
    return filteredPersonal.filter((p) => !p.disponible).length
  }, [isSeleccionManual, filteredPersonal])

  if (!isOpen) return null

  const handleToggleColumna = (colId) => {
    setColumnas((prev) => ({
      ...prev,
      [colId]: !prev[colId],
    }))
  }

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        ariaLabelledBy={titleId}
        initialFocusRef={closeButtonRef}
        size="md"
        wrapperClassName="print:hidden"
        overlayClassName="bg-slate-950/40 backdrop-blur-[1px]"
        className="max-h-[90dvh] rounded-[var(--radius-lg)] shadow-md"
      >
        <div className="flex items-center justify-between border-b border-edge px-4 py-3">
          <h2 id={titleId} className="text-base font-semibold text-ink">
            Exportar Listado
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="flex h-7 w-7 items-center justify-center rounded text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto px-4 py-3.5 text-sm">
          <div>
            <p className="text-xs text-ink-secondary">
              Se exportarán{' '}
              <strong className="font-semibold text-ink">
                {registrosAExportar.length}
              </strong>{' '}
              registros según{' '}
              {isSeleccionManual
                ? 'la selección manual realizada'
                : 'el filtro actual'}
              .
            </p>

            {isSeleccionManual && onClearSelection && (
              <button
                type="button"
                onClick={onClearSelection}
                className="mt-1 text-[11px] text-accent underline hover:text-accent-hover"
              >
                Deseleccionar registros marcados
              </button>
            )}

            {!isSeleccionManual && inactivosFiltrados > 0 && (
              <label className="mt-2 flex cursor-pointer items-center gap-2 text-xs text-ink-secondary">
                <input
                  type="checkbox"
                  checked={incluirInactivos}
                  onChange={(e) => setIncluirInactivos(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-edge-strong accent-accent"
                />
                <span>
                  Incluir personal inactivo ({inactivosFiltrados} excluidos)
                </span>
              </label>
            )}
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold text-ink-secondary">
              Columnas a incluir:
            </p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
              {PERSONAL_EXPORT_COLUMNS.map((col) => (
                <label
                  key={col.id}
                  className="flex cursor-pointer items-center gap-2 text-ink hover:text-ink-primary"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(columnas[col.id])}
                    onChange={() => handleToggleColumna(col.id)}
                    className="h-3.5 w-3.5 cursor-pointer rounded border-edge-strong accent-accent"
                  />
                  <span>{col.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-edge bg-surface-subtle/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-end">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onClose}
          >
            Cancelar
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => exportPersonalAsTxt(registrosAExportar, columnas)}
            disabled={registrosAExportar.length === 0}
          >
            <FileText size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar Texto (.txt)</span>
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => window.print()}
            disabled={registrosAExportar.length === 0}
          >
            <Printer size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar PDF / Imprimir</span>
          </Button>
        </div>
      </Modal>

      {typeof document !== 'undefined' &&
        createPortal(
          <PersonalPrintableSheet
            registros={registrosAExportar}
            columnas={columnas}
          />,
          document.body,
        )}
    </>
  )
}
