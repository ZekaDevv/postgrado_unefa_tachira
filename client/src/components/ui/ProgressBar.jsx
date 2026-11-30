import { cn } from '../../utils/cn'

export function ProgressBar({
  value = 0,
  barClassName = 'bg-accent',
  className,
}) {
  const clamped = Math.min(100, Math.max(0, Number(value) || 0))

  return (
    <div
      className={cn(
        'h-1.5 w-full overflow-hidden rounded-full bg-edge',
        className,
      )}
    >
      <div
        className={cn(
          'h-full rounded-full transition-[width] duration-200',
          barClassName,
        )}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
