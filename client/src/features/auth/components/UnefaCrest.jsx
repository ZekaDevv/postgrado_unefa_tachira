import unefaLogo from '../../../assets/unefa.png'
import { cn } from '../../../utils/cn'

const SIZE_MAP = {
  sm: {
    container: 'h-11 w-11 p-1.5',
    img: 'h-8.5 w-8.5',
  },
  lg: {
    container: 'h-24 w-24 p-2.5',
    img: 'h-[4.75rem] w-[4.75rem]',
  },
}

export function UnefaCrest({ size = 'lg', className }) {
  const styles = SIZE_MAP[size] ?? SIZE_MAP.lg

  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-surface shadow-lg ring-4 ring-on-brand/20',
        styles.container,
        className,
      )}
    >
      <img
        src={unefaLogo}
        alt="Escudo oficial de la UNEFA"
        className={cn('object-contain drop-shadow-xs', styles.img)}
      />
    </div>
  )
}
