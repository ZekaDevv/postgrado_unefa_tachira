import { cn } from '../../../utils/cn'

/**
 * Placeholder institucional genérico para el escudo de la UNEFA.
 * Reemplazable directamente por el archivo oficial SVG/PNG cuando esté disponible.
 */
export function UnefaLogoPlaceholder({ className }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2.5 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/60 px-2.5 py-1.5',
        className,
      )}
      title="Logo institucional UNEFA (genérico)"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="h-7 w-7 shrink-0 text-brand"
      >
        <path
          d="M16 3L5 7.5V15.5C5 22.1 9.7 27.6 16 29.5C22.3 27.6 27 22.1 27 15.5V7.5L16 3Z"
          className="fill-brand-subtle stroke-current"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 13.5L16 10.5L21.5 13.5L16 16.5L10.5 13.5Z"
          className="fill-current"
        />
        <path
          d="M12.25 15.5V19.25C12.25 20.35 13.9 21.25 16 21.25C18.1 21.25 19.75 20.35 19.75 19.25V15.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="hidden flex-col leading-none sm:flex">
        <span className="font-serif text-xs font-bold tracking-wide text-ink">
          UNEFA
        </span>
        <span className="mt-0.5 text-[10px] font-medium tracking-wider text-ink-muted uppercase">
          Núcleo Táchira
        </span>
      </div>
    </div>
  )
}

/**
 * Placeholder institucional genérico para el escudo de la Fuerza Armada Nacional Bolivariana.
 * Reemplazable directamente por el archivo oficial SVG/PNG cuando esté disponible.
 */
export function FanbLogoPlaceholder({ className }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2.5 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/60 px-2.5 py-1.5',
        className,
      )}
      title="Logo institucional Fuerza Armada (genérico)"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="h-7 w-7 shrink-0 text-brand"
      >
        <circle
          cx="16"
          cy="16"
          r="12.5"
          className="fill-brand-subtle stroke-current"
          strokeWidth="1.75"
        />
        <circle
          cx="16"
          cy="16"
          r="8.75"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <path
          d="M16 9.5L17.85 13.45L22.2 14.05L19.05 17.05L19.8 21.35L16 19.3L12.2 21.35L12.95 17.05L9.8 14.05L14.15 13.45L16 9.5Z"
          className="fill-current"
        />
      </svg>
      <div className="hidden flex-col leading-none md:flex">
        <span className="font-serif text-xs font-bold tracking-wide text-ink">
          FANB
        </span>
        <span className="mt-0.5 text-[10px] font-medium tracking-wider text-ink-muted uppercase">
          Fuerza Armada
        </span>
      </div>
    </div>
  )
}
