import { useState } from 'react'
import { cn } from '../../../../utils/cn'

const FEMALE_FIRST_NAMES = new Set([
  'aida',
  'ana',
  'andrea',
  'astrid',
  'beatriz',
  'camila',
  'carolina',
  'carmen',
  'claudia',
  'daniela',
  'doris',
  'elena',
  'esther',
  'gabriela',
  'gladys',
  'ines',
  'ingrid',
  'isabella',
  'laura',
  'liliana',
  'lisbeth',
  'lourdes',
  'lucia',
  'maria',
  'marisol',
  'marlene',
  'marta',
  'mercedes',
  'milagros',
  'miriam',
  'monica',
  'nadia',
  'nelly',
  'patricia',
  'paula',
  'raquel',
  'rosa',
  'ruth',
  'sandra',
  'silvia',
  'sofia',
  'teresa',
  'valeria',
  'veronica',
  'yelitza',
  'yolanda',
  'zulay',
])

const MALE_EXCEPTIONS = new Set([
  'andrea',
  'josue',
  'luca',
  'nicola',
])

function normalizeToken(value) {
  return String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

function inferFemale(nombres) {
  const firstWord = normalizeToken(nombres).split(/\s+/)[0] ?? ''
  if (!firstWord) return false
  if (FEMALE_FIRST_NAMES.has(firstWord)) return true
  if (MALE_EXCEPTIONS.has(firstWord)) return false
  return firstWord.endsWith('a')
}

function hashSeed(seedText) {
  let hash = 2166136261
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function AcademicPortraitSvg({ nombres, apellidos, cedula }) {
  const isFemale = inferFemale(nombres)
  const seed = hashSeed(`${cedula}|${nombres}|${apellidos}`)
  const hairVariant = seed % 3
  const hasGlasses = (seed >> 3) % 3 === 0
  const attireVariant = (seed >> 5) % 2

  return (
    <svg
      viewBox="0 0 80 96"
      fill="none"
      aria-hidden="true"
      className="h-full w-full text-ink-secondary"
    >
      {/* Fondo sutil neutro */}
      <rect width="80" height="96" fill="currentColor" fillOpacity="0.04" />

      {/* Cabello posterior (para estilos femeninos largos/medios) */}
      {isFemale && hairVariant === 0 && (
        <path
          d="M21 38C21 24 29 17 40 17C51 17 59 24 59 38V57C59 59 56 61 53 60L52 46H28L27 60C24 61 21 59 21 57V38Z"
          fill="currentColor"
          fillOpacity="0.22"
        />
      )}
      {isFemale && hairVariant === 1 && (
        <circle
          cx="40"
          cy="17"
          r="7.5"
          fill="currentColor"
          fillOpacity="0.24"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
      )}

      {/* Hombros y vestimenta formal */}
      {attireVariant === 0 ? (
        <>
          <path
            d="M12 96V83C12 72.5 22 65.5 33.5 64H46.5C58 65.5 68 72.5 68 83V96H12Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
          {/* Solapas de saco académico */}
          <path
            d="M32 64L40 81L48 64"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M35 64L30 75L37 78M45 64L50 75L43 78"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          {!isFemale && (
            <path
              d="M38.5 68L40 81L41.5 68L40 65Z"
              fill="currentColor"
              fillOpacity="0.4"
            />
          )}
        </>
      ) : (
        <>
          <path
            d="M12 96V83C12 72.5 22 65.5 33.5 64H46.5C58 65.5 68 72.5 68 83V96H12Z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
          <path
            d="M31 64.5C33.5 72 37 75 40 75C43 75 46.5 72 49 64.5"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Cuello */}
      <path
        d="M34.5 55V64.5C34.5 67 37 68.5 40 68.5C43 68.5 45.5 67 45.5 64.5V55"
        fill="var(--bg-surface)"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1.3"
      />

      {/* Rostro */}
      <path
        d="M26 37C26 27.5 32 22 40 22C48 22 54 27.5 54 37V42.5C54 51 47.8 57.5 40 57.5C32.2 57.5 26 51 26 42.5V37Z"
        fill="var(--bg-surface)"
        stroke="currentColor"
        strokeOpacity="0.65"
        strokeWidth="1.5"
      />

      {/* Cabello frontal */}
      {isFemale ? (
        hairVariant === 2 ? (
          <path
            d="M25 38C25 25.5 31.5 19.5 40 19.5C48.5 19.5 55 25.5 55 38C53.5 31 48 27.5 42 27.5C36 27.5 28.5 30 25 38Z"
            fill="currentColor"
            fillOpacity="0.32"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
        ) : (
          <path
            d="M25.5 37C25.5 25.5 31.5 19.5 40 19.5C48.5 19.5 54.5 25.5 54.5 37C52 30.5 46.5 27.5 40 27.5C33.5 27.5 28 30.5 25.5 37Z"
            fill="currentColor"
            fillOpacity="0.3"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
        )
      ) : hairVariant === 0 ? (
        <path
          d="M26 35C26 24.5 32 19.5 40 19.5C48 19.5 54 24.5 54 35C51.5 29 46.5 26.5 40 26.5C33.5 26.5 28.5 29 26 35Z"
          fill="currentColor"
          fillOpacity="0.32"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
      ) : hairVariant === 1 ? (
        <path
          d="M26 34C26.5 25 32.5 20.5 40 20.5C47.5 20.5 53.5 25 54 34C50 28.5 45 27 40 27C35 27 30 28.5 26 34Z"
          fill="currentColor"
          fillOpacity="0.28"
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
      ) : (
        <path
          d="M26 35.5C26.5 24 33 19 41.5 19.5C49 20 53.5 25 54 35.5C50 29 44.5 27 38.5 27.5C33 28 28.5 30.5 26 35.5Z"
          fill="currentColor"
          fillOpacity="0.32"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
      )}

      {/* Rasgos faciales sobrios */}
      <circle cx="34.5" cy="40" r="1.2" fill="currentColor" fillOpacity="0.7" />
      <circle cx="45.5" cy="40" r="1.2" fill="currentColor" fillOpacity="0.7" />
      <path
        d="M36.5 48.5C38.5 50 41.5 50 43.5 48.5"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Lentes académicos opcionales */}
      {hasGlasses && (
        <g
          stroke="currentColor"
          strokeOpacity="0.7"
          strokeWidth="1.15"
          fill="none"
        >
          <rect x="29.5" y="37" width="8.5" height="6" rx="1.5" />
          <rect x="42" y="37" width="8.5" height="6" rx="1.5" />
          <path d="M38 39.5H42" />
        </g>
      )}
    </svg>
  )
}

const SIZE_CLASSES = {
  sm: 'h-14 w-11',
  md: 'h-16 w-14',
  lg: 'h-24 w-20',
}

export function PersonaAvatar({
  person,
  foto,
  nombres,
  apellidos,
  cedula,
  size = 'lg',
  className,
}) {
  const [hasError, setHasError] = useState(false)

  const resolvedFoto = foto ?? person?.fotoUrl ?? person?.foto ?? ''
  const resolvedNombres = nombres ?? person?.nombres ?? ''
  const resolvedApellidos = apellidos ?? person?.apellidos ?? ''
  const resolvedCedula = cedula ?? person?.cedula ?? ''
  const imageSrc = !hasError ? resolvedFoto : ''

  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border border-edge bg-surface-subtle/40 select-none',
        SIZE_CLASSES[size] ?? SIZE_CLASSES.lg,
        className,
      )}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={`Fotografía de ${resolvedNombres} ${resolvedApellidos}`.trim()}
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <AcademicPortraitSvg
          nombres={resolvedNombres}
          apellidos={resolvedApellidos}
          cedula={resolvedCedula}
        />
      )}
    </div>
  )
}
