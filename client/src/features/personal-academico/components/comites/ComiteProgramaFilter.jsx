import { Select } from '../../../../components/ui/Select'
import { PROGRAMAS_POSTGRADO } from '../../constants/personalAcademicoConstants'

export function ComiteProgramaFilter({ selectedPrograma, onChange }) {
  return (
    <div className="flex flex-col gap-2 rounded-[var(--radius-lg)] border border-edge bg-surface p-3.5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
      <label
        htmlFor="comite-programa-filter"
        className="text-xs font-semibold tracking-wider text-ink-secondary uppercase"
      >
        Filtrar por Programa
      </label>
      <Select
        id="comite-programa-filter"
        value={selectedPrograma}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 sm:w-96"
      >
        <option value="">
          Todos los programas ({PROGRAMAS_POSTGRADO.length})
        </option>
        {PROGRAMAS_POSTGRADO.map((programa) => (
          <option key={programa} value={programa}>
            {programa}
          </option>
        ))}
      </Select>
    </div>
  )
}
