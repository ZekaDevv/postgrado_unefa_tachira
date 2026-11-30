import { useMemo, useState } from 'react'
import { AsignacionesFiltersBar } from '../components/asignaciones/AsignacionesFiltersBar'
import { AsignacionesTable } from '../components/asignaciones/AsignacionesTable'
import { PersonalDetalleModal } from '../components/shared/PersonalDetalleModal'
import { usePersonalAcademico } from '../hooks/usePersonalAcademico'

export function AsignacionesCargaPage() {
  const {
    personal,
    filteredPersonal,
    searchQuery,
    setSearchQuery,
    rolFilter,
    setRolFilter,
    toggleDisponibilidad,
    resetFilters,
  } = usePersonalAcademico()

  const [disponibilidadFilter, setDisponibilidadFilter] = useState('')
  const [viewingPersonId, setViewingPersonId] = useState(null)

  const viewingPerson = viewingPersonId
    ? (personal.find((item) => item.id === viewingPersonId) ?? null)
    : null

  const rows = useMemo(() => {
    const filtered = filteredPersonal.filter((item) => {
      if (disponibilidadFilter === 'disponible') return item.disponible
      if (disponibilidadFilter === 'no-disponible') return !item.disponible
      return true
    })

    return [...filtered].sort((a, b) => b.tutoriasActivas - a.tutoriasActivas)
  }, [filteredPersonal, disponibilidadFilter])

  const summary = useMemo(() => {
    const totalTutorias = personal.reduce(
      (sum, item) => sum + item.tutoriasActivas,
      0,
    )
    const activos = personal.filter((item) => item.disponible).length
    const tutoresHabilitados = personal.filter((item) =>
      item.roles.includes('Tutor'),
    ).length
    return { totalTutorias, activos, tutoresHabilitados }
  }, [personal])

  const hasFilters = Boolean(
    searchQuery.trim() || rolFilter || disponibilidadFilter,
  )

  const handleClearAll = () => {
    resetFilters()
    setDisponibilidadFilter('')
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Carga Académica
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-ink-secondary tabular-nums">
          <span>
            Tutorías activas:{' '}
            <strong className="font-semibold text-ink">
              {summary.totalTutorias}
            </strong>
          </span>
          <span aria-hidden="true" className="text-edge-strong">
            |
          </span>
          <span>
            Tutores habilitados:{' '}
            <strong className="font-semibold text-ink">
              {summary.tutoresHabilitados}
            </strong>
          </span>
          <span aria-hidden="true" className="text-edge-strong">
            |
          </span>
          <span>
            Personal activo:{' '}
            <strong className="font-semibold text-ink">
              {summary.activos}
            </strong>
          </span>
        </div>
      </div>

      <AsignacionesFiltersBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        rolFilter={rolFilter}
        onRolChange={setRolFilter}
        disponibilidadFilter={disponibilidadFilter}
        onDisponibilidadChange={setDisponibilidadFilter}
        filteredCount={rows.length}
        totalCount={personal.length}
        hasFilters={hasFilters}
        onClearAll={handleClearAll}
      />

      <AsignacionesTable
        rows={rows}
        hasFilters={hasFilters}
        onClearAll={handleClearAll}
        onView={setViewingPersonId}
        onToggleDisponibilidad={toggleDisponibilidad}
      />

      <PersonalDetalleModal
        person={viewingPerson}
        onClose={() => setViewingPersonId(null)}
      />
    </div>
  )
}
