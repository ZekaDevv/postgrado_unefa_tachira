import { useId, useMemo, useRef, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Modal } from '../../../../components/ui/Modal'
import { Select } from '../../../../components/ui/Select'
import { UNIDADES_CURRICULARES_CATALOGO } from '../../constants/personalAcademicoConstants'
import { getApellidosYNombres } from '../../utils/personalAcademicoSelectors'
import { PersonaAvatar } from '../shared/PersonaAvatar'

const PERIODOS_DISPONIBLES = ['2026-II', '2027-I']

function DataField({ label, value, mono = false }) {
  return (
    <div className="min-w-0 space-y-1">
      <span className="block text-xs font-medium tracking-wide text-ink-muted uppercase">
        {label}
      </span>
      <span
        className={`block text-sm font-medium text-ink ${mono ? 'font-mono tabular-nums' : ''}`}
      >
        {value || '—'}
      </span>
    </div>
  )
}

export function CargaDocenteModal({
  person,
  mode = 'view',
  trabajosInvestigacion,
  onClose,
  onAssignUnidad,
  onRemoveUnidad,
}) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const [selectedCodigo, setSelectedCodigo] = useState('')
  const [selectedPeriodo, setSelectedPeriodo] = useState('2026-II')

  const isAssignMode = mode === 'assign'

  const catalogoDisponible = useMemo(() => {
    if (!person) return []
    const assignedCodigos = new Set(
      person.unidadesCurriculares.map((u) => u.codigo).filter(Boolean),
    )
    return UNIDADES_CURRICULARES_CATALOGO.filter(
      (u) => !assignedCodigos.has(u.codigo),
    )
  }, [person])

  if (!person) return null

  const apellidosNombres = getApellidosYNombres(person)
  const tutorias = trabajosInvestigacion?.tutorias ?? []
  const jurados = trabajosInvestigacion?.jurados ?? []
  const todosTrabajos = [...tutorias, ...jurados]

  const handleAssign = (event) => {
    event.preventDefault()
    const match = UNIDADES_CURRICULARES_CATALOGO.find(
      (u) => u.codigo === selectedCodigo,
    )
    if (!match) return
    onAssignUnidad(person.id, { ...match, periodo: selectedPeriodo })
    setSelectedCodigo('')
  }

  return (
    <Modal
      isOpen={Boolean(person)}
      onClose={onClose}
      ariaLabelledBy={titleId}
      initialFocusRef={closeButtonRef}
      size="3xl"
    >
      <Modal.Header className="py-4.5">
        <div className="flex min-w-0 flex-1 items-start gap-4">
          <PersonaAvatar person={person} size="lg" />

          <div className="min-w-0 flex-1">
            <h2
              id={titleId}
              className="font-serif text-xl font-semibold tracking-tight text-ink"
            >
              {apellidosNombres}
            </h2>

            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-4">
              <DataField label="Cédula" value={person.cedula} mono />
              <DataField
                label="Grado Académico"
                value={person.gradoAcademico}
              />
              <DataField label="Procedencia" value={person.procedencia} />
              <DataField
                label="Dedicación / Condición"
                value={person.condicion}
              />
            </div>
          </div>
        </div>

        <Modal.CloseButton
          ref={closeButtonRef}
          onClick={onClose}
          ariaLabel="Cerrar"
          className="h-8 w-8"
        />
      </Modal.Header>

      <Modal.Body className="space-y-5 py-4.5 text-sm">
        {/* Bloque 1: Unidades Curriculares y Seminarios */}
        <section aria-labelledby="carga-unidades-heading">
          <div className="mb-2.5 flex items-center justify-between border-b border-edge pb-1.5">
            <h3
              id="carga-unidades-heading"
              className="text-xs font-medium tracking-wide text-ink-muted uppercase"
            >
              Unidades Curriculares y Seminarios del Período
            </h3>
            <span className="font-mono text-xs font-medium text-ink tabular-nums">
              {person.unidadesCurriculares.length}
            </span>
          </div>

          {person.unidadesCurriculares.length === 0 ? (
            <p className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/30 px-3.5 py-3 text-sm font-medium text-ink-muted">
              Sin unidades curriculares ni seminarios asignados.
            </p>
          ) : (
            <div className="divide-y divide-edge rounded-[var(--radius-md)] border border-edge bg-surface">
              {person.unidadesCurriculares.map((unidad) => (
                <div
                  key={unidad.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink">
                      {unidad.codigo ? `${unidad.codigo} — ` : ''}
                      {unidad.nombre}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {unidad.programa || 'Postgrado UNEFA Táchira'} · Período{' '}
                      {unidad.periodo}
                    </p>
                  </div>

                  {isAssignMode && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => onRemoveUnidad(person.id, unidad.id)}
                      aria-label={`Retirar ${unidad.nombre}`}
                      className="h-7 px-2 text-xs text-ink-muted hover:text-danger"
                    >
                      <Trash2
                        size={13}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>Retirar</span>
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}

          {isAssignMode && (
            <form
              onSubmit={handleAssign}
              className="mt-3 grid grid-cols-1 gap-2.5 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3 sm:grid-cols-12"
            >
              <div className="sm:col-span-7">
                <label
                  htmlFor="asignar-unidad-select"
                  className="mb-1 block text-xs font-medium tracking-wide text-ink-muted uppercase"
                >
                  Unidad Curricular o Seminario
                </label>
                <Select
                  id="asignar-unidad-select"
                  value={selectedCodigo}
                  onChange={(e) => setSelectedCodigo(e.target.value)}
                  className="h-9"
                >
                  <option value="">Seleccione una unidad curricular...</option>
                  {catalogoDisponible.map((unidad) => (
                    <option key={unidad.codigo} value={unidad.codigo}>
                      {unidad.codigo} — {unidad.nombre} ({unidad.programa})
                    </option>
                  ))}
                </Select>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="asignar-periodo-select"
                  className="mb-1 block text-xs font-medium tracking-wide text-ink-muted uppercase"
                >
                  Período
                </label>
                <Select
                  id="asignar-periodo-select"
                  value={selectedPeriodo}
                  onChange={(e) => setSelectedPeriodo(e.target.value)}
                  className="h-9"
                >
                  {PERIODOS_DISPONIBLES.map((per) => (
                    <option key={per} value={per}>
                      {per}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="flex items-end sm:col-span-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  disabled={!selectedCodigo}
                  className="h-9 w-full"
                >
                  <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>Asignar</span>
                </Button>
              </div>
            </form>
          )}
        </section>

        {/* Bloque 2: Trabajos de Investigación (Artículo 156) */}
        <section aria-labelledby="carga-investigacion-heading">
          <div className="mb-2.5 flex items-center justify-between border-b border-edge pb-1.5">
            <h3
              id="carga-investigacion-heading"
              className="text-xs font-medium tracking-wide text-ink-muted uppercase"
            >
              Trabajos de Investigación — Respaldo Artículo 156 (Tutor y Jurado
              Evaluador)
            </h3>
            <span className="font-mono text-xs font-medium text-ink tabular-nums">
              {todosTrabajos.length}
            </span>
          </div>

          {todosTrabajos.length === 0 ? (
            <p className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/30 px-3.5 py-3 text-sm font-medium text-ink-muted">
              No registra participaciones activas como Tutor ni como Jurado
              Evaluador.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-[var(--radius-md)] border border-edge bg-surface">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-edge bg-surface-subtle/50 font-medium tracking-wide text-ink-muted uppercase">
                    <th className="px-3 py-2 whitespace-nowrap">Código</th>
                    <th className="px-3 py-2">
                      Trabajo de Investigación y Programa
                    </th>
                    <th className="px-3 py-2 whitespace-nowrap">
                      Participante
                    </th>
                    <th className="px-3 py-2 whitespace-nowrap">Rol</th>
                    <th className="px-3 py-2 whitespace-nowrap">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-edge">
                  {todosTrabajos.map((trabajo) => (
                    <tr key={`${trabajo.id}-${trabajo.rol}`}>
                      <td className="px-3 py-2 align-top font-mono font-medium whitespace-nowrap text-ink tabular-nums">
                        {trabajo.codigo}
                      </td>
                      <td className="px-3 py-2 align-top">
                        <span className="block font-medium text-ink">
                          {trabajo.titulo}
                        </span>
                        <span className="mt-0.5 block text-ink-muted">
                          {trabajo.programa}
                        </span>
                      </td>
                      <td className="px-3 py-2 align-top whitespace-nowrap font-medium text-ink">
                        {trabajo.participanteNombre}
                      </td>
                      <td className="px-3 py-2 align-top whitespace-nowrap font-medium text-ink">
                        {trabajo.rol}
                      </td>
                      <td className="px-3 py-2 align-top whitespace-nowrap text-ink-secondary">
                        {trabajo.estado}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </Modal.Body>

      <Modal.Footer className="bg-surface-subtle/50">
        <Button type="button" variant="primary" size="sm" onClick={onClose}>
          Cerrar
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
