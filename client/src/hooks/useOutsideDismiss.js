import { useEffect } from 'react'

/**
 * Cierra un menú o popover flotante al presionar Escape o hacer clic fuera.
 */
export function useOutsideDismiss({ isOpen, onDismiss, shouldIgnoreTarget }) {
  useEffect(() => {
    if (!isOpen) return undefined

    const handlePointerDown = (event) => {
      if (shouldIgnoreTarget?.(event.target)) return
      onDismiss()
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onDismiss()
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onDismiss, shouldIgnoreTarget])
}
