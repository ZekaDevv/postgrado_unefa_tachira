import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { FileText, Printer, X } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import {
  formatRolesList,
  formatVinculacion,
  getApellidosYNombres,
} from './usePersonalAcademico'

const COLUMNAS_CONFIG = [
  { id: 'cedula', label: 'Cédula', defaultChecked: true },
  { id: 'nombre', label: 'Apellidos y Nombres', defaultChecked: true },
  { id: 'gradoAcademico', label: 'Grado Académico', defaultChecked: true },
  { id: 'tituloProfesional', label: 'Título Profesional', defaultChecked: true },
  { id: 'vinculacion', label: 'Vinculación', defaultChecked: true },
  { id: 'roles', label: 'Roles Habilitados', defaultChecked: true },
  { id: 'programas', label: 'Programas Adscritos', defaultChecked: false },
  { id: 'contacto', label: 'Teléfono y Correo', defaultChecked: false },
  { id: 'tutoriasActivas', label: 'Tutorías Activas', defaultChecked: false },
]

function getFechaActualFormateada() {
  const options = {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }
  return new Intl.DateTimeFormat('es-VE', options).format(new Date())
}

function getFechaIsoString() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function ExportarPersonalModal({
  isOpen,
  onClose,
  personal = [],
  filteredPersonal = [],
  selectedIds = [],
  onClearSelection,
}) {
  const titleId = useId()
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)

  const [columnas, setColumnas] = useState(() => {
    const initialState = {}
    COLUMNAS_CONFIG.forEach((col) => {
      initialState[col.id] = col.defaultChecked
    })
    return initialState
  })

  const [incluirInactivos, setIncluirInactivos] = useState(false)

  // Alcance según selección manual o filtros activos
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

  useEffect(() => {
    if (!isOpen) return undefined

    previousFocusRef.current = document.activeElement
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
        return
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
        )
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocusRef.current?.focus?.()
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleToggleColumna = (colId) => {
    setColumnas((prev) => ({
      ...prev,
      [colId]: !prev[colId],
    }))
  }

  // 1. Exportación PDF / Impresión oficial
  const handlePrint = () => {
    window.print()
  }

  // 2. Exportación a Texto Plano (.txt) limpio sin decoraciones
  const handleExportTxt = () => {
    const lineas = registrosAExportar.map((person, index) => {
      const campos = []

      if (columnas.cedula) {
        campos.push(person.cedula)
      }
      if (columnas.nombre) {
        campos.push(getApellidosYNombres(person))
      }
      if (columnas.gradoAcademico) {
        campos.push(person.gradoAcademico)
      }
      if (columnas.tituloProfesional) {
        campos.push(person.tituloProfesional || '—')
      }
      if (columnas.vinculacion) {
        campos.push(formatVinculacion(person))
      }
      if (columnas.roles) {
        campos.push(formatRolesList(person.roles))
      }
      if (columnas.programas) {
        campos.push(person.programas.join(', ') || '—')
      }
      if (columnas.contacto) {
        const tel = person.telefono || 'Sin tel.'
        const correo = person.correo || 'Sin correo'
        campos.push(`${tel} / ${correo}`)
      }
      if (columnas.tutoriasActivas) {
        campos.push(
          `${person.tutoriasActivas} ${person.tutoriasActivas === 1 ? 'tutoría' : 'tutorías'}`,
        )
      }

      return `${index + 1}. ${campos.join(' | ')}`
    })

    const contenido = lineas.join('\r\n')
    const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `personal_academico_${getFechaIsoString()}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const fechaEmision = getFechaActualFormateada()

  // Estructura formal de impresión aislada
  const printableDocument = (
    <div
      id="unefa-print-portal"
      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
    >
      <header className="mb-4 text-center">
        <p className="text-[10pt] font-bold uppercase tracking-wider text-black">
          Universidad Nacional Experimental Politécnica de la Fuerza Armada
          Nacional Bolivariana
        </p>
        <p className="text-[9pt] font-semibold uppercase text-black">
          UNEFA — Núcleo Táchira 
        </p>
        <h1 className="mt-2 text-[11pt] font-bold uppercase tracking-wide text-black underline">
          Listado 
        </h1>
        <div className="mt-1 flex items-center justify-between text-[8pt] text-black">
          <span>Fecha de emisión: {fechaEmision}</span>
        
        </div>
      </header>

      <table className="w-full border-collapse border border-black text-[8pt] text-black">
        <thead>
          <tr className="border-b border-black bg-gray-100 text-left">
            <th className="border border-black px-2 py-1 text-center font-bold uppercase">
              N°
            </th>
            {columnas.cedula && (
              <th className="border border-black px-2 py-1 font-bold uppercase whitespace-nowrap">
                Cédula
              </th>
            )}
            {columnas.nombre && (
              <th className="border border-black px-2 py-1 font-bold uppercase whitespace-nowrap">
                Apellidos y Nombres
              </th>
            )}
            {columnas.gradoAcademico && (
              <th className="border border-black px-2 py-1 font-bold uppercase whitespace-nowrap">
                Grado
              </th>
            )}
            {columnas.tituloProfesional && (
              <th className="border border-black px-2 py-1 font-bold uppercase">
                Título Profesional
              </th>
            )}
            {columnas.vinculacion && (
              <th className="border border-black px-2 py-1 font-bold uppercase whitespace-nowrap">
                Vinculación
              </th>
            )}
            {columnas.roles && (
              <th className="border border-black px-2 py-1 font-bold uppercase">
                Roles
              </th>
            )}
            {columnas.programas && (
              <th className="border border-black px-2 py-1 font-bold uppercase">
                Programas
              </th>
            )}
            {columnas.contacto && (
              <th className="border border-black px-2 py-1 font-bold uppercase">
                Contacto
              </th>
            )}
            {columnas.tutoriasActivas && (
              <th className="border border-black px-2 py-1 text-center font-bold uppercase whitespace-nowrap">
                Tutorías
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {registrosAExportar.map((person, index) => (
            <tr
              key={person.id}
              className="border-b border-black"
              style={{ pageBreakInside: 'avoid' }}
            >
              <td className="border border-black px-1.5 py-1 text-center font-mono">
                {index + 1}
              </td>
              {columnas.cedula && (
                <td className="border border-black px-2 py-1 font-mono whitespace-nowrap">
                  {person.cedula}
                </td>
              )}
              {columnas.nombre && (
                <td className="border border-black px-2 py-1 font-medium whitespace-nowrap">
                  {getApellidosYNombres(person)}
                </td>
              )}
              {columnas.gradoAcademico && (
                <td className="border border-black px-2 py-1 whitespace-nowrap">
                  {person.gradoAcademico}
                </td>
              )}
              {columnas.tituloProfesional && (
                <td className="border border-black px-2 py-1 text-[7.5pt]">
                  {person.tituloProfesional || '—'}
                </td>
              )}
              {columnas.vinculacion && (
                <td className="border border-black px-2 py-1 whitespace-nowrap text-[7.5pt]">
                  {formatVinculacion(person)}
                </td>
              )}
              {columnas.roles && (
                <td className="border border-black px-2 py-1 text-[7.5pt]">
                  {formatRolesList(person.roles)}
                </td>
              )}
              {columnas.programas && (
                <td className="border border-black px-2 py-1 text-[7.5pt]">
                  {person.programas.join(', ')}
                </td>
              )}
              {columnas.contacto && (
                <td className="border border-black px-2 py-1 text-[7.5pt]">
                  {person.telefono || '—'} / {person.correo || '—'}
                </td>
              )}
              {columnas.tutoriasActivas && (
                <td className="border border-black px-2 py-1 text-center font-mono">
                  {person.tutoriasActivas}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Líneas de firma al pie */}
      <footer
        className="mt-12 text-center"
        style={{ pageBreakInside: 'avoid' }}
      >
        <div className="flex justify-around px-8">
          <div className="flex flex-col items-center">
            <div className="mb-1 h-10 w-56 border-b border-black" />
            <p className="text-[8pt] font-bold text-black uppercase">
              Autoridad
            </p>
            <p className="text-[7pt] text-black">Firma y Sello</p>
          </div>
        </div>
      </footer>
    </div>
  )

  return (
    <>
      {/* Modal sobrio y simple */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 print:hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px]"
        />

        <div
          ref={dialogRef}
          className="relative z-10 flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden rounded-[var(--radius-lg)] border border-edge bg-surface shadow-md"
        >
          {/* Encabezado simple */}
          <div className="flex items-center justify-between border-b border-edge px-4 py-3">
            <h2
              id={titleId}
              className="text-base font-semibold text-ink"
            >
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

          {/* Cuerpo simple */}
          <div className="space-y-4 px-4 py-3.5 text-sm">
            {/* Línea de alcance simple */}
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

            {/* Cuadrícula limpia de checkboxes estándar */}
            <div>
              <p className="mb-2 text-xs font-semibold text-ink-secondary">
                Columnas a incluir:
              </p>
              <div className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
                {COLUMNAS_CONFIG.map((col) => (
                  <label
                    key={col.id}
                    className="flex cursor-pointer items-center gap-2 text-ink hover:text-ink-primary"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(columnas[col.id])}
                      onChange={() => handleToggleColumna(col.id)}
                      className="h-3.5 w-3.5 rounded border-edge-strong accent-accent cursor-pointer"
                    />
                    <span>{col.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Botones simples al pie */}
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
              onClick={handleExportTxt}
              disabled={registrosAExportar.length === 0}
            >
              <FileText size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Exportar Texto (.txt)</span>
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handlePrint}
              disabled={registrosAExportar.length === 0}
            >
              <Printer size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Exportar PDF / Imprimir</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Portal dedicado exclusivo para impresión (montado directamente en body) */}
      {typeof document !== 'undefined' &&
        createPortal(printableDocument, document.body)}
    </>
  )
}
