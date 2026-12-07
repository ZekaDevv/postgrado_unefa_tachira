/**
 * Construye una ruta de navegación preservando query params existentes y
 * adjuntando el programa académico seleccionado en el parámetro `programa`.
 */
export function buildRutaConPrograma(rutaDestino, programaSeleccionado) {
  if (!rutaDestino || !programaSeleccionado) return rutaDestino

  const [baseAndSearch, hashFragment] = String(rutaDestino).split('#')
  const [pathname, existingSearch = ''] = baseAndSearch.split('?')
  const params = new URLSearchParams(existingSearch)
  params.delete('programa')

  const existingPairs = params.toString()
  const programaParam = `programa=${encodeURIComponent(programaSeleccionado)}`
  const query = existingPairs
    ? `${existingPairs}&${programaParam}`
    : programaParam
  const hash = hashFragment !== undefined ? `#${hashFragment}` : ''

  return `${pathname}?${query}${hash}`
}
