import { Search, X } from 'lucide-react'
import { cn } from '../../utils/cn'
import { Input } from './Input'

export function SearchInput({
  id,
  value,
  onChange,
  onClear,
  placeholder,
  clearLabel = 'Limpiar búsqueda',
  className,
  ...props
}) {
  return (
    <div className={cn('relative', className)}>
      <Search
        size={15}
        strokeWidth={1.75}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted"
      />
      <Input
        id={id}
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="pr-9 pl-9"
        {...props}
      />
      {value && (
        <button
          type="button"
          onClick={onClear}
          aria-label={clearLabel}
          className="absolute inset-y-0 right-0 flex w-9 items-center justify-center rounded-r-[var(--radius-md)] text-ink-muted hover:text-ink"
        >
          <X size={14} strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
