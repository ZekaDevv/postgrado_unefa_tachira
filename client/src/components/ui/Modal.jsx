import { X } from 'lucide-react'
import { useDialogFocus } from '../../hooks/useDialogFocus'
import { cn } from '../../utils/cn'

const SIZE_CLASSES = {
  md: 'max-w-md',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '3xl': 'max-w-3xl',
}

export function Modal({
  isOpen,
  onClose,
  ariaLabelledBy,
  ariaLabel,
  initialFocusRef,
  size = '2xl',
  overlayClassName,
  wrapperClassName,
  className,
  children,
}) {
  const dialogRef = useDialogFocus({
    isOpen,
    onClose,
    initialFocusRef,
  })

  if (!isOpen) return null

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center p-4',
        wrapperClassName,
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          'fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]',
          overlayClassName,
        )}
      />

      <div
        ref={dialogRef}
        className={cn(
          'relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-edge bg-surface shadow-lg',
          SIZE_CLASSES[size] ?? SIZE_CLASSES['2xl'],
          className,
        )}
      >
        {children}
      </div>
    </div>
  )
}

export function ModalHeader({ className, children }) {
  return (
    <div
      className={cn(
        'flex items-start justify-between gap-4 border-b border-edge px-6 py-4',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function ModalBody({ className, children, ref }) {
  return (
    <div
      ref={ref}
      className={cn('flex-1 overflow-y-auto px-6 py-5', className)}
    >
      {children}
    </div>
  )
}

export function ModalFooter({ className, children }) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-end gap-2.5 border-t border-edge bg-surface-subtle/40 px-6 py-3.5',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function ModalCloseButton({
  onClick,
  ariaLabel = 'Cerrar',
  className,
  ref,
}) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(
        'flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-edge bg-surface text-ink-secondary transition-colors duration-150 hover:bg-surface-subtle hover:text-ink',
        className,
      )}
    >
      <X size={16} strokeWidth={1.75} aria-hidden="true" />
    </button>
  )
}

Modal.Header = ModalHeader
Modal.Body = ModalBody
Modal.Footer = ModalFooter
Modal.CloseButton = ModalCloseButton
