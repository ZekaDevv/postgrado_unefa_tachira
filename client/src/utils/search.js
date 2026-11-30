/**
 * Normaliza texto para búsquedas insensibles a mayúsculas y tildes.
 */
export function normalizeSearchText(value) {
  return String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

/**
 * Elimina puntos, guiones y espacios de una cédula para comparación flexible.
 */
export function stripCedulaFormatting(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

/**
 * Evalúa si un registro de persona coincide con un término de búsqueda libre
 * comparando nombres, apellidos, cédula (con o sin formato) y campos extra.
 */
export function matchesSearchQuery(searchQuery, person, extraFields = []) {
  const query = normalizeSearchText(searchQuery)
  if (!query) return true

  const plainCedulaQuery = stripCedulaFormatting(searchQuery)
  const nombreCompleto = normalizeSearchText(
    `${person?.nombres ?? ''} ${person?.apellidos ?? ''}`,
  )
  const apellidosNombres = normalizeSearchText(
    `${person?.apellidos ?? ''} ${person?.nombres ?? ''}`,
  )
  const cedulaNormalized = normalizeSearchText(person?.cedula)
  const cedulaPlain = stripCedulaFormatting(person?.cedula)

  if (
    nombreCompleto.includes(query) ||
    apellidosNombres.includes(query) ||
    cedulaNormalized.includes(query) ||
    (plainCedulaQuery !== '' && cedulaPlain.includes(plainCedulaQuery))
  ) {
    return true
  }

  return extraFields.some((fieldValue) =>
    normalizeSearchText(fieldValue).includes(query),
  )
}
