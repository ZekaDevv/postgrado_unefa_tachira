import { useCallback, useEffect, useRef, useState } from 'react'
import { useOutsideDismiss } from '../../../hooks/useOutsideDismiss'
import { findSectionIdByPath, PROFILE_ROUTE } from '../constants/navigation'

export function useSidebarNavigation({
  pathname,
  isMobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onLogout,
}) {
  const activeSectionId = findSectionIdByPath(pathname)
  const isProfileActive = pathname === PROFILE_ROUTE.path

  const [openSections, setOpenSections] = useState(() =>
    activeSectionId ? { [activeSectionId]: true } : {},
  )
  const [flyout, setFlyout] = useState(null)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const flyoutRef = useRef(null)

  const handleToggleSection = useCallback((sectionId) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }))
  }, [])

  const handleOpenFlyout = useCallback((section, triggerElement) => {
    setIsUserMenuOpen(false)
    setFlyout((prev) => {
      if (prev?.section.id === section.id) return null
      const rect = triggerElement.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const estimatedHeight = section.children.length * 38 + 56
      const top = Math.min(
        Math.max(12, rect.top),
        Math.max(12, viewportHeight - estimatedHeight - 16),
      )
      return {
        section,
        top,
        left: rect.right + 10,
      }
    })
  }, [])

  const handleToggleUserMenu = useCallback(() => {
    setFlyout(null)
    setIsUserMenuOpen((prev) => !prev)
  }, [])

  const handleToggleCollapseClick = useCallback(() => {
    setFlyout(null)
    setIsUserMenuOpen(false)
    onToggleCollapse()
  }, [onToggleCollapse])

  const handleNavigate = useCallback(() => {
    setFlyout(null)
    setIsUserMenuOpen(false)
    onCloseMobile()
  }, [onCloseMobile])

  const handleLogoutClick = useCallback(() => {
    setIsUserMenuOpen(false)
    setFlyout(null)
    onCloseMobile()
    onLogout?.()
  }, [onCloseMobile, onLogout])

  const dismissFlyout = useCallback(() => setFlyout(null), [])
  const shouldIgnoreFlyoutTarget = useCallback(
    (target) => {
      if (flyoutRef.current?.contains(target)) return true
      const trigger = target.closest?.('[data-flyout-trigger]')
      return (
        trigger?.getAttribute('data-flyout-trigger') === flyout?.section.id
      )
    },
    [flyout],
  )

  useOutsideDismiss({
    isOpen: Boolean(flyout),
    onDismiss: dismissFlyout,
    shouldIgnoreTarget: shouldIgnoreFlyoutTarget,
  })

  const dismissUserMenu = useCallback(() => setIsUserMenuOpen(false), [])
  const shouldIgnoreUserMenuTarget = useCallback(
    (target) => Boolean(target.closest?.('[data-user-menu-root]')),
    [],
  )

  useOutsideDismiss({
    isOpen: isUserMenuOpen,
    onDismiss: dismissUserMenu,
    shouldIgnoreTarget: shouldIgnoreUserMenuTarget,
  })

  useEffect(() => {
    if (!isMobileOpen || isUserMenuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCloseMobile()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMobileOpen, isUserMenuOpen, onCloseMobile])

  return {
    activeSectionId,
    isProfileActive,
    openSections,
    flyout,
    flyoutRef,
    isUserMenuOpen,
    handleToggleSection,
    handleOpenFlyout,
    handleToggleUserMenu,
    handleToggleCollapseClick,
    handleNavigate,
    handleLogoutClick,
  }
}
