import { useEffect, useId, useRef, useState } from 'react'
import { AlertCircle, Check, X } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Label } from '../../components/ui/Label'
import { cn } from '../../utils/cn'
import {
  CODIGOS_AREA_VENEZUELA,
  CONDICIONES_VINCULACION,
  GRADOS_ACADEMICOS,
  LINEAS_INVESTIGACION_UNEFA,
  PROCEDENCIAS,
  PROGRAMAS_POSTGRADO,
  RECAUDOS_EXTERNOS,
  ROLES_ACADEMICOS,
} from './usePersonalAcademico'

const EMPTY_RECAUDOS = {
  fondoNegroTitulo: false,
  sintesisCurricular: false,
  copiaCedula: false,
  declaracionNoParentesco: false,
}

function parseCedula(cedulaRaw) {
  const match = /^([VEve])-?(\d[\d.]*)$/.exec(String(cedulaRaw ?? '').trim())
  if (match) {
    const nac = `${match[1].toUpperCase()}-`
    const num = match[2].replace(/\D/g, '')
    return {
      nacionalidad: nac === 'E-' ? 'E-' : 'V-',
      numero: num,
    }
  }
  return {
    nacionalidad: 'V-',
    numero: String(cedulaRaw ?? '').replace(/\D/g, ''),
  }
}

function formatCedulaConPuntos(nacionalidad, numeroDigits) {
  const cleanDigits = String(numeroDigits ?? '').replace(/\D/g, '')
  if (!cleanDigits) return ''
  const formattedNum = cleanDigits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `${nacionalidad}${formattedNum}`
}

function parseTelefono(telefonoRaw) {
  const clean = String(telefonoRaw ?? '')
    .replace(/^\+58\s*/, '0')
    .trim()

  const match = /^(0412|0414|0424|0416|0426|0276)-?(\d{0,7})$/.exec(clean)
  if (match) {
    return {
      codigo: match[1],
      numero: match[2],
    }
  }

  const justDigits = clean.replace(/\D/g, '')
  for (const cod of CODIGOS_AREA_VENEZUELA) {
    if (justDigits.startsWith(cod)) {
      return {
        codigo: cod,
        numero: justDigits.slice(cod.length, cod.length + 7),
      }
    }
  }

  return {
    codigo: '0414',
    numero: justDigits.slice(0, 7),
  }
}

function buildInitialFormState(initialData) {
  const cedulaParsed = parseCedula(initialData?.cedula)
  const telefonoParsed = parseTelefono(initialData?.telefono)

  if (!initialData) {
    return {
      cedulaNac: 'V-',
      cedulaNum: '',
      nombres: '',
      apellidos: '',
      telefonoCod: '0414',
      telefonoNum: '',
      correo: '',
      gradoAcademico: 'Doctorado',
      tituloProfesional: '',
      procedencia: 'Interno',
      institucionOrigen: '',
      recaudosExterno: { ...EMPTY_RECAUDOS },
      condicion: 'Ordinario',
      disponible: true,
      programas: [],
      roles: [],
      lineasInvestigacion: [],
    }
  }

  return {
    cedulaNac: cedulaParsed.nacionalidad,
    cedulaNum: cedulaParsed.numero,
    nombres: initialData.nombres ?? '',
    apellidos: initialData.apellidos ?? '',
    telefonoCod: telefonoParsed.codigo,
    telefonoNum: telefonoParsed.numero,
    correo: initialData.correo ?? '',
    gradoAcademico: initialData.gradoAcademico ?? 'Doctorado',
    tituloProfesional: initialData.tituloProfesional ?? '',
    procedencia: initialData.procedencia ?? 'Interno',
    institucionOrigen: initialData.institucionOrigen ?? '',
    recaudosExterno: {
      ...EMPTY_RECAUDOS,
      ...(initialData.recaudosExterno ?? {}),
    },
    condicion: initialData.condicion ?? 'Ordinario',
    disponible: Boolean(initialData.disponible),
    programas: Array.isArray(initialData.programas)
      ? [...initialData.programas]
      : [],
    roles: Array.isArray(initialData.roles) ? [...initialData.roles] : [],
    lineasInvestigacion: Array.isArray(initialData.lineasInvestigacion)
      ? [...initialData.lineasInvestigacion]
      : [],
  }
}

function normalizeCedulaDigits(value) {
  return String(value ?? '').replace(/\D/g, '')
}

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p
      id={id}
      role="alert"
      className="mt-1 flex items-center gap-1.5 text-xs text-danger"
    >
      <AlertCircle
        size={13}
        strokeWidth={1.75}
        aria-hidden="true"
        className="shrink-0"
      />
      <span>{message}</span>
    </p>
  )
}

function PersonalFormContent({ initialData, existingRecords, onClose, onSave }) {
  const isEditMode = Boolean(initialData?.id)
  const titleId = useId()
  const formBodyRef = useRef(null)
  const closeButtonRef = useRef(null)

  const [form, setForm] = useState(() => buildInitialFormState(initialData))
  const [errors, setErrors] = useState({})

  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  const clearError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const handleFieldChange = (field) => (event) => {
    const value = event.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    clearError(field)
  }

  const handleCedulaNumChange = (event) => {
    const digitsOnly = event.target.value.replace(/\D/g, '').slice(0, 8)
    setForm((prev) => ({ ...prev, cedulaNum: digitsOnly }))
    clearError('cedula')
  }

  const handleTelefonoNumChange = (event) => {
    const digitsOnly = event.target.value.replace(/\D/g, '').slice(0, 7)
    setForm((prev) => ({ ...prev, telefonoNum: digitsOnly }))
    clearError('telefono')
  }

  const handleProcedenciaChange = (value) => {
    setForm((prev) => ({
      ...prev,
      procedencia: value,
      condicion:
        value === 'Externo' && prev.condicion === 'Ordinario'
          ? 'Invitado'
          : prev.condicion,
    }))
    clearError('procedencia')
    clearError('institucionOrigen')
    clearError('recaudosExterno')
  }

  const handleRecaudoToggle = (key) => {
    setForm((prev) => ({
      ...prev,
      recaudosExterno: {
        ...prev.recaudosExterno,
        [key]: !prev.recaudosExterno[key],
      },
    }))
    clearError('recaudosExterno')
  }

  const handleArrayToggle = (field, value) => {
    setForm((prev) => {
      const exists = prev[field].includes(value)
      const nextValues = exists
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value]
      return { ...prev, [field]: nextValues }
    })
    clearError(field)
  }

  const validateAndSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}

    // Cédula compuesta
    const cedulaDigits = form.cedulaNum.trim()
    if (!cedulaDigits) {
      nextErrors.cedula = 'Ingrese los dígitos de la cédula de identidad.'
    } else if (cedulaDigits.length < 5 || cedulaDigits.length > 8) {
      nextErrors.cedula = 'La cédula debe contener entre 5 y 8 dígitos.'
    } else {
      const duplicate = existingRecords?.some(
        (item) =>
          item.id !== initialData?.id &&
          normalizeCedulaDigits(item.cedula) === cedulaDigits &&
          item.cedula.startsWith(form.cedulaNac),
      )
      if (duplicate) {
        nextErrors.cedula =
          'Ya existe un registro con esta cédula en el directorio.'
      }
    }

    // Teléfono compuesto
    const telefonoDigits = form.telefonoNum.trim()
    if (!telefonoDigits) {
      nextErrors.telefono = 'Ingrese los 7 dígitos del número de teléfono.'
    } else if (telefonoDigits.length !== 7) {
      nextErrors.telefono = 'El número de teléfono debe tener exactamente 7 dígitos.'
    }

    if (!form.nombres.trim()) {
      nextErrors.nombres = 'Ingrese los nombres.'
    }
    if (!form.apellidos.trim()) {
      nextErrors.apellidos = 'Ingrese los apellidos.'
    }
    if (!form.correo.trim()) {
      nextErrors.correo = 'Ingrese el correo electrónico.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim())) {
      nextErrors.correo = 'Ingrese un correo electrónico válido.'
    }

    if (!form.tituloProfesional.trim()) {
      nextErrors.tituloProfesional = 'Ingrese el título profesional obtenido.'
    }

    if (form.procedencia === 'Externo') {
      if (!form.institucionOrigen.trim()) {
        nextErrors.institucionOrigen =
          'Indique la institución de origen del personal externo.'
      }
      const allRecaudosChecked = RECAUDOS_EXTERNOS.every((item) =>
        Boolean(form.recaudosExterno[item.key]),
      )
      if (!allRecaudosChecked) {
        nextErrors.recaudosExterno =
          'Debe verificar todos los recaudos obligatorios para personal externo.'
      }
    }

    if (form.programas.length === 0) {
      nextErrors.programas =
        'Seleccione al menos un programa de postgrado adscrito.'
    }

    if (form.roles.length === 0) {
      nextErrors.roles = 'Seleccione al menos un rol académico habilitado.'
    }

    if (form.lineasInvestigacion.length === 0) {
      nextErrors.lineasInvestigacion =
        'Seleccione al menos una línea oficial de investigación.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      const firstErrorField = Object.keys(nextErrors)[0]
      const target = formBodyRef.current?.querySelector(
        `[data-field="${firstErrorField}"]`,
      )
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      target?.focus?.()
      return
    }

    const formattedCedula = formatCedulaConPuntos(
      form.cedulaNac,
      form.cedulaNum,
    )
    const formattedTelefono = `${form.telefonoCod}-${form.telefonoNum}`

    onSave({
      cedula: formattedCedula,
      nombres: form.nombres.trim(),
      apellidos: form.apellidos.trim(),
      telefono: formattedTelefono,
      correo: form.correo.trim(),
      gradoAcademico: form.gradoAcademico,
      tituloProfesional: form.tituloProfesional.trim(),
      procedencia: form.procedencia,
      institucionOrigen:
        form.procedencia === 'Externo' ? form.institucionOrigen.trim() : '',
      recaudosExterno:
        form.procedencia === 'Externo'
          ? form.recaudosExterno
          : { ...EMPTY_RECAUDOS },
      condicion: form.condicion,
      disponible: form.disponible,
      programas: form.programas,
      roles: form.roles,
      lineasInvestigacion: form.lineasInvestigacion,
    })
  }

  return (
    <div className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[var(--radius-xl)] border border-edge bg-surface shadow-lg">
      {/* Encabezado del modal */}
      <div className="flex items-center justify-between gap-4 border-b border-edge px-6 py-4">
        <div>
          <h2
            id={titleId}
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {isEditMode
              ? 'Editar Personal Académico'
              : 'Registrar Personal Académico'}
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Registro institucional para docencia, tutorías, jurados y comités.
          </p>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-ink-secondary transition-colors duration-150 hover:bg-surface-subtle hover:text-ink"
        >
          <X size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {/* Cuerpo del formulario */}
      <form
        onSubmit={validateAndSubmit}
        noValidate
        className="flex min-h-0 flex-1 flex-col"
      >
        <div
          ref={formBodyRef}
          className="flex-1 space-y-5 overflow-y-auto px-6 py-5"
        >
          {/* Sección 1: Identificación y Contacto */}
          <section aria-labelledby="sec-identificacion">
            <div className="mb-3 flex items-center gap-2 border-b border-edge pb-1.5">
              <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-subtle font-mono text-[11px] font-semibold text-brand dark:text-accent">
                1
              </span>
              <h3
                id="sec-identificacion"
                className="text-xs font-semibold tracking-wider text-ink uppercase"
              >
                Identificación y Contacto
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {/* Cédula de Identidad (Input compuesto) */}
              <div>
                <Label htmlFor="pa-cedula-num" required className="mb-1">
                  Cédula de Identidad
                </Label>
                <div
                  data-field="cedula"
                  className={cn(
                    'flex h-10 w-full overflow-hidden rounded-[var(--radius-md)] border bg-surface shadow-xs transition-colors duration-150 focus-within:border-accent',
                    errors.cedula ? 'border-danger' : 'border-edge-strong',
                  )}
                >
                  <select
                    id="pa-cedula-nac"
                    aria-label="Nacionalidad de cédula"
                    value={form.cedulaNac}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        cedulaNac: e.target.value,
                      }))
                    }
                    className="h-full border-r border-edge-strong bg-surface-subtle px-2.5 font-mono text-sm font-semibold text-ink focus:outline-none"
                  >
                    <option value="V-">V-</option>
                    <option value="E-">E-</option>
                  </select>
                  <input
                    id="pa-cedula-num"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={form.cedulaNum}
                    onChange={handleCedulaNumChange}
                    placeholder="12345678"
                    maxLength={8}
                    aria-describedby={
                      errors.cedula ? 'err-cedula' : 'help-cedula'
                    }
                    className="h-full w-full bg-transparent px-3 font-mono text-sm text-ink tabular-nums placeholder:text-ink-muted focus:outline-none"
                  />
                </div>
                {!errors.cedula ? (
                  <p id="help-cedula" className="mt-1 text-[11px] text-ink-muted">
                    Solo dígitos numéricos (ej. 14892103)
                  </p>
                ) : (
                  <FieldError id="err-cedula" message={errors.cedula} />
                )}
              </div>

              {/* Teléfono de Contacto (Input compuesto sin +58) */}
              <div>
                <Label htmlFor="pa-telefono-num" required className="mb-1">
                  Teléfono de Contacto
                </Label>
                <div
                  data-field="telefono"
                  className={cn(
                    'flex h-10 w-full overflow-hidden rounded-[var(--radius-md)] border bg-surface shadow-xs transition-colors duration-150 focus-within:border-accent',
                    errors.telefono ? 'border-danger' : 'border-edge-strong',
                  )}
                >
                  <select
                    id="pa-telefono-cod"
                    aria-label="Código de área o telefonía"
                    value={form.telefonoCod}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        telefonoCod: e.target.value,
                      }))
                    }
                    className="h-full border-r border-edge-strong bg-surface-subtle px-2.5 font-mono text-sm font-semibold text-ink focus:outline-none"
                  >
                    {CODIGOS_AREA_VENEZUELA.map((cod) => (
                      <option key={cod} value={cod}>
                        {cod}
                      </option>
                    ))}
                  </select>
                  <input
                    id="pa-telefono-num"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={form.telefonoNum}
                    onChange={handleTelefonoNumChange}
                    placeholder="7674719"
                    maxLength={7}
                    aria-describedby={
                      errors.telefono ? 'err-telefono' : 'help-telefono'
                    }
                    className="h-full w-full bg-transparent px-3 font-mono text-sm text-ink tabular-nums placeholder:text-ink-muted focus:outline-none"
                  />
                </div>
                {!errors.telefono ? (
                  <p
                    id="help-telefono"
                    className="mt-1 text-[11px] text-ink-muted"
                  >
                    7 dígitos restantes (ej. 7674719)
                  </p>
                ) : (
                  <FieldError id="err-telefono" message={errors.telefono} />
                )}
              </div>

              <div>
                <Label htmlFor="pa-nombres" required className="mb-1">
                  Nombres
                </Label>
                <Input
                  id="pa-nombres"
                  data-field="nombres"
                  value={form.nombres}
                  onChange={handleFieldChange('nombres')}
                  error={Boolean(errors.nombres)}
                  placeholder="Ej. Julio César"
                />
                <FieldError id="err-nombres" message={errors.nombres} />
              </div>

              <div>
                <Label htmlFor="pa-apellidos" required className="mb-1">
                  Apellidos
                </Label>
                <Input
                  id="pa-apellidos"
                  data-field="apellidos"
                  value={form.apellidos}
                  onChange={handleFieldChange('apellidos')}
                  error={Boolean(errors.apellidos)}
                  placeholder="Ej. Méndez"
                />
                <FieldError id="err-apellidos" message={errors.apellidos} />
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="pa-correo" required className="mb-1">
                  Correo Electrónico
                </Label>
                <Input
                  id="pa-correo"
                  data-field="correo"
                  type="email"
                  value={form.correo}
                  onChange={handleFieldChange('correo')}
                  error={Boolean(errors.correo)}
                  placeholder="docente@unefa.edu.ve o correo personal"
                />
                <FieldError id="err-correo" message={errors.correo} />
              </div>
            </div>
          </section>

          {/* Sección 2: Perfil Académico y Vinculación */}
          <section aria-labelledby="sec-perfil">
            <div className="mb-3 flex items-center gap-2 border-b border-edge pb-1.5">
              <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-subtle font-mono text-[11px] font-semibold text-brand dark:text-accent">
                2
              </span>
              <h3
                id="sec-perfil"
                className="text-xs font-semibold tracking-wider text-ink uppercase"
              >
                Perfil Académico y Vinculación
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <Label htmlFor="pa-grado" required className="mb-1">
                  Grado Académico
                </Label>
                <select
                  id="pa-grado"
                  value={form.gradoAcademico}
                  onChange={handleFieldChange('gradoAcademico')}
                  className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
                >
                  {GRADOS_ACADEMICOS.map((grado) => (
                    <option key={grado} value={grado}>
                      {grado}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="pa-condicion" required className="mb-1">
                  Condición
                </Label>
                <select
                  id="pa-condicion"
                  value={form.condicion}
                  onChange={handleFieldChange('condicion')}
                  className="h-10 w-full rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm text-ink shadow-xs transition-colors duration-150 focus-visible:border-accent"
                >
                  {CONDICIONES_VINCULACION.map((condicion) => (
                    <option key={condicion} value={condicion}>
                      {condicion}
                    </option>
                  ))}
                </select>
              </div>

              {/* Título Profesional: texto libre */}
              <div className="sm:col-span-2">
                <Label htmlFor="pa-titulo" required className="mb-1">
                  Título Profesional
                </Label>
                <Input
                  id="pa-titulo"
                  data-field="tituloProfesional"
                  value={form.tituloProfesional}
                  onChange={handleFieldChange('tituloProfesional')}
                  error={Boolean(errors.tituloProfesional)}
                  placeholder="Ej. Doctor en Ciencias Gerenciales"
                />
                <FieldError
                  id="err-titulo"
                  message={errors.tituloProfesional}
                />
              </div>

              <div>
                <span className="mb-1 block text-sm font-medium text-ink">
                  Procedencia <span className="text-danger">*</span>
                </span>
                <div
                  role="radiogroup"
                  aria-label="Procedencia del personal académico"
                  className="grid grid-cols-2 gap-2"
                >
                  {PROCEDENCIAS.map((option) => {
                    const selected = form.procedencia === option
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => handleProcedenciaChange(option)}
                        className={cn(
                          'flex h-10 items-center justify-center rounded-[var(--radius-md)] border px-3 text-sm font-medium transition-colors duration-150',
                          selected
                            ? 'border-accent bg-accent-subtle font-semibold text-accent'
                            : 'border-edge-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink',
                        )}
                      >
                        <span>{option}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex items-end">
                <label className="flex h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-md)] border border-edge-strong bg-surface px-3 text-sm transition-colors duration-150 hover:bg-surface-subtle">
                  <span className="font-medium text-ink">
                    Disponible para asignaciones
                  </span>
                  <input
                    type="checkbox"
                    checked={form.disponible}
                    onChange={(event) =>
                      setForm((prev) => ({
                        ...prev,
                        disponible: event.target.checked,
                      }))
                    }
                    className="h-4 w-4 rounded border-edge-strong accent-accent"
                  />
                </label>
              </div>
            </div>

            {/* Bloque condicional para Personal Externo */}
            {form.procedencia === 'Externo' && (
              <div className="mt-3.5 space-y-3 rounded-[var(--radius-lg)] border border-edge bg-surface-subtle/60 p-3.5">
                <div>
                  <Label
                    htmlFor="pa-institucion"
                    required
                    className="mb-1"
                  >
                    Institución de Origen
                  </Label>
                  <Input
                    id="pa-institucion"
                    data-field="institucionOrigen"
                    value={form.institucionOrigen}
                    onChange={handleFieldChange('institucionOrigen')}
                    error={Boolean(errors.institucionOrigen)}
                    placeholder="Ej. Universidad Nacional Experimental del Táchira (UNET)"
                  />
                  <FieldError
                    id="err-institucion"
                    message={errors.institucionOrigen}
                  />
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                    Recaudos Obligatorios del Personal Externo{' '}
                    <span className="text-danger">*</span>
                  </p>
                  <div
                    data-field="recaudosExterno"
                    tabIndex={-1}
                    className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                  >
                    {RECAUDOS_EXTERNOS.map((recaudo) => {
                      const checked = Boolean(
                        form.recaudosExterno[recaudo.key],
                      )
                      return (
                        <label
                          key={recaudo.key}
                          className={cn(
                            'flex cursor-pointer items-center gap-2.5 rounded-[var(--radius-md)] border px-3 py-2 text-xs transition-colors duration-150',
                            checked
                              ? 'border-edge-strong bg-surface font-medium text-ink'
                              : 'border-edge bg-surface text-ink-secondary hover:bg-surface-subtle',
                          )}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleRecaudoToggle(recaudo.key)}
                            className="h-3.5 w-3.5 rounded border-edge-strong accent-accent"
                          />
                          <span>{recaudo.label}</span>
                        </label>
                      )
                    })}
                  </div>
                  <FieldError
                    id="err-recaudos"
                    message={errors.recaudosExterno}
                  />
                </div>
              </div>
            )}
          </section>

          {/* Sección 3: Adscripción y Roles */}
          <section aria-labelledby="sec-adscripcion">
            <div className="mb-3 flex items-center gap-2 border-b border-edge pb-1.5">
              <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-subtle font-mono text-[11px] font-semibold text-brand dark:text-accent">
                3
              </span>
              <h3
                id="sec-adscripcion"
                className="text-xs font-semibold tracking-wider text-ink uppercase"
              >
                Adscripción y Roles
              </h3>
            </div>

            <div className="space-y-4">
              {/* Programas de Postgrado */}
              <div>
                <p className="mb-1.5 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                  Programas de Postgrado Adscritos{' '}
                  <span className="text-danger">*</span>
                </p>
                <div
                  data-field="programas"
                  tabIndex={-1}
                  className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                >
                  {PROGRAMAS_POSTGRADO.map((programa) => {
                    const selected = form.programas.includes(programa)
                    return (
                      <label
                        key={programa}
                        className={cn(
                          'flex cursor-pointer items-start gap-2.5 rounded-[var(--radius-md)] border px-3 py-2 text-xs transition-colors duration-150',
                          selected
                            ? 'border-accent bg-accent-subtle/60 font-medium text-ink'
                            : 'border-edge-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink',
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() =>
                            handleArrayToggle('programas', programa)
                          }
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-edge-strong accent-accent"
                        />
                        <span className="leading-snug">{programa}</span>
                      </label>
                    )
                  })}
                </div>
                <FieldError id="err-programas" message={errors.programas} />
              </div>

              {/* Roles */}
              <div>
                <p className="mb-1.5 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                  Roles Habilitados <span className="text-danger">*</span>
                </p>
                <div
                  data-field="roles"
                  tabIndex={-1}
                  className="flex flex-wrap gap-2"
                >
                  {ROLES_ACADEMICOS.map((rol) => {
                    const selected = form.roles.includes(rol)
                    return (
                      <button
                        key={rol}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => handleArrayToggle('roles', rol)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border px-3 py-1.5 text-xs font-medium transition-colors duration-150',
                          selected
                            ? 'border-accent bg-accent-subtle text-accent font-semibold'
                            : 'border-edge-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink',
                        )}
                      >
                        {selected && (
                          <Check
                            size={13}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        )}
                        <span>{rol}</span>
                      </button>
                    )
                  })}
                </div>
                <FieldError id="err-roles" message={errors.roles} />
              </div>

              {/* Líneas de Investigación oficiales de UNEFA Táchira */}
              <div>
                <p className="mb-1.5 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                  Líneas Oficiales de Investigación (UNEFA Táchira){' '}
                  <span className="text-danger">*</span>
                </p>
                <div
                  data-field="lineasInvestigacion"
                  tabIndex={-1}
                  className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                >
                  {LINEAS_INVESTIGACION_UNEFA.map((linea) => {
                    const selected = form.lineasInvestigacion.includes(linea)
                    return (
                      <label
                        key={linea}
                        className={cn(
                          'flex cursor-pointer items-start gap-2.5 rounded-[var(--radius-md)] border px-3 py-2 text-xs transition-colors duration-150',
                          selected
                            ? 'border-accent bg-accent-subtle/60 font-medium text-ink'
                            : 'border-edge-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink',
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() =>
                            handleArrayToggle('lineasInvestigacion', linea)
                          }
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-edge-strong accent-accent"
                        />
                        <span className="leading-snug">{linea}</span>
                      </label>
                    )
                  })}
                </div>
                <FieldError
                  id="err-lineas"
                  message={errors.lineasInvestigacion}
                />
              </div>
            </div>
          </section>
        </div>

        {/* Pie del modal */}
        <div className="flex items-center justify-end gap-3 border-t border-edge bg-surface-subtle/50 px-6 py-3.5">
          <Button type="button" variant="secondary" size="md" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" size="md">
            {isEditMode ? 'Guardar cambios' : 'Registrar personal'}
          </Button>
        </div>
      </form>
    </div>
  )
}

export function PersonalFormModal({
  isOpen,
  initialData = null,
  existingRecords = [],
  onClose,
  onSave,
}) {
  const dialogRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    previousFocusRef.current = document.activeElement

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={
        initialData
          ? 'Editar Personal Académico'
          : 'Registrar Personal Académico'
      }
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
      />
      <div ref={dialogRef} className="relative z-10 flex w-full justify-center">
        <PersonalFormContent
          key={initialData?.id ?? 'new'}
          initialData={initialData}
          existingRecords={existingRecords}
          onClose={onClose}
          onSave={onSave}
        />
      </div>
    </div>
  )
}
