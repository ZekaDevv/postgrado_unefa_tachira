import { Label } from '../../../../components/ui/Label'
import { Select } from '../../../../components/ui/Select'
import { getApellidosYNombres } from '../../../../utils/personFormatters'

export function JuradoDocenteSelect({ id, label, value, docentes, onChange }) {
  return (
    <div>
      <Label htmlFor={id} required>
        {label}
      </Label>
      <Select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1"
      >
        <option value="">Seleccionar docente...</option>
        {docentes.map((doc) => (
          <option key={doc.id} value={doc.id}>
            {getApellidosYNombres(doc)} · {doc.gradoAcademico} (
            {doc.procedencia})
          </option>
        ))}
      </Select>
    </div>
  )
}
