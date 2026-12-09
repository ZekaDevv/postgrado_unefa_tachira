import {
  formatCedulaConPuntos,
  parseVenezuelanPhone,
} from '../../../utils/personFormatters'
import {
  COHORTES_DISPONIBLES,
  PERIODOS_ACADEMICOS,
  PROGRAMAS_POSTGRADO,
  RECAUDOS_ADMISION,
} from '../constants/participantesConstants'
import { getProgramaConfig } from './participantesSelectors'

export const CEDULA_PREFIJOS = ['V-', 'E-', 'P-']

export const TELEFONO_CODIGOS = [
  '0412',
  '0414',
  '0424',
  '0416',
  '0426',
  '0276',
  '0212',
  '0274',
  '0277',
]

export function parseAdmisionCedula(cedulaRaw) {
  const trimmed = String(cedulaRaw ?? '').trim()
  const match = /^([VEPvep])-?(.+)$/.exec(trimmed)
  if (match) {
    const prefijo = `${match[1].toUpperCase()}-`
    const rawNum = match[2].trim()
    const numero =
      prefijo === 'P-'
        ? rawNum.replace(/[^a-zA-Z0-9]/g, '').toUpperCase()
        : rawNum.replace(/\D/g, '')
    return { prefijo, numero }
  }
  return {
    prefijo: 'V-',
    numero: trimmed.replace(/\D/g, ''),
  }
}

export function formatAdmisionCedula(prefijo, numero) {
  const cleanPrefijo = CEDULA_PREFIJOS.includes(prefijo) ? prefijo : 'V-'
  if (cleanPrefijo === 'P-') {
    const clean = String(numero ?? '')
      .replace(/[^a-zA-Z0-9]/g, '')
      .toUpperCase()
    return clean ? `P-${clean}` : ''
  }
  return formatCedulaConPuntos(cleanPrefijo, numero)
}

export function createEmptyRecaudos() {
  return RECAUDOS_ADMISION.reduce((acc, item) => {
    acc[item.key] = false
    return acc
  }, {})
}

export function buildInitialAdmisionForm(
  participante,
  defaultProgramaNombre = '',
) {
  if (!participante) {
    const defaultPrograma =
      PROGRAMAS_POSTGRADO.find((p) => p.nombre === defaultProgramaNombre) ??
      PROGRAMAS_POSTGRADO[0]
    return {
      cedulaPrefijo: 'V-',
      cedulaNumero: '',
      nombres: '',
      apellidos: '',
      fotoUrl: '',
      telefonoCodigo: '0414',
      telefonoNumero: '',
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
  const cedulaParsed = parseAdmisionCedula(participante.cedula)
  const telefonoParsed = parseVenezuelanPhone(
    participante.telefono,
    TELEFONO_CODIGOS,
  )

  return {
    cedulaPrefijo: cedulaParsed.prefijo,
    cedulaNumero: cedulaParsed.numero,
    nombres: participante.nombres,
    apellidos: participante.apellidos,
    fotoUrl: participante.fotoUrl ?? '',
    telefonoCodigo: telefonoParsed.codigo,
    telefonoNumero: telefonoParsed.numero,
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

export function validateAdmisionForm(form) {
  const nextErrors = {}
  const cedulaVal = String(form.cedulaNumero ?? '').trim()
  if (!cedulaVal) {
    nextErrors.cedula = 'Ingresa el número de cédula de identidad.'
  } else if (
    form.cedulaPrefijo !== 'P-' &&
    (cedulaVal.length < 5 || cedulaVal.length > 8)
  ) {
    nextErrors.cedula = 'La cédula debe contener entre 5 y 8 dígitos.'
  } else if (form.cedulaPrefijo === 'P-' && cedulaVal.length < 5) {
    nextErrors.cedula = 'El número de pasaporte debe tener al menos 5 caracteres.'
  }

  const telDigits = String(form.telefonoNumero ?? '').trim()
  if (telDigits && telDigits.length !== 7) {
    nextErrors.telefono =
      'El número de teléfono debe contener exactamente 7 dígitos.'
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
  return nextErrors
}

export function buildAdmisionSavePayload(form, participante) {
  const esAdmitido = form.estadoAdmision === 'Admitido'
  const today = new Date().toISOString().slice(0, 10)
  const esSuficiencia = form.idiomaEstado === 'Aprobado (Suficiencia)'
  const telDigits = String(form.telefonoNumero ?? '').trim()

  return {
    cedula: formatAdmisionCedula(form.cedulaPrefijo, form.cedulaNumero),
    nombres: form.nombres.trim(),
    apellidos: form.apellidos.trim(),
    fotoUrl: String(form.fotoUrl ?? '').trim(),
    telefono: telDigits ? `${form.telefonoCodigo}-${telDigits}` : '',
    correo: form.correo.trim(),
    origenTitulo: form.origenTitulo,
    esExtranjeroResidente:
      form.origenTitulo === 'Extranjero' && Boolean(form.esExtranjeroResidente),
    tituloPregrado: form.tituloPregrado.trim(),
    universidadOrigen: form.universidadOrigen.trim(),
    programa: form.programa,
    cohorte: form.cohorte,
    periodoIngreso: form.periodoIngreso,
    fechaIngreso: esAdmitido
      ? participante?.fechaIngreso || today
      : (participante?.fechaIngreso ?? null),
    condicionAcademica: esAdmitido
      ? participante?.condicionAcademica &&
        participante.condicionAcademica !== 'Aspirante'
        ? participante.condicionAcademica
        : 'Activo'
      : (participante?.condicionAcademica ?? 'Aspirante'),
    periodoActual: esAdmitido
      ? participante?.periodoActual || form.periodoIngreso
      : (participante?.periodoActual ?? null),
    terminoActual: esAdmitido
      ? participante?.terminoActual || 1
      : (participante?.terminoActual ?? null),
    inscritoPeriodoActual: esAdmitido
      ? true
      : (participante?.inscritoPeriodoActual ?? false),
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
}
