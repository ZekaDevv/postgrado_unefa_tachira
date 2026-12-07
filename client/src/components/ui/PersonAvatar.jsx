import { useState } from 'react'
import { cn } from '../../utils/cn'

const IGNORED_PREFIXES = new Set([
  'dr.',
  'dra.',
  'msc.',
  'esp.',
  'ing.',
  'lic.',
  'prof.',
  'profa.',
  'abg.',
])

function getPersonInitials(name, fallback = 'UN') {
  const tokens = String(name ?? '')
    .trim()
    .split(/\s+/)
    .filter((token) => token && !IGNORED_PREFIXES.has(token.toLowerCase()))

  if (tokens.length === 0) return fallback
  if (tokens.length === 1) return tokens[0].slice(0, 2).toUpperCase()
  return `${tokens[0].charAt(0)}${tokens[tokens.length - 1].charAt(0)}`.toUpperCase()
}

const CIRCLE_SIZES = {
  xs: 'h-7 w-7 text-[11px]',
  sm: 'h-9 w-9 text-xs',
  md: 'h-11 w-11 text-sm',
  lg: 'h-14 w-14 text-base',
}

const CARNET_SIZES = {
  sm: 'h-16 w-13 text-xs',
  md: 'h-20 w-16 text-sm',
  lg: 'h-24 w-20 text-base',
}

export function PersonAvatar({
  src,
  name,
  variant = 'circle',
  size = 'sm',
  showEmptyLabel = true,
  className,
}) {
  const [failedSrc, setFailedSrc] = useState('')
  const imageSrc = src && src !== failedSrc ? src : ''
  const initials = getPersonInitials(name)
  const altText = name ? `Fotografía de ${name}` : 'Fotografía de persona'

  if (variant === 'carnet') {
    return (
      <div
        className={cn(
          'flex shrink-0 flex-col items-center justify-center overflow-hidden rounded-[var(--radius-md)] border border-edge-strong bg-brand-subtle select-none',
          CARNET_SIZES[size] ?? CARNET_SIZES.lg,
          className,
        )}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={altText}
            onError={() => setFailedSrc(src)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center justify-center px-1 text-center">
            <span className="font-semibold tracking-tight text-brand">
              {initials}
            </span>
            {showEmptyLabel && (
              <span className="mt-0.5 text-[10px] leading-tight text-ink">
                Sin foto
              </span>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-edge-strong bg-brand-subtle font-semibold tracking-tight text-brand select-none',
        CIRCLE_SIZES[size] ?? CIRCLE_SIZES.sm,
        className,
      )}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={altText}
          onError={() => setFailedSrc(src)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </div>
  )
}
