import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { content } from '../../data/content'
import { useLanguage } from '../../context/LanguageContext'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { useActiveSection } from '../../hooks/useActiveSection'
import { scrollToSection, useLenisInstance } from '../../context/LenisContext'
import { LanguageToggle } from '../ui/LanguageToggle'

export function Navbar() {
  const { t } = useLanguage()
  const lenis = useLenisInstance()
  const scrolled = useScrollProgress(48)
  const activeSection = useActiveSection(content.nav.map((n) => n.id))
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!lenis) {
      const onScroll = () => setMenuOpen(false)
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }
    const onScroll = () => setMenuOpen(false)
    lenis.on('scroll', onScroll)
    return () => lenis.off('scroll', onScroll)
  }, [lenis])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    scrollToSection(id, lenis)
  }

  const scrollTop = () => {
    setMenuOpen(false)
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const navLinkClass = (id: string) => {
    const isActive = activeSection === id
    return `nav-link relative font-body text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
      isActive ? 'nav-link-active text-zinc-100' : 'text-zinc-500 hover:text-zinc-200'
    }`
  }

  return (
    <header
      className={`fixed inset-x-0 top-px z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || menuOpen
          ? 'border-b border-subtle bg-base/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12 md:py-5 lg:px-20">
        <button type="button" onClick={scrollTop} className="group text-left">
          <span className="block font-display text-base tracking-[0.22em] text-zinc-100 transition-colors group-hover:text-accent md:text-lg">
            {content.brand.name}
          </span>
          <span className="section-eyebrow mt-0.5 block text-[9px] text-zinc-600 md:text-[10px]">
            {content.brand.studio}
          </span>
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {content.nav
            .filter((item) => item.id !== 'contact')
            .map((item) => (
              <button key={item.id} type="button" onClick={() => scrollTo(item.id)} className={navLinkClass(item.id)}>
                {t(item.label)}
              </button>
            ))}
          <button type="button" onClick={() => scrollTo('contact')} className="nav-cta">
            {t({ en: 'Book now', vi: 'Đặt lịch' })}
          </button>
          <LanguageToggle />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-sm p-2 text-zinc-300 transition-colors hover:text-zinc-100"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-subtle bg-base/95 px-6 py-6 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1">
            {content.nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`rounded-sm px-2 py-3 text-left font-body text-sm uppercase tracking-[0.2em] ${
                  activeSection === item.id ? 'text-accent' : 'text-zinc-300'
                } ${item.id === 'contact' ? 'mt-2 border border-subtle text-accent' : ''}`}
              >
                {t(item.label)}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}