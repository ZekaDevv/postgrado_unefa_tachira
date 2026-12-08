/**
 * Construye una ruta de navegación preservando query params existentes,
 * adjuntando el programa académico seleccionado en `programa` y parámetros
 * adicionales de filtrado.
 */
export function buildRutaConPrograma(
  rutaDestino,
  programaSeleccionado,
  extraParams = {},
) {
  if (!rutaDestino) return rutaDestino

  const [baseAndSearch, hashFragment] = String(rutaDestino).split('#')
  const [pathname, existingSearch = ''] = baseAndSearch.split('?')
  const params = new URLSearchParams(existingSearch)

  if (programaSeleccionado) {
    params.delete('programa')
  }

  for (const [key, value] of Object.entries(extraParams)) {
    if (value !== undefined && value !== null && value !== '') {
      params.set(key, String(value))
    }
  }

  const orderedParts = []
  if (programaSeleccionado) {
    orderedParts.push(`programa=${encodeURIComponent(programaSeleccionado)}`)
  }
  const rest = params.toString()
  if (rest) {
    orderedParts.push(rest)
  }

  const query = orderedParts.join('&')
  const hash = hashFragment !== undefined ? `#${hashFragment}` : ''

  return query ? `${pathname}?${query}${hash}` : `${pathname}${hash}`
}
