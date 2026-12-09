import {
  formatCedulaConPuntos,
  normalizeCedulaDigits,
  parseVenezuelanCedula,
} from '../../../utils/personFormatters'

export function buildProgramaFormState(programa) {
  if (!programa) {
    return {
      codigo: '',
      nombre: '',
      nivel: 'Maestría',
      coordinador: '',
      coordinadorFotoUrl: '',
      vigenciaInicio: '',
      vigenciaFin: '',
      versionPlan: 'Plan 2026-A',
      ucMinimas: '24',
      permanenciaMaxAnios: '4',
      estado: 'Activo',
      observaciones: '',
    }
  }

  return {
    codigo: programa.codigo ?? '',
    nombre: programa.nombre ?? '',
    nivel: programa.nivel ?? 'Maestría',
    coordinador: programa.coordinador ?? '',
    coordinadorFotoUrl: programa.coordinadorFotoUrl ?? '',
    vigenciaInicio: programa.vigenciaInicio ?? '',
    vigenciaFin: programa.vigenciaFin ?? '',
    versionPlan: programa.versionPlan ?? '',
    ucMinimas: String(programa.ucMinimas ?? 24),
    permanenciaMaxAnios: String(programa.permanenciaMaxAnios ?? 4),
    estado: programa.estado ?? 'Activo',
    observaciones: programa.observaciones ?? '',
  }
}

export function validateProgramaForm(form, existingProgramas = [], editingId = null) {
  const errors = {}
  const codigo = form.codigo.trim().toUpperCase()

  if (!codigo || codigo.length < 2) {
    errors.codigo = 'Ingresa un código oficial válido (mínimo 2 caracteres).'
  } else {
    const duplicated = existingProgramas.some(
      (item) => item.codigo.toUpperCase() === codigo && item.id !== editingId,
    )
    if (duplicated) {
      errors.codigo = 'Ya existe un programa registrado con este código.'
    }
  }

  if (!form.nombre.trim()) {
    errors.nombre = 'El nombre oficial del programa es obligatorio.'
  }

  if (!form.coordinador.trim()) {
    errors.coordinador = 'Indica el coordinador designado.'
  }

  if (!form.versionPlan.trim()) {
    errors.versionPlan = 'Especifica la versión del plan de estudios.'
  }

  const uc = Number(form.ucMinimas)
  if (!Number.isFinite(uc) || uc < 6 || uc > 120) {
    errors.ucMinimas = 'Ingresa un valor válido entre 6 y 120 unidades de crédito.'
  }

  const permanencia = Number(form.permanenciaMaxAnios)
  if (!Number.isFinite(permanencia) || permanencia < 1 || permanencia > 10) {
    errors.permanenciaMaxAnios = 'Ingresa un plazo válido entre 1 y 10 años.'
  }

  if (
    form.vigenciaInicio &&
    form.vigenciaFin &&
    form.vigenciaFin < form.vigenciaInicio
  ) {
    errors.vigenciaFin =
      'La fecha de fin de vigencia no puede ser anterior al inicio.'
  }

  return errors
}

export function buildPeriodoFormState(periodo) {
  if (!periodo) {
    return {
      codigo: '',
      nombre: '',
      cohorte: '',
      fechaInicio: '',
      fechaFin: '',
      calendarioAprobado: false,
      estado: 'Planificado',
      observaciones: '',
    }
  }

  return {
    codigo: periodo.codigo ?? '',
    nombre: periodo.nombre ?? '',
    cohorte: periodo.cohorte ?? '',
    fechaInicio: periodo.fechaInicio ?? '',
    fechaFin: periodo.fechaFin ?? '',
    calendarioAprobado: Boolean(periodo.calendarioAprobado),
    estado: periodo.estado ?? 'Planificado',
    observaciones: periodo.observaciones ?? '',
  }
}

export function validatePeriodoForm(form, existingPeriodos = [], editingId = null) {
  const errors = {}
  const codigo = form.codigo.trim()

  if (!codigo) {
    errors.codigo = 'Ingresa el código del período (por ejemplo, 2027-2).'
  } else {
    const duplicated = existingPeriodos.some(
      (item) =>
        item.codigo.toLowerCase() === codigo.toLowerCase() &&
        item.id !== editingId,
    )
    if (duplicated) {
      errors.codigo = 'Ya existe un período con ese código.'
    }
  }

  if (!form.nombre.trim()) {
    errors.nombre = 'El nombre descriptivo del período es obligatorio.'
  }

  if (!form.cohorte.trim()) {
    errors.cohorte = 'Indica la cohorte asociada.'
  }

  if (!form.fechaInicio) {
    errors.fechaInicio = 'Selecciona la fecha de inicio.'
  }

  if (!form.fechaFin) {
    errors.fechaFin = 'Selecciona la fecha de cierre.'
  } else if (form.fechaInicio && form.fechaFin < form.fechaInicio) {
    errors.fechaFin = 'La fecha de cierre debe ser posterior a la de inicio.'
  }

  return errors
}

export function buildUsuarioFormState(usuario, defaultPrograma = 'DIE') {
  if (!usuario) {
    return {
      usuario: '',
      nacionalidad: 'V-',
      cedulaNumero: '',
      nombres: '',
      apellidos: '',
      fotoUrl: '',
      cargo: '',
      correo: '',
      rol: 'COORDINADOR_PROGRAMA',
      programaAsignado: defaultPrograma,
      contrasena: '',
      activo: true,
    }
  }

  const parsed = parseVenezuelanCedula(usuario.cedula)
  return {
    usuario: usuario.usuario ?? '',
    nacionalidad: parsed.nacionalidad,
    cedulaNumero: parsed.numero,
    nombres: usuario.nombres ?? '',
    apellidos: usuario.apellidos ?? '',
    fotoUrl: usuario.fotoUrl ?? '',
    cargo: usuario.cargo ?? '',
    correo: usuario.correo ?? '',
    rol: usuario.rol ?? 'COORDINADOR_PROGRAMA',
    programaAsignado: usuario.programaAsignado ?? defaultPrograma,
    contrasena: '',
    activo: usuario.activo !== false,
  }
}

export function validateUsuarioForm(form, existingUsuarios = [], editingId = null) {
  const errors = {}
  const username = form.usuario.trim().toLowerCase()
  const digits = normalizeCedulaDigits(form.cedulaNumero)

  if (!username || !/^[a-z0-9._-]{3,32}$/.test(username)) {
    errors.usuario =
      'Usa entre 3 y 32 caracteres (letras, números, punto o guion).'
  } else {
    const duplicated = existingUsuarios.some(
      (item) => item.usuario.toLowerCase() === username && item.id !== editingId,
    )
    if (duplicated) {
      errors.usuario = 'Este nombre de usuario ya está registrado.'
    }
  }

  if (digits.length < 6 || digits.length > 9) {
    errors.cedulaNumero = 'Ingresa una cédula válida de 6 a 9 dígitos.'
  }

  if (!form.nombres.trim()) {
    errors.nombres = 'Los nombres son obligatorios.'
  }

  if (!form.apellidos.trim()) {
    errors.apellidos = 'Los apellidos son obligatorios.'
  }

  if (!form.cargo.trim()) {
    errors.cargo = 'Especifica el cargo institucional.'
  }

  if (!form.correo.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim())) {
    errors.correo = 'Ingresa un correo electrónico institucional válido.'
  }

  if (form.contrasena && form.contrasena.trim().length < 6) {
    errors.contrasena = 'La contraseña debe tener al menos 6 caracteres.'
  }

  return errors
}

export function buildUsuarioPayload(form) {
  return {
    usuario: form.usuario.trim().toLowerCase(),
    cedula: formatCedulaConPuntos(form.nacionalidad, form.cedulaNumero),
    nombres: form.nombres.trim(),
    apellidos: form.apellidos.trim(),
    fotoUrl: String(form.fotoUrl ?? '').trim(),
    cargo: form.cargo.trim(),
    correo: form.correo.trim().toLowerCase(),
    rol: form.rol,
    programaAsignado:
      form.rol === 'COORDINADOR_PROGRAMA'
        ? form.programaAsignado
        : 'Todos los programas',
    nucleo: 'Núcleo Táchira',
    activo: Boolean(form.activo),
  }
}
