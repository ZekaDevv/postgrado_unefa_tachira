import { useMemo } from 'react'
import {
  getApellidosYNombres,
  getNombreCompleto,
  usePersonalAcademico,
} from '../../personal-academico/hooks/usePersonalAcademico'

/**
 * Adaptador de solo lectura hacia Personal Académico.
 * Expone únicamente docentes con DTOs planos para la asignación de secciones.
 */
export function useDocentesCatalogo() {
  const { personal } = usePersonalAcademico()

  const docentes = useMemo(() => {
    return personal
      .filter((item) => Array.isArray(item.roles) && item.roles.includes('Docente'))
      .map((item) => ({
        id: item.id,
        cedula: item.cedula,
        nombres: item.nombres ?? '',
        apellidos: item.apellidos ?? '',
        nombreCompleto: getNombreCompleto(item),
        apellidosYNombres: getApellidosYNombres(item),
        gradoAcademico: item.gradoAcademico,
        tituloProfesional: item.tituloProfesional,
        disponible: Boolean(item.disponible),
        procedencia: item.procedencia,
        fotoUrl: item.fotoUrl ?? '',
        programas: Array.isArray(item.programas) ? [...item.programas] : [],
      }))
      .sort((a, b) => a.apellidosYNombres.localeCompare(b.apellidosYNombres, 'es'))
  }, [personal])

  const docentesById = useMemo(() => {
    const map = {}
    docentes.forEach((docente) => {
      map[docente.id] = docente
    })
    return map
  }, [docentes])

  return { docentes, docentesById }
}
