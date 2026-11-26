import { useEffect, useId, useRef, useState } from 'react'
import { AlertCircle, Plus, Trash2, X } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Label } from '../../components/ui/Label'
import {
  CONDICIONES_ACADEMICAS,
  ESTADOS_IDIOMA_INSTRUMENTAL,
  ETAPAS_INVESTIGACION,
  PERIODOS_ACADEMICOS,
  REGLAS_NORMATIVAS,
} from './participantesConstants'
import { getApellidosYNombres, getProgramaConfig } from './useParticipantes'

const ESTADOS_ASIGNATURA = [
  'Cursando',
  'Aprobada',
  'Reprobada',
  'Reconocida',
  'Acreditada',
  'Retirada',
]

function buildFormState(participante) {
  if (!participante) return null
  const t = participante.trayectoria
  return {
    condicionAcademica: participante.condicionAcademica,
    periodoActual: participante.periodoActual ?? PERIODOS_ACADEMICOS[0],
    terminoActual: participante.terminoActual ?? 1,
    inscritoPeriodoActual: Boolean(participante.inscritoPeriodoActual),
    unidadesCreditoAprobadas: t.unidadesCreditoAprobadas,
    ucReconocidasInternas: t.unidadesCreditoReconocidas.internas,
    ucReconocidasExternas: t.unidadesCreditoReconocidas.externas,
    unidadesCreditoAcreditadas: t.unidadesCreditoAcreditadas,
    indiceAcademico: t.indiceAcademico,
    prorrogaAprobadaAnios: t.prorrogaAprobadaAnios,
    idiomaEstado: t.idiomaInstrumental.estado,
    idiomaNota: t.idiomaInstrumental.nota ?? '',
    estudiosIndivAprobados: t.estudiosIndividualizados.aprobados,
    estudiosIndivEnCurso: Boolean(t.estudiosIndividualizados.enCurso),
    investigacionEtapa: t.investigacion.etapa,
    tutorNombre: t.investigacion.tutorNombre,
    tituloTrabajo: t.investigacion.tituloTrabajo,
    asignaturasCursadas: t.asignaturasCursadas.map((a) => ({ ...a })),
  }
}

const EMPTY_NEW_ASIGNATURA = {
  codigo: '',
  nombre: '',
  uc: 3,
  periodo: PERIODOS_ACADEMICOS[0],
  calificacion: '',
  estado: 'Cursando',
  intento: 1,
  inasistenciaPct: 0,
}

export function TrayectoriaFormModal({ participante, onClose, onSave }) {
  const titleId = useId()
  const dialogRef = useRef(null)
  const previousFocusRef = useRef(null)

  const [form, setForm] = useState(() => buildFormState(participante))
  const [errors, setErrors] = useState({})
  const [showAddAsig, setShowAddAsig] = useState(false)
  const [newAsig, setNewAsig] = useState(EMPTY_NEW_ASIGNATURA)
  const [asigError, setAsigError] = useState('')

  useEffect(() => {
    previousFocusRef.current = document.activeElement
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocusRef.current?.focus?.()
    }
  }, [onClose])

  if (!participante || !form) return null

  const programaCfg = getProgramaConfig(participante.programa)
  const maxReconInterno = Math.floor(
    (programaCfg.ucMinimas *
      REGLAS_NORMATIVAS.PORCENTAJE_RECONOCIMIENTO_INTERNO_MAX) /
      100,
  )
  const maxReconExterno = Math.floor(
    (programaCfg.ucMinimas *
      REGLAS_NORMATIVAS.PORCENTAJE_RECONOCIMIENTO_EXTERNO_MAX) /
      100,
  )

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const handleAddAsignatura = () => {
    if (!newAsig.codigo.trim() || !newAsig.nombre.trim()) {
      setAsigError('Indica código y nombre de la unidad curricular.')
      return
    }
    const notaParsed =
      newAsig.calificacion === '' ? null : Number(newAsig.calificacion)
    if (
      notaParsed !== null &&
      (Number.isNaN(notaParsed) || notaParsed < 0 || notaParsed > 20)
    ) {
      setAsigError('La calificación debe estar entre 0 y 20 puntos.')
      return
    }

    setForm((prev) => ({
      ...prev,
      asignaturasCursadas: [
        ...prev.asignaturasCursadas,
        {
          codigo: newAsig.codigo.trim().toUpperCase(),
          nombre: newAsig.nombre.trim(),
          uc: Math.max(1, Number(newAsig.uc) || 3),
          periodo: newAsig.periodo,
          calificacion: notaParsed,
          estado: newAsig.estado,
          intento: Number(newAsig.intento) === 2 ? 2 : 1,
          inasistenciaPct: Math.min(
            100,
            Math.max(0, Number(newAsig.inasistenciaPct) || 0),
          ),
          pruebaSuficiencia: false,
        },
      ],
    }))
    setNewAsig(EMPTY_NEW_ASIGNATURA)
    setAsigError('')
    setShowAddAsig(false)
  }

  const handleRemoveAsignatura = (index) => {
    setForm((prev) => ({
      ...prev,
      asignaturasCursadas: prev.asignaturasCursadas.filter(
        (_, idx) => idx !== index,
      ),
    }))
  }

  const validate = () => {
    const nextErrors = {}
    const indice = Number(form.indiceAcademico)
    if (Number.isNaN(indice) || indice < 0 || indice > 20) {
      nextErrors.indiceAcademico =
        'El índice académico debe estar entre 0,00 y 20,00.'
    }
    const ucAprobadas = Number(form.unidadesCreditoAprobadas)
    if (Number.isNaN(ucAprobadas) || ucAprobadas < 0 || ucAprobadas > 90) {
      nextErrors.unidadesCreditoAprobadas =
        'Ingresa un valor válido de unidades crédito.'
    }
    if (Number(form.ucReconocidasInternas) > maxReconInterno) {
      nextErrors.ucReconocidasInternas = `Máximo ${maxReconInterno} UC (60% del programa).`
    }
    if (Number(form.ucReconocidasExternas) > maxReconExterno) {
      nextErrors.ucReconocidasExternas = `Máximo ${maxReconExterno} UC (40% del programa).`
    }
    if (
      Number(form.unidadesCreditoAcreditadas) > programaCfg.maxAcreditacionUC
    ) {
      nextErrors.unidadesCreditoAcreditadas = `Máximo ${programaCfg.maxAcreditacionUC} UC por baremo.`
    }
    if (form.idiomaNota !== '') {
      const notaIdioma = Number(form.idiomaNota)
      if (Number.isNaN(notaIdioma) || notaIdioma < 0 || notaIdioma > 20) {
        nextErrors.idiomaNota = 'La nota del idioma debe estar entre 0 y 20.'
      }
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return

    onSave(participante.id, {
      condicionAcademica: form.condicionAcademica,
      periodoActual:
        form.condicionAcademica === 'Retirado' ||
        form.condicionAcademica === 'Egresado'
          ? null
          : form.periodoActual,
      terminoActual: Number(form.terminoActual) || null,
      inscritoPeriodoActual: Boolean(form.inscritoPeriodoActual),
      trayectoria: {
        ...participante.trayectoria,
        unidadesCreditoAprobadas: Number(form.unidadesCreditoAprobadas) || 0,
        unidadesCreditoReconocidas: {
          internas: Number(form.ucReconocidasInternas) || 0,
          externas: Number(form.ucReconocidasExternas) || 0,
        },
        unidadesCreditoAcreditadas:
          Number(form.unidadesCreditoAcreditadas) || 0,
        indiceAcademico: Number(form.indiceAcademico) || 0,
        prorrogaAprobadaAnios: Number(form.prorrogaAprobadaAnios) || 0,
        idiomaInstrumental: {
          ...participante.trayectoria.idiomaInstrumental,
          estado: form.idiomaEstado,
          nota: form.idiomaNota === '' ? null : Number(form.idiomaNota),
        },
        estudiosIndividualizados: {
          aprobados: Number(form.estudiosIndivAprobados) || 0,
          enCurso: Boolean(form.estudiosIndivEnCurso),
        },
        investigacion: {
          ...participante.trayectoria.investigacion,
          etapa: form.investigacionEtapa,
          tutorNombre: form.tutorNombre.trim(),
          tituloTrabajo: form.tituloTrabajo.trim(),
        },
        asignaturasCursadas: form.asignaturasCursadas,
      },
    })
  }

  const selectClasses =
    'h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
      />

      <div
        ref={dialogRef}
        className="relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[var(--radius-xl)] border border-edge bg-surface shadow-lg"
      >
        <div className="flex items-start justify-between gap-4 border-b border-edge px-6 py-4">
          <div className="min-w-0">
            <p className="font-mono text-xs text-ink-muted tabular-nums">
              {participante.expediente} · {participante.cedula}
            </p>
            <h2
              id={titleId}
              className="mt-0.5 font-serif text-xl font-semibold tracking-tight text-ink"
            >
              Actualizar Trayectoria — {getApellidosYNombres(participante)}
            </h2>
            <p className="mt-0.5 text-xs text-ink-secondary">
              {participante.programa} · Cohorte {participante.cohorte}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar formulario"
            className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink"
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col overflow-hidden"
          noValidate
        >
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
            {/* Bloque 1: Condición y Período */}
            <fieldset className="space-y-3">
              <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Condición Académica y Período
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <Label htmlFor="tray-condicion" required className="mb-1">
                    Condición académica
                  </Label>
                  <select
                    id="tray-condicion"
                    value={form.condicionAcademica}
                    onChange={(e) =>
                      updateField('condicionAcademica', e.target.value)
                    }
                    className={selectClasses}
                  >
                    {CONDICIONES_ACADEMICAS.filter((c) => c !== 'Aspirante').map(
                      (cond) => (
                        <option key={cond} value={cond}>
                          {cond}
                        </option>
                      ),
                    )}
                  </select>
                </div>

                <div>
                  <Label htmlFor="tray-periodo" className="mb-1">
                    Período actual
                  </Label>
                  <select
                    id="tray-periodo"
                    value={form.periodoActual}
                    onChange={(e) =>
                      updateField('periodoActual', e.target.value)
                    }
                    className={selectClasses}
                  >
                    {PERIODOS_ACADEMICOS.map((per) => (
                      <option key={per} value={per}>
                        {per}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="tray-termino" className="mb-1">
                    Término que cursa
                  </Label>
                  <Input
                    id="tray-termino"
                    type="number"
                    min={1}
                    max={12}
                    value={form.terminoActual}
                    onChange={(e) =>
                      updateField('terminoActual', e.target.value)
                    }
                    className="tabular-nums"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={form.inscritoPeriodoActual}
                    onChange={(e) =>
                      updateField('inscritoPeriodoActual', e.target.checked)
                    }
                    className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-accent"
                  />
                  <span>Inscrito en el período actual</span>
                </label>

                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={Number(form.prorrogaAprobadaAnios) > 0}
                    onChange={(e) =>
                      updateField(
                        'prorrogaAprobadaAnios',
                        e.target.checked ? 1 : 0,
                      )
                    }
                    className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-accent"
                  />
                  <span>Prórroga de permanencia aprobada (+1 año)</span>
                </label>
              </div>
            </fieldset>

            {/* Bloque 2: Rendimiento y Unidades Crédito */}
            <fieldset className="space-y-3 border-t border-edge pt-4">
              <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Rendimiento y Unidades Crédito (Mín. {programaCfg.ucMinimas} UC)
              </legend>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <Label htmlFor="tray-uc" required className="mb-1">
                    UC Aprobadas
                  </Label>
                  <Input
                    id="tray-uc"
                    type="number"
                    min={0}
                    max={90}
                    error={Boolean(errors.unidadesCreditoAprobadas)}
                    value={form.unidadesCreditoAprobadas}
                    onChange={(e) =>
                      updateField('unidadesCreditoAprobadas', e.target.value)
                    }
                    className="tabular-nums"
                  />
                  {errors.unidadesCreditoAprobadas && (
                    <p
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-danger"
                    >
                      <AlertCircle size={12} aria-hidden="true" />
                      {errors.unidadesCreditoAprobadas}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="tray-indice" required className="mb-1">
                    Índice Académico
                  </Label>
                  <Input
                    id="tray-indice"
                    type="number"
                    step="0.05"
                    min={0}
                    max={20}
                    error={Boolean(errors.indiceAcademico)}
                    value={form.indiceAcademico}
                    onChange={(e) =>
                      updateField('indiceAcademico', e.target.value)
                    }
                    className="tabular-nums"
                  />
                  {errors.indiceAcademico ? (
                    <p
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-danger"
                    >
                      <AlertCircle size={12} aria-hidden="true" />
                      {errors.indiceAcademico}
                    </p>
                  ) : Number(form.indiceAcademico) > 0 &&
                    Number(form.indiceAcademico) <
                      REGLAS_NORMATIVAS.INDICE_MINIMO_PERMANENCIA ? (
                    <p className="mt-1 text-xs font-medium text-warning">
                      Bajo el mínimo de permanencia (14,50).
                    </p>
                  ) : (
                    <p className="mt-1 text-xs text-ink-muted">
                      Escala 0–20 · Mín. 14,50
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="tray-rec-int" className="mb-1">
                    Reconocidas (Int. / Ext.)
                  </Label>
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      id="tray-rec-int"
                      type="number"
                      min={0}
                      max={maxReconInterno}
                      aria-label="Unidades crédito reconocidas internas"
                      error={Boolean(errors.ucReconocidasInternas)}
                      value={form.ucReconocidasInternas}
                      onChange={(e) =>
                        updateField('ucReconocidasInternas', e.target.value)
                      }
                      className="tabular-nums"
                    />
                    <Input
                      id="tray-rec-ext"
                      type="number"
                      min={0}
                      max={maxReconExterno}
                      aria-label="Unidades crédito reconocidas externas"
                      error={Boolean(errors.ucReconocidasExternas)}
                      value={form.ucReconocidasExternas}
                      onChange={(e) =>
                        updateField('ucReconocidasExternas', e.target.value)
                      }
                      className="tabular-nums"
                    />
                  </div>
                  {errors.ucReconocidasInternas ||
                  errors.ucReconocidasExternas ? (
                    <p
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-danger"
                    >
                      <AlertCircle size={12} aria-hidden="true" />
                      {errors.ucReconocidasInternas ||
                        errors.ucReconocidasExternas}
                    </p>
                  ) : (
                    <p className="mt-1 text-xs text-ink-muted tabular-nums">
                      Máx. {maxReconInterno} int. / {maxReconExterno} ext.
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="tray-acred" className="mb-1">
                    Acreditadas (Baremo)
                  </Label>
                  <Input
                    id="tray-acred"
                    type="number"
                    min={0}
                    max={programaCfg.maxAcreditacionUC}
                    error={Boolean(errors.unidadesCreditoAcreditadas)}
                    value={form.unidadesCreditoAcreditadas}
                    onChange={(e) =>
                      updateField('unidadesCreditoAcreditadas', e.target.value)
                    }
                    className="tabular-nums"
                  />
                  {errors.unidadesCreditoAcreditadas ? (
                    <p
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-danger"
                    >
                      <AlertCircle size={12} aria-hidden="true" />
                      {errors.unidadesCreditoAcreditadas}
                    </p>
                  ) : (
                    <p className="mt-1 text-xs text-ink-muted tabular-nums">
                      Tope: {programaCfg.maxAcreditacionUC} UC
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            {/* Bloque 3: Idioma, Estudios Individualizados e Investigación */}
            <fieldset className="space-y-3 border-t border-edge pt-4">
              <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Idioma Instrumental, Estudios Individualizados e Investigación
              </legend>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <Label htmlFor="tray-idioma" className="mb-1">
                    Idioma Instrumental
                  </Label>
                  <select
                    id="tray-idioma"
                    value={form.idiomaEstado}
                    onChange={(e) =>
                      updateField('idiomaEstado', e.target.value)
                    }
                    className={selectClasses}
                  >
                    {ESTADOS_IDIOMA_INSTRUMENTAL.map((estado) => (
                      <option key={estado} value={estado}>
                        {estado}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="tray-idioma-nota" className="mb-1">
                    Nota Idioma (opcional)
                  </Label>
                  <Input
                    id="tray-idioma-nota"
                    type="number"
                    min={0}
                    max={20}
                    placeholder="Mín. 14"
                    error={Boolean(errors.idiomaNota)}
                    value={form.idiomaNota}
                    onChange={(e) => updateField('idiomaNota', e.target.value)}
                    className="tabular-nums"
                  />
                  {errors.idiomaNota && (
                    <p
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-danger"
                    >
                      <AlertCircle size={12} aria-hidden="true" />
                      {errors.idiomaNota}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="tray-ei" className="mb-1">
                    Est. Individualizados aprobados
                  </Label>
                  <Input
                    id="tray-ei"
                    type="number"
                    min={0}
                    max={6}
                    value={form.estudiosIndivAprobados}
                    onChange={(e) =>
                      updateField('estudiosIndivAprobados', e.target.value)
                    }
                    className="tabular-nums"
                  />
                  <p className="mt-1 text-xs text-ink-muted tabular-nums">
                    Requeridos:{' '}
                    {programaCfg.estudiosIndividualizadosRequeridos}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <Label htmlFor="tray-etapa" className="mb-1">
                    Etapa de Trabajo de Grado / Tesis
                  </Label>
                  <select
                    id="tray-etapa"
                    value={form.investigacionEtapa}
                    onChange={(e) =>
                      updateField('investigacionEtapa', e.target.value)
                    }
                    className={selectClasses}
                  >
                    {ETAPAS_INVESTIGACION.map((etapa) => (
                      <option key={etapa} value={etapa}>
                        {etapa}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="tray-tutor" className="mb-1">
                    Tutor asignado
                  </Label>
                  <Input
                    id="tray-tutor"
                    value={form.tutorNombre}
                    onChange={(e) => updateField('tutorNombre', e.target.value)}
                    placeholder="Ej. Dra. Beatriz Elena Contreras"
                  />
                </div>
              </div>
            </fieldset>

            {/* Bloque 4: Unidades Curriculares */}
            <fieldset className="space-y-3 border-t border-edge pt-4">
              <div className="flex items-center justify-between gap-2">
                <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                  Unidades Curriculares ({form.asignaturasCursadas.length})
                </legend>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowAddAsig((prev) => !prev)}
                >
                  <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{showAddAsig ? 'Cancelar' : 'Agregar unidad'}</span>
                </Button>
              </div>

              {showAddAsig && (
                <div className="space-y-3 rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/50 p-3.5">
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
                    <div className="sm:col-span-3">
                      <Label htmlFor="new-asig-cod" className="mb-1 text-xs">
                        Código
                      </Label>
                      <Input
                        id="new-asig-cod"
                        value={newAsig.codigo}
                        onChange={(e) =>
                          setNewAsig((prev) => ({
                            ...prev,
                            codigo: e.target.value,
                          }))
                        }
                        placeholder="Ej. MCJ-301"
                        className="font-mono"
                      />
                    </div>
                    <div className="sm:col-span-6">
                      <Label htmlFor="new-asig-nom" className="mb-1 text-xs">
                        Nombre
                      </Label>
                      <Input
                        id="new-asig-nom"
                        value={newAsig.nombre}
                        onChange={(e) =>
                          setNewAsig((prev) => ({
                            ...prev,
                            nombre: e.target.value,
                          }))
                        }
                        placeholder="Nombre de la unidad curricular"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <Label htmlFor="new-asig-est" className="mb-1 text-xs">
                        Estado
                      </Label>
                      <select
                        id="new-asig-est"
                        value={newAsig.estado}
                        onChange={(e) =>
                          setNewAsig((prev) => ({
                            ...prev,
                            estado: e.target.value,
                          }))
                        }
                        className={selectClasses}
                      >
                        {ESTADOS_ASIGNATURA.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                    <div>
                      <Label htmlFor="new-asig-uc" className="mb-1 text-xs">
                        UC
                      </Label>
                      <Input
                        id="new-asig-uc"
                        type="number"
                        min={1}
                        max={8}
                        value={newAsig.uc}
                        onChange={(e) =>
                          setNewAsig((prev) => ({
                            ...prev,
                            uc: e.target.value,
                          }))
                        }
                        className="tabular-nums"
                      />
                    </div>
                    <div>
                      <Label htmlFor="new-asig-per" className="mb-1 text-xs">
                        Período
                      </Label>
                      <select
                        id="new-asig-per"
                        value={newAsig.periodo}
                        onChange={(e) =>
                          setNewAsig((prev) => ({
                            ...prev,
                            periodo: e.target.value,
                          }))
                        }
                        className={selectClasses}
                      >
                        {PERIODOS_ACADEMICOS.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="new-asig-nota" className="mb-1 text-xs">
                        Nota (0–20)
                      </Label>
                      <Input
                        id="new-asig-nota"
                        type="number"
                        min={0}
                        max={20}
                        placeholder="—"
                        value={newAsig.calificacion}
                        onChange={(e) =>
                          setNewAsig((prev) => ({
                            ...prev,
                            calificacion: e.target.value,
                          }))
                        }
                        className="tabular-nums"
                      />
                    </div>
                    <div>
                      <Label htmlFor="new-asig-int" className="mb-1 text-xs">
                        Intento
                      </Label>
                      <select
                        id="new-asig-int"
                        value={newAsig.intento}
                        onChange={(e) =>
                          setNewAsig((prev) => ({
                            ...prev,
                            intento: Number(e.target.value),
                          }))
                        }
                        className={selectClasses}
                      >
                        <option value={1}>1.º intento</option>
                        <option value={2}>2.º (Repitencia)</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="new-asig-ina" className="mb-1 text-xs">
                        Inasist. (%)
                      </Label>
                      <Input
                        id="new-asig-ina"
                        type="number"
                        min={0}
                        max={100}
                        value={newAsig.inasistenciaPct}
                        onChange={(e) =>
                          setNewAsig((prev) => ({
                            ...prev,
                            inasistenciaPct: e.target.value,
                          }))
                        }
                        className="tabular-nums"
                      />
                    </div>
                  </div>

                  {asigError && (
                    <p
                      role="alert"
                      className="flex items-center gap-1 text-xs text-danger"
                    >
                      <AlertCircle size={13} aria-hidden="true" />
                      {asigError}
                    </p>
                  )}

                  <div className="flex justify-end">
                    <Button
                      variant="accent"
                      size="sm"
                      onClick={handleAddAsignatura}
                    >
                      Añadir al historial
                    </Button>
                  </div>
                </div>
              )}

              {form.asignaturasCursadas.length > 0 && (
                <ul className="divide-y divide-edge rounded-[var(--radius-lg)] border border-edge">
                  {form.asignaturasCursadas.map((asig, idx) => (
                    <li
                      key={`${asig.codigo}-${asig.periodo}-${idx}`}
                      className="flex items-center justify-between gap-3 px-3.5 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-mono font-semibold text-ink">
                          {asig.codigo}
                        </span>
                        <span className="mx-1.5 text-ink-muted">·</span>
                        <span className="text-ink">{asig.nombre}</span>
                        <span className="ml-2 text-ink-muted tabular-nums">
                          ({asig.uc} UC · {asig.periodo} · {asig.estado}
                          {asig.calificacion !== null
                            ? ` · ${asig.calificacion} pts`
                            : ''}
                          )
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveAsignatura(idx)}
                        aria-label={`Eliminar ${asig.nombre}`}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-ink-muted transition-colors hover:bg-danger-bg hover:text-danger"
                      >
                        <Trash2 size={14} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </fieldset>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-edge bg-surface-subtle/40 px-6 py-3.5">
            <Button variant="secondary" size="md" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary" size="md">
              Guardar Cambios
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
