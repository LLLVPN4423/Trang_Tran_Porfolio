import { useEffect, useState } from 'react'
import { useLenisScroll } from './useLenisScroll'

const DEFAULT_IDS = ['about', 'tour', 'work', 'contact']

/** Which in-page section is currently dominant in the viewport. */
export function useActiveSection(sectionIds: string[] = DEFAULT_IDS) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const scrollY = useLenisScroll()

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sectionIds])

  if (scrollY < 120) return null
  return activeId
}