import { ArrowUp } from 'lucide-react'
import { content } from '../../data/content'
import { useLanguage } from '../../context/LanguageContext'
import { useLenisInstance } from '../../context/LenisContext'
import { SocialLinks } from '../ui/SocialLinks'

export function Footer() {
  const { t } = useLanguage()
  const lenis = useLenisInstance()

  const scrollTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.2 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-subtle bg-elevated px-6 py-12 md:px-12 lg:px-20">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
        aria-hidden
      />
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-xl tracking-[0.12em] text-zinc-100">{content.brand.name}</p>
            <p className="section-eyebrow mt-2 text-zinc-600">{content.brand.studio}</p>
            <p className="mt-4 max-w-sm font-body text-sm text-secondary">{content.brand.salon}</p>
          </div>
          <SocialLinks links={content.footer.social} showReserved={false} variant="footer" />
        </div>

        <div className="flex flex-col gap-4 border-t border-subtle pt-8 md:flex-row md:items-center md:justify-between">
          <p className="font-body text-xs text-muted">{t(content.footer.copyright)}</p>
          <button
            type="button"
            onClick={scrollTop}
            className="btn-primary inline-flex w-fit gap-2 py-3 text-[10px]"
          >
            <ArrowUp size={14} aria-hidden />
            {t({ en: 'Back to top', vi: 'Lên đầu trang' })}
          </button>
        </div>
      </div>
    </footer>
  )
}