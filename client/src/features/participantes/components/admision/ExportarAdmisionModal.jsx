import { useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { FileText, Printer, X } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { cn } from '../../../../utils/cn'
import { exportAdmisionAsTxt } from '../../utils/admisionExportHelpers'
import { ADMISION_EXPORT_COLUMNS } from '../../utils/participantesExportConfigs'
import { AdmisionPrintableSheet } from './AdmisionPrintableSheet'

export function ExportarAdmisionModal({
  isOpen,
  onClose,
  programaLabel = '',
  allRegistros = [],
  filteredRegistros = [],
  selectedIds = [],
  onClearSelection,
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)

  const [columnas, setColumnas] = useState(() => {
    const initialState = {}
    ADMISION_EXPORT_COLUMNS.forEach((col) => {
      initialState[col.id] = col.defaultChecked
    })
    return initialState
  })

  const [scopeOverride, setScopeOverride] = useState(null)

  const hasSelection = selectedIds.length > 0
  const effectiveScope =
    scopeOverride === 'selected' && !hasSelection
      ? 'filtered'
      : (scopeOverride ?? (hasSelection ? 'selected' : 'filtered'))

  const registrosAExportar = useMemo(() => {
    if (effectiveScope === 'selected') {
      return allRegistros.filter((item) => selectedIds.includes(item.id))
    }
    if (effectiveScope === 'all') {
      return allRegistros
    }
    return filteredRegistros
  }, [effectiveScope, allRegistros, selectedIds, filteredRegistros])

  const selectedColsCount = useMemo(
    () => Object.values(columnas).filter(Boolean).length,
    [columnas],
  )

  if (!isOpen) return null

  const handleToggleColumna = (colId) => {
    setColumnas((prev) => ({
      ...prev,
      [colId]: !prev[colId],
    }))
  }

  const scopeOptions = [
    {
      id: 'filtered',
      label: 'Listado filtrado actual',
      count: filteredRegistros.length,
      disabled: false,
    },
    {
      id: 'all',
      label: 'Todo el listado del programa',
      count: allRegistros.length,
      disabled: false,
    },
    {
      id: 'selected',
      label: 'Solo participantes seleccionados',
      count: selectedIds.length,
      disabled: !hasSelection,
    },
  ]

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
            Exportar Listado de Admisión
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
            <p className="mb-2 text-xs font-semibold text-ink-secondary">
              Alcance de exportación:
            </p>
            <div className="space-y-1.5">
              {scopeOptions.map((opt) => {
                const isChecked = effectiveScope === opt.id
                return (
                  <label
                    key={opt.id}
                    className={cn(
                      'flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-xs transition-colors',
                      opt.disabled
                        ? 'cursor-not-allowed border-edge bg-surface-subtle/40 text-ink-muted opacity-60'
                        : isChecked
                          ? 'cursor-pointer border-accent bg-accent-subtle/50 text-ink'
                          : 'cursor-pointer border-edge bg-surface text-ink hover:bg-surface-subtle/50',
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="admision-export-scope"
                        checked={isChecked}
                        disabled={opt.disabled}
                        onChange={() => setScopeOverride(opt.id)}
                        className="h-3.5 w-3.5 accent-accent"
                      />
                      <span className="font-medium">{opt.label}</span>
                    </span>
                    <span className="font-mono text-xs font-semibold text-ink-secondary tabular-nums">
                      {opt.count}
                    </span>
                  </label>
                )
              })}
            </div>

            {hasSelection && onClearSelection && (
              <button
                type="button"
                onClick={onClearSelection}
                className="mt-2 text-[11px] text-accent underline hover:text-accent-hover"
              >
                Deseleccionar registros marcados
              </button>
            )}
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold text-ink-secondary">
              Columnas a incluir ({selectedColsCount}):
            </p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
              {ADMISION_EXPORT_COLUMNS.map((col) => (
                <label
                  key={col.id}
                  className="flex cursor-pointer items-center gap-2 text-ink"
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
            onClick={() =>
              exportAdmisionAsTxt(registrosAExportar, columnas, programaLabel)
            }
            disabled={
              registrosAExportar.length === 0 || selectedColsCount === 0
            }
          >
            <FileText size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar Texto (.txt)</span>
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => window.print()}
            disabled={
              registrosAExportar.length === 0 || selectedColsCount === 0
            }
          >
            <Printer size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Exportar PDF / Imprimir</span>
          </Button>
        </div>
      </Modal>

      {typeof document !== 'undefined' &&
        createPortal(
          <AdmisionPrintableSheet
            registros={registrosAExportar}
            columnas={columnas}
            programaLabel={programaLabel}
          />,
          document.body,
        )}
    </>
  )
}
