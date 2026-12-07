import { getTodayIsoDate } from '../../../utils/fileDownload'
import {
  CATEGORIAS_ACTIVIDAD,
  ORIGENES_COMPROMISO,
  PERIODOS_PLANIFICACION,
  PROGRAMAS_PLANIFICACION,
  RESPONSABLES_SUGERIDOS,
} from '../constants/planificacionConstants'

export function buildActividadFormState(actividad, defaultPrograma = '') {
  if (!actividad) {
    const today = getTodayIsoDate()
    return {
      titulo: '',
      categoria: CATEGORIAS_ACTIVIDAD[0],
      programa: PROGRAMAS_PLANIFICACION.includes(defaultPrograma)
        ? defaultPrograma
        : PROGRAMAS_PLANIFICACION[0],
      periodo: PERIODOS_PLANIFICACION[0],
      fechaInicio: today,
      fechaFin: today,
      hora: '09:00',
      responsable: RESPONSABLES_SUGERIDOS[0],
      responsableCargo: '',
      responsableFotoUrl: '',
      lugar: '',
      estado: 'Programada',
      descripcion: '',
      evidencia: '',
    }
  }
  return {
    titulo: actividad.titulo,
    categoria: actividad.categoria,
    programa: actividad.programa,
    periodo: actividad.periodo,
    fechaInicio: actividad.fechaInicio,
    fechaFin: actividad.fechaFin || actividad.fechaInicio,
    hora: actividad.hora,
    responsable: actividad.responsable,
    responsableCargo: actividad.responsableCargo ?? '',
    responsableFotoUrl: actividad.responsableFotoUrl ?? '',
    lugar: actividad.lugar,
    estado: actividad.estado,
    descripcion: actividad.descripcion,
    evidencia: actividad.evidencia,
  }
}

export function validateActividadForm(form) {
  const errors = {}
  if (!form.titulo.trim()) {
    errors.titulo = 'Ingresa el título de la actividad.'
  }
  if (!form.fechaInicio) {
    errors.fechaInicio = 'Selecciona la fecha de inicio.'
  }
  if (form.fechaFin && form.fechaInicio && form.fechaFin < form.fechaInicio) {
    errors.fechaFin = 'La fecha de cierre no puede ser anterior al inicio.'
  }
  if (!form.responsable.trim()) {
    errors.responsable = 'Indica el responsable de la actividad.'
  }
  return errors
}

export function buildCompromisoFormState(compromiso, defaultPrograma = '') {
  if (!compromiso) {
    return {
      titulo: '',
      origen: ORIGENES_COMPROMISO[0],
      programa: PROGRAMAS_PLANIFICACION.includes(defaultPrograma)
        ? defaultPrograma
        : PROGRAMAS_PLANIFICACION[0],
      responsable: RESPONSABLES_SUGERIDOS[0],
      responsableCargo: '',
      responsableFotoUrl: '',
      fechaPrevista: getTodayIsoDate(),
      fechaCumplimiento: '',
      estado: 'Pendiente',
      descripcion: '',
      evidencia: '',
    }
  }
  return {
    titulo: compromiso.titulo,
    origen: compromiso.origen,
    programa: compromiso.programa,
    responsable: compromiso.responsable,
    responsableCargo: compromiso.responsableCargo ?? '',
    responsableFotoUrl: compromiso.responsableFotoUrl ?? '',
    fechaPrevista: compromiso.fechaPrevista,
    fechaCumplimiento: compromiso.fechaCumplimiento ?? '',
    estado: compromiso.estado,
    descripcion: compromiso.descripcion,
    evidencia: compromiso.evidencia,
  }
}

export function validateCompromisoForm(form) {
  const errors = {}
  if (!form.titulo.trim()) {
    errors.titulo = 'Ingresa el título del compromiso o acuerdo.'
  }
  if (!form.responsable.trim()) {
    errors.responsable = 'Asigna una persona responsable.'
  }
  if (!form.fechaPrevista) {
    errors.fechaPrevista = 'Indica la fecha prevista de cumplimiento.'
  }
  if (form.estado === 'Cumplido' && !form.evidencia.trim()) {
    errors.evidencia =
      'Registra la evidencia documental o referencia de cierre al marcar como cumplido.'
  }
  return errors
}
