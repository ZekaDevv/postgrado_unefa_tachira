import { UnefaCrest } from './UnefaCrest'

export function LoginBrandHeader() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-900 to-navy-950 px-6 pt-8 pb-7 text-center text-on-brand">
      {/* Detalle geométrico sutil de fondo institucional */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-accent/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-navy-600/25 blur-2xl"
      />

      <div className="relative z-10 flex flex-col items-center">
        <UnefaCrest size="lg" />

        <h1 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-on-brand sm:text-[1.625rem]">
          Gestión de Postgrado
        </h1>
        <p className="mt-1.5 text-xs font-medium text-on-brand/80 sm:text-sm">
          Ingrese sus credenciales de acceso institucional
        </p>
      </div>
    </div>
  )
}
