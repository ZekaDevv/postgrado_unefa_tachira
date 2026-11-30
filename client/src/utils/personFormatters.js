const DEFAULT_AREA_CODES = ['0412', '0414', '0424', '0416', '0426', '0276']

export function getNombreCompleto(person) {
  if (!person) return ''
  return `${person.nombres ?? ''} ${person.apellidos ?? ''}`.trim()
}

export function getApellidosYNombres(person) {
  if (!person) return ''
  const apellidos = String(person.apellidos ?? '').trim()
  const nombres = String(person.nombres ?? '').trim()
  if (apellidos && nombres) return `${apellidos}, ${nombres}`
  return apellidos || nombres || '—'
}

export function generateSequentialId(records, prefix = 'ID', padLength = 3) {
  const pattern = new RegExp(`^${prefix}-(\\d+)$`, 'i')
  const maxNumber = records.reduce((max, item) => {
    const match = pattern.exec(item.id)
    if (!match) return max
    const parsed = Number.parseInt(match[1], 10)
    return Number.isNaN(parsed) ? max : Math.max(max, parsed)
  }, 0)
  return `${prefix}-${String(maxNumber + 1).padStart(padLength, '0')}`
}

export function normalizeVenezuelanPhonePrefix(telefono) {
  const raw = String(telefono ?? '').trim()
  if (raw.startsWith('+58')) {
    return raw.replace(/^\+58\s*/, '0').trim()
  }
  return raw
}

export function parseVenezuelanCedula(cedulaRaw) {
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

export function formatCedulaConPuntos(nacionalidad, numeroDigits) {
  const cleanDigits = String(numeroDigits ?? '').replace(/\D/g, '')
  if (!cleanDigits) return ''
  const formattedNum = cleanDigits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `${nacionalidad}${formattedNum}`
}

export function normalizeCedulaDigits(value) {
  return String(value ?? '').replace(/\D/g, '')
}

export function parseVenezuelanPhone(
  telefonoRaw,
  areaCodes = DEFAULT_AREA_CODES,
) {
  const clean = normalizeVenezuelanPhonePrefix(telefonoRaw)
  const match = /^(0412|0414|0424|0416|0426|0276)-?(\d{0,7})$/.exec(clean)
  if (match) {
    return { codigo: match[1], numero: match[2] }
  }

  const justDigits = clean.replace(/\D/g, '')
  for (const cod of areaCodes) {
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
