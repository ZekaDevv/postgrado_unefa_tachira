import { AlertTriangle, Info } from 'lucide-react'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Select } from '../../../../components/ui/Select'
import { getApellidosYNombres } from '../../../../utils/personFormatters'
import {
  MODALIDADES_METODOLOGICAS,
  NOMBRES_PROGRAMAS_INVESTIGACION,
} from '../../constants/investigacionConstants'
import { ESTADOS_FASE_PROYECTOS } from '../../hooks/useProyectosLineasView'

export function ProyectoDatosBasicosFields({
  form,
  isEditing,
  errors,
  participantesElegibles,
  tutoresDisponibles,
  lineasPrograma,
  programaCfg,
  validacionTutor,
  onSelectParticipante,
  onSelectPrograma,
  onSelectTutor,
  onFieldChange,
}) {
  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="proy-participante" required>
            Participante Activo
          </Label>
          <Select
            id="proy-participante"
            value={form.participanteId}
            disabled={isEditing}
            error={Boolean(errors.participanteCedula)}
            onChange={(e) => onSelectParticipante(e.target.value)}
            className="mt-1"
          >
            <option value="">Selecciona un participante...</option>
            {participantesElegibles.map((p) => (
              <option key={p.id} value={p.id}>
                {p.cedula} — {getApellidosYNombres(p)} ({p.programa})
              </option>
            ))}
          </Select>
          <FieldError message={errors.participanteCedula} />
        </div>

        <div>
          <Label htmlFor="proy-programa" required>
            Programa y Producto Reglamentario
          </Label>
          <Select
            id="proy-programa"
            value={form.programa}
            onChange={(e) => onSelectPrograma(e.target.value)}
            className="mt-1"
          >
            {NOMBRES_PROGRAMAS_INVESTIGACION.map((prog) => (
              <option key={prog} value={prog}>
                {prog}
              </option>
            ))}
          </Select>
          <p className="mt-1 text-xs text-ink-muted">
            Tipo: {programaCfg.reglas.tipoProducto} · Cohorte{' '}
            {form.participanteCohorte || '—'}
          </p>
        </div>
      </div>

      <div>
        <Label htmlFor="proy-titulo" required>
          Título de Investigación
        </Label>
        <Input
          id="proy-titulo"
          value={form.titulo}
          error={Boolean(errors.titulo)}
          onChange={(e) => onFieldChange('titulo', e.target.value)}
          placeholder="Ej. Gestión estratégica del cambio en organizaciones regionales"
          className="mt-1"
        />
        <FieldError message={errors.titulo} />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <Label htmlFor="proy-linea" required>
            Línea de Investigación
          </Label>
          <Select
            id="proy-linea"
            value={form.lineaInvestigacion}
            error={Boolean(errors.lineaInvestigacion)}
            onChange={(e) =>
              onFieldChange('lineaInvestigacion', e.target.value)
            }
            className="mt-1"
          >
            {lineasPrograma.map((linea) => (
              <option key={linea} value={linea}>
                {linea}
              </option>
            ))}
          </Select>
          <FieldError message={errors.lineaInvestigacion} />
        </div>

        <div>
          <Label htmlFor="proy-modalidad">Modalidad Metodológica</Label>
          <Select
            id="proy-modalidad"
            value={form.modalidadMetodologica}
            onChange={(e) =>
              onFieldChange('modalidadMetodologica', e.target.value)
            }
            className="mt-1"
          >
            {MODALIDADES_METODOLOGICAS.map((mod) => (
              <option key={mod} value={mod}>
                {mod}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="proy-estado">Estado del Proyecto</Label>
          <Select
            id="proy-estado"
            value={form.estado}
            onChange={(e) => onFieldChange('estado', e.target.value)}
            className="mt-1"
          >
            {ESTADOS_FASE_PROYECTOS.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="proy-tutor">
          Tutor Académico (grado mínimo requerido:{' '}
          {programaCfg.reglas.gradoMinimoTutor})
        </Label>
        <Select
          id="proy-tutor"
          value={form.tutorId}
          error={Boolean(errors.tutorGrado || !validacionTutor.valido)}
          onChange={(e) => onSelectTutor(e.target.value)}
          className="mt-1"
        >
          <option value="">Sin tutor asignado aún</option>
          {tutoresDisponibles.map((doc) => (
            <option key={doc.id} value={doc.id}>
              {getApellidosYNombres(doc)} · {doc.gradoAcademico} (
              {doc.procedencia})
            </option>
          ))}
        </Select>
        <FieldError
          message={
            errors.tutorGrado ||
            (!validacionTutor.valido ? validacionTutor.motivo : '')
          }
        />
        {form.tutorNombres &&
          validacionTutor.valido &&
          form.tutorProcedencia === 'Externo' && (
            <p className="mt-1.5 flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-info-border bg-info-bg px-2.5 py-1.5 text-xs text-info">
              <Info size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>
                Tutor externo (
                {form.tutorInstitucion || 'Institución externa'}): verificar
                recaudos y declaración de no parentesco en expediente.
              </span>
            </p>
          )}
        {form.tutorNombres && !validacionTutor.valido && !errors.tutorGrado && (
          <p className="mt-1.5 flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-warning-border bg-warning-bg px-2.5 py-1.5 text-xs text-warning">
            <AlertTriangle size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{validacionTutor.motivo}</span>
          </p>
        )}
      </div>
    </>
  )
}
