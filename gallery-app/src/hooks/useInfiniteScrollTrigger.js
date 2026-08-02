import { useEffect, useRef } from 'react'

/**
 * Calls `onIntersect` whenever the returned ref's element scrolls into view.
 * Used to trigger fetchNextPage() for the gallery's infinite scroll.
 */
export function useInfiniteScrollTrigger(onIntersect, { enabled = true } = {}) {
  const sentinelRef = useRef(null)

  useEffect(() => {
    if (!enabled) return
    const el = sentinelRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) onIntersect()
      },
      { rootMargin: '400px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [onIntersect, enabled])

  return sentinelRef
}
