import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

export function useAdmisionRowSelection(visibleItems = []) {
  const [selectedIds, setSelectedIds] = useState([])
  const headerCheckboxRef = useRef(null)

  const visibleIds = useMemo(
    () => visibleItems.map((item) => item.id),
    [visibleItems],
  )

  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id))

  const someVisibleSelected =
    visibleIds.some((id) => selectedIds.includes(id)) && !allVisibleSelected

  useEffect(() => {
    if (headerCheckboxRef.current) {
      headerCheckboxRef.current.indeterminate = someVisibleSelected
    }
  }, [someVisibleSelected])

  const toggleSelectAll = useCallback(() => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)))
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])))
    }
  }, [allVisibleSelected, visibleIds])

  const toggleSelectRow = useCallback((id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }, [])

  const clearSelection = useCallback(() => {
    setSelectedIds([])
  }, [])

  return {
    selectedIds,
    headerCheckboxRef,
    allVisibleSelected,
    toggleSelectAll,
    toggleSelectRow,
    clearSelection,
  }
}
