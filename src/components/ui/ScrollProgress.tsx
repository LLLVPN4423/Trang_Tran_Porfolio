import { useLenisScroll } from '../../hooks/useLenisScroll'
import { useEffect, useState } from 'react'

export function ScrollProgress() {
  const scrollY = useLenisScroll()
  const [maxScroll, setMaxScroll] = useState(1)

  useEffect(() => {
    const measure = () => {
      setMaxScroll(Math.max(document.documentElement.scrollHeight - window.innerHeight, 1))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const progress = Math.min(100, (scrollY / maxScroll) * 100)

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-px bg-zinc-800"
      aria-hidden
    >
      <div
        className="h-full origin-left bg-accent transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}