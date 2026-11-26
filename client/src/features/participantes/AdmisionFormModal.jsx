import { useEffect, useId, useRef, useState } from 'react'
import { AlertCircle, Check, X } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Label } from '../../components/ui/Label'
import { cn } from '../../utils/cn'
import {
  COHORTES_DISPONIBLES,
  ESTADOS_ADMISION,
  ESTADOS_IDIOMA_INSTRUMENTAL,
  NOMBRES_PROGRAMAS,
  ORIGENES_TITULO,
  PERIODOS_ACADEMICOS,
  PROGRAMAS_POSTGRADO,
  RECAUDOS_ADMISION,
} from './participantesConstants'
import {
  getProgramaConfig,
  getRecaudosRequeridosPorOrigen,
} from './useParticipantes'

function createEmptyRecaudos() {
  return RECAUDOS_ADMISION.reduce((acc, item) => {
    acc[item.key] = false
    return acc
  }, {})
}

function buildInitialForm(participante) {
  if (!participante) {
    const defaultPrograma = PROGRAMAS_POSTGRADO[0]
    return {
      cedula: '',
      nombres: '',
      apellidos: '',
      telefono: '',
      correo: '',
      origenTitulo: 'UNEFA',
      esExtranjeroResidente: false,
      tituloPregrado: '',
      universidadOrigen: 'UNEFA — Núcleo Táchira',
      programa: defaultPrograma.nombre,
      cohorte: COHORTES_DISPONIBLES[0],
      periodoIngreso: PERIODOS_ACADEMICOS[0],
      estadoAdmision: 'Preinscrito',
      fechaEntrevista: '',
      puntajeBaremo: '',
      idiomaEstado: 'Pendiente',
      idiomaNota: '',
      lineaInvestigacion: defaultPrograma.lineasInvestigacion[0],
      tituloTentativo: '',
      recaudos: createEmptyRecaudos(),
      observaciones: '',
    }
  }

  const progCfg = getProgramaConfig(participante.programa)
  return {
    cedula: participante.cedula,
    nombres: participante.nombres,
    apellidos: participante.apellidos,
    telefono: participante.telefono,
    correo: participante.correo,
    origenTitulo: participante.origenTitulo,
    esExtranjeroResidente: Boolean(participante.esExtranjeroResidente),
    tituloPregrado: participante.tituloPregrado,
    universidadOrigen: participante.universidadOrigen,
    programa: participante.programa,
    cohorte: participante.cohorte,
    periodoIngreso: participante.periodoIngreso,
    estadoAdmision: participante.admision.estado,
    fechaEntrevista: participante.admision.fechaEntrevista ?? '',
    puntajeBaremo: participante.admision.puntajeBaremo ?? '',
    idiomaEstado: participante.trayectoria.idiomaInstrumental.estado,
    idiomaNota: participante.trayectoria.idiomaInstrumental.nota ?? '',
    lineaInvestigacion:
      participante.admision.propuestaInvestigacion.lineaInvestigacion ||
      progCfg.lineasInvestigacion[0],
    tituloTentativo:
      participante.admision.propuestaInvestigacion.tituloTentativo,
    recaudos: { ...createEmptyRecaudos(), ...participante.admision.recaudos },
    observaciones: participante.admision.observaciones,
  }
}

export function AdmisionFormModal({ participante, onClose, onSave }) {
  const titleId = useId()
  const previousFocusRef = useRef(null)
  const isEditing = Boolean(participante)

  const [form, setForm] = useState(() => buildInitialForm(participante))
  const [errors, setErrors] = useState({})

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

  const programaCfg = getProgramaConfig(form.programa)
  const recaudosRequeridos = getRecaudosRequeridosPorOrigen(
    form.origenTitulo,
    form.esExtranjeroResidente,
  )
  const recaudosCompletados = recaudosRequeridos.filter((item) =>
    Boolean(form.recaudos[item.key]),
  ).length

  const updateField = (key, value) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value }
      if (key === 'programa') {
        const nextCfg = getProgramaConfig(value)
        if (!nextCfg.lineasInvestigacion.includes(prev.lineaInvestigacion)) {
          next.lineaInvestigacion = nextCfg.lineasInvestigacion[0]
        }
      }
      if (key === 'origenTitulo') {
        if (value === 'UNEFA' && !prev.universidadOrigen.trim()) {
          next.universidadOrigen = 'UNEFA — Núcleo Táchira'
        }
        if (value !== 'Extranjero') {
          next.esExtranjeroResidente = false
        }
      }
      return next
    })
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const toggleRecaudo = (key) => {
    setForm((prev) => ({
      ...prev,
      recaudos: {
        ...prev.recaudos,
        [key]: !prev.recaudos[key],
      },
    }))
  }

  const toggleAllRecaudos = () => {
    const allChecked = recaudosCompletados === recaudosRequeridos.length
    setForm((prev) => {
      const nextRecaudos = { ...prev.recaudos }
      recaudosRequeridos.forEach((item) => {
        nextRecaudos[item.key] = !allChecked
      })
      return { ...prev, recaudos: nextRecaudos }
    })
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.cedula.trim()) {
      nextErrors.cedula = 'Ingresa la cédula de identidad.'
    }
    if (!form.nombres.trim()) {
      nextErrors.nombres = 'Ingresa los nombres del aspirante.'
    }
    if (!form.apellidos.trim()) {
      nextErrors.apellidos = 'Ingresa los apellidos del aspirante.'
    }
    if (!form.tituloPregrado.trim()) {
      nextErrors.tituloPregrado = 'Indica el título de pregrado obtenido.'
    }
    if (!form.universidadOrigen.trim()) {
      nextErrors.universidadOrigen = 'Indica la universidad de procedencia.'
    }
    if (form.correo.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) {
      nextErrors.correo = 'Ingresa un correo electrónico válido.'
    }
    if (form.puntajeBaremo !== '') {
      const baremo = Number(form.puntajeBaremo)
      if (Number.isNaN(baremo) || baremo < 0 || baremo > 100) {
        nextErrors.puntajeBaremo = 'El puntaje debe estar entre 0 y 100.'
      }
    }
    if (
      form.idiomaEstado === 'Aprobado (Suficiencia)' &&
      form.idiomaNota !== ''
    ) {
      const nota = Number(form.idiomaNota)
      if (Number.isNaN(nota) || nota < 0 || nota > 20) {
        nextErrors.idiomaNota = 'La nota debe estar entre 0 y 20.'
      }
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return

    const esAdmitido = form.estadoAdmision === 'Admitido'
    const today = new Date().toISOString().slice(0, 10)
    const esSuficiencia = form.idiomaEstado === 'Aprobado (Suficiencia)'

    const payload = {
      cedula: form.cedula.trim().toUpperCase(),
      nombres: form.nombres.trim(),
      apellidos: form.apellidos.trim(),
      telefono: form.telefono.trim(),
      correo: form.correo.trim(),
      origenTitulo: form.origenTitulo,
      esExtranjeroResidente:
        form.origenTitulo === 'Extranjero' &&
        Boolean(form.esExtranjeroResidente),
      tituloPregrado: form.tituloPregrado.trim(),
      universidadOrigen: form.universidadOrigen.trim(),
      programa: form.programa,
      cohorte: form.cohorte,
      periodoIngreso: form.periodoIngreso,
      fechaIngreso: esAdmitido
        ? participante?.fechaIngreso || today
        : participante?.fechaIngreso ?? null,
      condicionAcademica: esAdmitido
        ? participante?.condicionAcademica &&
          participante.condicionAcademica !== 'Aspirante'
          ? participante.condicionAcademica
          : 'Activo'
        : participante?.condicionAcademica ?? 'Aspirante',
      periodoActual: esAdmitido
        ? participante?.periodoActual || form.periodoIngreso
        : participante?.periodoActual ?? null,
      terminoActual: esAdmitido
        ? participante?.terminoActual || 1
        : participante?.terminoActual ?? null,
      inscritoPeriodoActual: esAdmitido
        ? true
        : participante?.inscritoPeriodoActual ?? false,
      admision: {
        estado: form.estadoAdmision,
        fechaEntrevista: form.fechaEntrevista || null,
        puntajeBaremo:
          form.puntajeBaremo === '' ? null : Number(form.puntajeBaremo),
        propuestaInvestigacion: {
          tituloTentativo: form.tituloTentativo.trim(),
          lineaInvestigacion: form.lineaInvestigacion,
        },
        recaudos: form.recaudos,
        observaciones: form.observaciones.trim(),
      },
      trayectoria: {
        ...(participante?.trayectoria ?? {}),
        idiomaInstrumental: {
          idioma:
            participante?.trayectoria?.idiomaInstrumental?.idioma ?? 'Inglés',
          estado: form.idiomaEstado,
          nota:
            esSuficiencia && form.idiomaNota !== ''
              ? Number(form.idiomaNota)
              : null,
        },
        investigacion: {
          ...(participante?.trayectoria?.investigacion ?? {}),
          lineaInvestigacion: form.lineaInvestigacion,
        },
      },
    }

    onSave(payload)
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

      <div className="relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[var(--radius-xl)] border border-edge bg-surface shadow-lg">
        <div className="flex items-start justify-between gap-4 border-b border-edge px-6 py-4">
          <div>
            {isEditing && (
              <p className="font-mono text-xs text-ink-muted tabular-nums">
                {participante.expediente}
              </p>
            )}
            <h2
              id={titleId}
              className="mt-0.5 font-serif text-xl font-semibold tracking-tight text-ink"
            >
              {isEditing
                ? 'Editar Registro de Admisión'
                : 'Registrar Nuevo Aspirante'}
            </h2>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Completa los datos de identificación, procedencia académica y
              verificación de recaudos.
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
            {/* Bloque 1: Identificación */}
            <fieldset className="space-y-3">
              <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Identificación y Contacto
              </legend>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <Label htmlFor="adm-cedula" required className="mb-1">
                    Cédula de identidad
                  </Label>
                  <Input
                    id="adm-cedula"
                    value={form.cedula}
                    error={Boolean(errors.cedula)}
                    onChange={(e) => updateField('cedula', e.target.value)}
                    placeholder="Ej. V-21.482.910"
                    className="font-mono tabular-nums"
                  />
                  {errors.cedula && (
                    <p
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-danger"
                    >
                      <AlertCircle size={12} aria-hidden="true" />
                      {errors.cedula}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="adm-nombres" required className="mb-1">
                    Nombres
                  </Label>
                  <Input
                    id="adm-nombres"
                    value={form.nombres}
                    error={Boolean(errors.nombres)}
                    onChange={(e) => updateField('nombres', e.target.value)}
                    placeholder="Ej. Mariana Alejandra"
                  />
                  {errors.nombres && (
                    <p
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-danger"
                    >
                      <AlertCircle size={12} aria-hidden="true" />
                      {errors.nombres}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="adm-apellidos" required className="mb-1">
                    Apellidos
                  </Label>
                  <Input
                    id="adm-apellidos"
                    value={form.apellidos}
                    error={Boolean(errors.apellidos)}
                    onChange={(e) => updateField('apellidos', e.target.value)}
                    placeholder="Ej. Rivas Chacón"
                  />
                  {errors.apellidos && (
                    <p
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-danger"
                    >
                      <AlertCircle size={12} aria-hidden="true" />
                      {errors.apellidos}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <Label htmlFor="adm-telefono" className="mb-1">
                    Teléfono
                  </Label>
                  <Input
                    id="adm-telefono"
                    value={form.telefono}
                    onChange={(e) => updateField('telefono', e.target.value)}
                    placeholder="Ej. 0414-7321840"
                    className="font-mono tabular-nums"
                  />
                </div>

                <div>
                  <Label htmlFor="adm-correo" className="mb-1">
                    Correo electrónico
                  </Label>
                  <Input
                    id="adm-correo"
                    type="email"
                    value={form.correo}
                    error={Boolean(errors.correo)}
                    onChange={(e) => updateField('correo', e.target.value)}
                    placeholder="correo@ejemplo.com"
                  />
                  {errors.correo && (
                    <p
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-danger"
                    >
                      <AlertCircle size={12} aria-hidden="true" />
                      {errors.correo}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            {/* Bloque 2: Procedencia del título */}
            <fieldset className="space-y-3 border-t border-edge pt-4">
              <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Formación Previa y Procedencia
              </legend>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <Label htmlFor="adm-origen" required className="mb-1">
                    Procedencia del título
                  </Label>
                  <select
                    id="adm-origen"
                    value={form.origenTitulo}
                    onChange={(e) =>
                      updateField('origenTitulo', e.target.value)
                    }
                    className={selectClasses}
                  >
                    {ORIGENES_TITULO.map((origen) => (
                      <option key={origen} value={origen}>
                        {origen === 'UNEFA'
                          ? 'Egresado UNEFA'
                          : origen === 'Extranjero'
                            ? 'Universidad Extranjera'
                            : 'Otra Universidad Nacional'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="adm-titulo" required className="mb-1">
                    Título de pregrado
                  </Label>
                  <Input
                    id="adm-titulo"
                    value={form.tituloPregrado}
                    error={Boolean(errors.tituloPregrado)}
                    onChange={(e) =>
                      updateField('tituloPregrado', e.target.value)
                    }
                    placeholder="Ej. Abogado / Ingeniero"
                  />
                  {errors.tituloPregrado && (
                    <p
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-danger"
                    >
                      <AlertCircle size={12} aria-hidden="true" />
                      {errors.tituloPregrado}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="adm-universidad" required className="mb-1">
                    Universidad de origen
                  </Label>
                  <Input
                    id="adm-universidad"
                    value={form.universidadOrigen}
                    error={Boolean(errors.universidadOrigen)}
                    onChange={(e) =>
                      updateField('universidadOrigen', e.target.value)
                    }
                    placeholder="Ej. ULA / UNEFA"
                  />
                  {errors.universidadOrigen && (
                    <p
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-danger"
                    >
                      <AlertCircle size={12} aria-hidden="true" />
                      {errors.universidadOrigen}
                    </p>
                  )}
                </div>
              </div>

              {form.origenTitulo === 'Extranjero' && (
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={form.esExtranjeroResidente}
                    onChange={(e) =>
                      updateField('esExtranjeroResidente', e.target.checked)
                    }
                    className="h-4 w-4 rounded-[var(--radius-xs)] border-edge-strong accent-accent"
                  />
                  <span>
                    Aspirante extranjero residente (requiere documento de
                    estadía legal o convenio)
                  </span>
                </label>
              )}
            </fieldset>

            {/* Bloque 3: Programa, evaluación e idioma */}
            <fieldset className="space-y-3 border-t border-edge pt-4">
              <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Postulación y Evaluación
              </legend>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                <div className="sm:col-span-6">
                  <Label htmlFor="adm-programa" required className="mb-1">
                    Programa de Postgrado
                  </Label>
                  <select
                    id="adm-programa"
                    value={form.programa}
                    onChange={(e) => updateField('programa', e.target.value)}
                    className={selectClasses}
                  >
                    {NOMBRES_PROGRAMAS.map((prog) => (
                      <option key={prog} value={prog}>
                        {prog}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <Label htmlFor="adm-cohorte" className="mb-1">
                    Cohorte
                  </Label>
                  <select
                    id="adm-cohorte"
                    value={form.cohorte}
                    onChange={(e) => updateField('cohorte', e.target.value)}
                    className={selectClasses}
                  >
                    {COHORTES_DISPONIBLES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <Label htmlFor="adm-periodo" className="mb-1">
                    Período ingreso
                  </Label>
                  <select
                    id="adm-periodo"
                    value={form.periodoIngreso}
                    onChange={(e) =>
                      updateField('periodoIngreso', e.target.value)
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
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                <div>
                  <Label htmlFor="adm-estado" className="mb-1">
                    Estado de admisión
                  </Label>
                  <select
                    id="adm-estado"
                    value={form.estadoAdmision}
                    onChange={(e) =>
                      updateField('estadoAdmision', e.target.value)
                    }
                    className={selectClasses}
                  >
                    {ESTADOS_ADMISION.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="adm-entrevista" className="mb-1">
                    Fecha entrevista
                  </Label>
                  <Input
                    id="adm-entrevista"
                    type="date"
                    value={form.fechaEntrevista}
                    onChange={(e) =>
                      updateField('fechaEntrevista', e.target.value)
                    }
                    className="tabular-nums"
                  />
                </div>

                <div>
                  <Label htmlFor="adm-baremo" className="mb-1">
                    Puntaje baremo (0–100)
                  </Label>
                  <Input
                    id="adm-baremo"
                    type="number"
                    min={0}
                    max={100}
                    placeholder="—"
                    error={Boolean(errors.puntajeBaremo)}
                    value={form.puntajeBaremo}
                    onChange={(e) =>
                      updateField('puntajeBaremo', e.target.value)
                    }
                    className="tabular-nums"
                  />
                  {errors.puntajeBaremo && (
                    <p
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-danger"
                    >
                      <AlertCircle size={12} aria-hidden="true" />
                      {errors.puntajeBaremo}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="adm-idioma" className="mb-1">
                    Idioma Instrumental
                  </Label>
                  <select
                    id="adm-idioma"
                    value={form.idiomaEstado}
                    onChange={(e) =>
                      updateField('idiomaEstado', e.target.value)
                    }
                    className={selectClasses}
                  >
                    {ESTADOS_IDIOMA_INSTRUMENTAL.map((st) => (
                      <option key={st} value={st}>
                        {st === 'Aprobado (Certificado 80h)'
                          ? 'Certificado (≥ 80 h)'
                          : st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {form.idiomaEstado === 'Aprobado (Suficiencia)' && (
                <div className="max-w-[200px]">
                  <Label htmlFor="adm-idioma-nota" className="mb-1">
                    Nota prueba suficiencia
                  </Label>
                  <Input
                    id="adm-idioma-nota"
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
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <Label htmlFor="adm-linea" className="mb-1">
                    Línea de investigación
                  </Label>
                  <select
                    id="adm-linea"
                    value={form.lineaInvestigacion}
                    onChange={(e) =>
                      updateField('lineaInvestigacion', e.target.value)
                    }
                    className={selectClasses}
                  >
                    {programaCfg.lineasInvestigacion.map((linea) => (
                      <option key={linea} value={linea}>
                        {linea}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="adm-propuesta" className="mb-1">
                    Título tentativo de propuesta
                  </Label>
                  <Input
                    id="adm-propuesta"
                    value={form.tituloTentativo}
                    onChange={(e) =>
                      updateField('tituloTentativo', e.target.value)
                    }
                    placeholder="Tema a discutir en entrevista con el Comité"
                  />
                </div>
              </div>
            </fieldset>

            {/* Bloque 4: Recaudos dinámicos según procedencia */}
            <fieldset className="space-y-2.5 border-t border-edge pt-4">
              <div className="flex items-center justify-between gap-2">
                <legend className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                  Recaudos Exigidos ({recaudosCompletados}/
                  {recaudosRequeridos.length})
                </legend>
                <button
                  type="button"
                  onClick={toggleAllRecaudos}
                  className="text-xs font-medium text-accent hover:text-accent-hover"
                >
                  {recaudosCompletados === recaudosRequeridos.length
                    ? 'Desmarcar todos'
                    : 'Marcar todos'}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {recaudosRequeridos.map((item) => {
                  const checked = Boolean(form.recaudos[item.key])
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleRecaudo(item.key)}
                      className={cn(
                        'flex items-start gap-2.5 rounded-[var(--radius-md)] border px-3 py-2 text-left text-xs transition-colors duration-150',
                        checked
                          ? 'border-success-border bg-success-bg/60 text-ink'
                          : 'border-edge bg-surface hover:bg-surface-subtle/60 text-ink-secondary',
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border',
                          checked
                            ? 'border-success bg-success text-on-brand'
                            : 'border-edge-strong bg-surface',
                        )}
                      >
                        {checked && <Check size={11} strokeWidth={2.5} />}
                      </span>
                      <span className="leading-snug">{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            {/* Observaciones */}
            <div className="border-t border-edge pt-4">
              <Label htmlFor="adm-obs" className="mb-1">
                Observaciones del expediente
              </Label>
              <textarea
                id="adm-obs"
                rows={2}
                value={form.observaciones}
                onChange={(e) => updateField('observaciones', e.target.value)}
                placeholder="Notas sobre recaudos pendientes, entrevista o acuerdos del Comité..."
                className="w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 py-2 text-sm text-ink shadow-xs transition-colors duration-150 placeholder:text-ink-muted focus-visible:border-accent"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-edge bg-surface-subtle/40 px-6 py-3.5">
            <Button variant="secondary" size="md" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary" size="md">
              {isEditing ? 'Guardar Cambios' : 'Registrar Aspirante'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
