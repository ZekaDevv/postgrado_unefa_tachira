import { ArrowLeftRight, ArrowRight, BookOpen, GraduationCap, Layers } from 'lucide-react'
import { Button } from './Button'

export function ProgramScopeGrid({
  title,
  groups,
  onSelect,
}) {
  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-6">
      <header className="border-b border-edge pb-4">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {title}
        </h1>
      </header>

      <div className="space-y-6">
        {groups.map((group) => {
          const Icon =
            group.iconType === 'doctorado'
              ? GraduationCap
              : group.iconType === 'general'
                ? Layers
                : BookOpen

          return (
            <section key={group.label} className="space-y-3">
              <h2 className="font-sans text-xs font-semibold tracking-wider text-ink uppercase">
                {group.label}
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => onSelect(item.value)}
                    className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-edge bg-surface p-5 text-left transition-all duration-200 hover:border-brand hover:bg-surface-subtle/50"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-brand-subtle text-brand"
                      >
                        <Icon size={18} strokeWidth={1.75} />
                      </span>

                      <ArrowRight
                        size={16}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-ink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand"
                      />
                    </div>

                    <div className="mt-4 space-y-1.5">
                      <p className="text-base font-semibold leading-snug text-ink">
                        {item.label}
                      </p>
                      <p className="font-mono text-xs font-medium text-ink tabular-nums">
                        {item.metricText}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

export function ProgramScopeBar({
  badgeLabel,
  selectedValue,
  selectedLabel,
  options,
  onSelect,
  onClear,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-edge bg-surface px-4 py-3 sm:px-5">
      <div className="flex min-w-0 flex-wrap items-center gap-2.5">
        <span className="rounded-[var(--radius-sm)] border border-edge bg-brand-subtle px-2 py-0.5 text-xs font-semibold text-brand">
          {badgeLabel}
        </span>
        <span className="truncate text-sm font-semibold text-ink sm:text-base">
          {selectedLabel}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          aria-label="Cambiar programa académico seleccionado"
          value={selectedValue}
          onChange={(event) => onSelect(event.target.value)}
          className="h-8 max-w-[280px] rounded-[var(--radius-md)] border border-edge-strong bg-surface px-2.5 text-xs font-medium text-ink transition-colors hover:border-brand"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <Button variant="secondary" size="sm" onClick={onClear}>
          <ArrowLeftRight size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>Cambiar programa</span>
        </Button>
      </div>
    </div>
  )
}
