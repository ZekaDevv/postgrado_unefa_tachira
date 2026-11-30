import { useMemo, useState } from 'react'
import { ComiteProgramaCard } from '../components/comites/ComiteProgramaCard'
import { ComiteProgramaFilter } from '../components/comites/ComiteProgramaFilter'
import { PersonalDetalleModal } from '../components/shared/PersonalDetalleModal'
import { PROGRAMAS_POSTGRADO } from '../constants/personalAcademicoConstants'
import { usePersonalAcademico } from '../hooks/usePersonalAcademico'

const COMITE_ROLE = 'Miembro de Comité Académico'

function getProgramaNivel(programa) {
  return programa.startsWith('Doctorado') ? 'Doctorado' : 'Maestría'
}

export function ComitesAcademicosPage() {
  const { personal } = usePersonalAcademico()
  const [selectedPrograma, setSelectedPrograma] = useState('')
  const [viewingPersonId, setViewingPersonId] = useState(null)

  const viewingPerson = viewingPersonId
    ? (personal.find((item) => item.id === viewingPersonId) ?? null)
    : null

  const comitesPorPrograma = useMemo(() => {
    return PROGRAMAS_POSTGRADO.filter(
      (programa) => !selectedPrograma || programa === selectedPrograma,
    ).map((programa) => {
      const miembros = personal.filter(
        (person) =>
          person.roles.includes(COMITE_ROLE) &&
          person.programas.includes(programa),
      )
      return {
        programa,
        nivel: getProgramaNivel(programa),
        miembros,
      }
    })
  }, [personal, selectedPrograma])

  const totalMiembrosUnicos = useMemo(
    () =>
      personal.filter((person) => person.roles.includes(COMITE_ROLE)).length,
    [personal],
  )

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Comités Académicos
          </h1>
        </div>

        <div className="text-right text-xs text-ink-secondary tabular-nums">
          <span className="font-medium text-ink">
            {PROGRAMAS_POSTGRADO.length} programas
          </span>{' '}
          · {totalMiembrosUnicos} miembros designados
        </div>
      </div>

      <ComiteProgramaFilter
        selectedPrograma={selectedPrograma}
        onChange={setSelectedPrograma}
      />

      <div className="space-y-3.5">
        {comitesPorPrograma.map(({ programa, nivel, miembros }) => (
          <ComiteProgramaCard
            key={programa}
            programa={programa}
            nivel={nivel}
            miembros={miembros}
            onView={setViewingPersonId}
          />
        ))}
      </div>

      <PersonalDetalleModal
        person={viewingPerson}
        onClose={() => setViewingPersonId(null)}
      />
    </div>
  )
}
