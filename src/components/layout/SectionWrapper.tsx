import type { ReactNode } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import type { BilingualText } from '../../types/content'

interface SectionWrapperProps {
  id: string
  number: string
  label: BilingualText
  children: ReactNode
  className?: string
  elevated?: boolean
}

export function SectionWrapper({
  id,
  number,
  label,
  children,
  className = '',
  elevated = false,
}: SectionWrapperProps) {
  const { t } = useLanguage()

  return (
    <section
      id={id}
      className={`relative px-6 py-section md:px-12 lg:px-20 ${
        elevated ? 'bg-elevated' : 'bg-base'
      } ${className}`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-end justify-between gap-8 border-b border-subtle pb-8 md:mb-16 md:pb-10">
          <span
            className="font-display text-5xl leading-none text-zinc-800/90 md:text-7xl lg:text-8xl"
            aria-hidden
          >
            {number}
          </span>
          <div className="flex flex-col items-end gap-2">
            <span className="section-eyebrow text-accent/80">{t(label)}</span>
            <span className="hidden h-px w-12 bg-accent/50 md:block" aria-hidden />
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}
