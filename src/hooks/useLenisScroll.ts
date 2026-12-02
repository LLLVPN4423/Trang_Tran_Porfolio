import { useEffect, useState } from 'react'
import { useLenisInstance } from '../context/LenisContext'

/** Scroll position synced with Lenis (falls back to window). */
export function useLenisScroll() {
  const lenis = useLenisInstance()
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    if (lenis) {
      const onScroll = ({ scroll }: { scroll: number }) => setScrollY(scroll)
      setScrollY(lenis.scroll)
      lenis.on('scroll', onScroll)
      return () => {
        lenis.off('scroll', onScroll)
      }
    }

    const onScroll = () => setScrollY(window.scrollY)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lenis])

  return scrollY
}