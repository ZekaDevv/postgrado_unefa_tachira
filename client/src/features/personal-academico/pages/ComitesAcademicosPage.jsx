import { useMemo, useState } from 'react'
import { ComiteProgramaCard } from '../components/comites/ComiteProgramaCard'
import { ComiteProgramaFilter } from '../components/comites/ComiteProgramaFilter'
import { GestionComiteModal } from '../components/comites/GestionComiteModal'
import { PROGRAMAS_POSTGRADO } from '../constants/personalAcademicoConstants'
import { usePersonalAcademico } from '../hooks/usePersonalAcademico'

export function ComitesAcademicosPage() {
  const { personal, comites, updateComitePrograma } = usePersonalAcademico()
  const [selectedPrograma, setSelectedPrograma] = useState('')
  const [gestionPrograma, setGestionPrograma] = useState('')

  const personalById = useMemo(
    () => new Map(personal.map((person) => [person.id, person])),
    [personal],
  )

  const comitesByPrograma = useMemo(
    () => new Map(comites.map((c) => [c.programa, c])),
    [comites],
  )

  const programasVisibles = useMemo(
    () =>
      PROGRAMAS_POSTGRADO.filter(
        (programa) => !selectedPrograma || programa === selectedPrograma,
      ),
    [selectedPrograma],
  )

  const comiteEnGestion = gestionPrograma
    ? (comitesByPrograma.get(gestionPrograma) ?? null)
    : null

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Comités Académicos
        </h1>
      </div>

      <ComiteProgramaFilter
        selectedPrograma={selectedPrograma}
        onChange={setSelectedPrograma}
      />

      <div className="space-y-4">
        {programasVisibles.map((programa) => (
          <ComiteProgramaCard
            key={programa}
            programa={programa}
            comite={comitesByPrograma.get(programa)}
            personalById={personalById}
            onGestionar={setGestionPrograma}
          />
        ))}
      </div>

      <GestionComiteModal
        programa={gestionPrograma}
        comiteActual={comiteEnGestion}
        personal={personal}
        onClose={() => setGestionPrograma('')}
        onSave={updateComitePrograma}
      />
    </div>
  )
}
