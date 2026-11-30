import { useState } from 'react'
import { Card } from '../../../components/ui/Card'

function UnefaCrestFallback() {
  return (
    <div
      aria-label="Emblema institucional de la UNEFA"
      className="flex h-16 w-16 items-center justify-center rounded-[var(--radius-xl)] border border-edge bg-brand-subtle/60 text-brand"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="h-10 w-10"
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
    </div>
  )
}

export function LoginBrandHeader() {
  const [logoError, setLogoError] = useState(false)

  return (
    <Card.Header className="items-center border-b border-edge/70 px-6 pt-8 pb-6 text-center">
      <div className="flex h-18 w-18 items-center justify-center">
        {logoError ? (
          <UnefaCrestFallback />
        ) : (
          <img
            src="/logo-unefa.png"
            alt="Escudo oficial de la UNEFA"
            onError={() => setLogoError(true)}
            className="h-16 w-16 object-contain"
          />
        )}
      </div>

      <h1 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-ink">
        Coordinación de Postgrado
      </h1>
      <p className="mt-1 text-sm font-medium text-ink-secondary">
        UNEFA — Núcleo Táchira
      </p>
    </Card.Header>
  )
}
