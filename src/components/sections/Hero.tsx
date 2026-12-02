import { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { content } from '../../data/content'
import { useLanguage } from '../../context/LanguageContext'
import { useScrollReady } from '../../context/LenisContext'
import { gsap } from '../../lib/gsap'
import { mediaPath } from '../../lib/mediaPath'

const introEase = 'power3.out'

export function Hero() {
  const { t, locale } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const scrollReady = useScrollReady()

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!scrollReady || prefersReducedMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      const trigger = {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.8,
      }

      gsap.to(imageRef.current, { yPercent: 28, ease: 'none', scrollTrigger: trigger })
      gsap.to(glowRef.current, { yPercent: 12, ease: 'none', scrollTrigger: trigger })
      gsap.to(contentRef.current, {
        y: 100,
        opacity: 0,
        ease: 'none',
        scrollTrigger: trigger,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [scrollReady])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!scrollReady || prefersReducedMotion || !contentRef.current) return

    const items = contentRef.current.querySelectorAll('[data-hero-intro]')
    if (items.length === 0) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, ease: introEase, delay: 0.15 },
      )
    }, contentRef)

    return () => ctx.revert()
  }, [scrollReady])

  return (
    <section ref={sectionRef} className="hero relative h-screen min-h-[100svh] overflow-hidden bg-base">
      <div ref={glowRef} className="pointer-events-none absolute inset-0 glow-hero will-change-transform" />
      <div className="tour-film-grain grain-subtle" aria-hidden />

      <div ref={imageRef} className="absolute inset-0 will-change-transform">
        <img
          src={mediaPath(content.hero.image)}
          alt="Trang Tran — Professional Hair Stylist"
          className="h-full w-full object-cover object-[center_20%] opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/85 via-zinc-950/25 to-zinc-950/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-zinc-950/35" />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 flex h-full flex-col justify-end px-6 pb-16 md:items-end md:px-12 md:pb-24 lg:px-20"
      >
        <div className="ml-auto max-w-xl text-right md:max-w-2xl">
          <p data-hero-intro className="section-eyebrow mb-4 text-zinc-500">
            {t(content.hero.subtitle)}
          </p>
          <h1
            data-hero-intro
            className="font-display text-[clamp(2.75rem,8vw,6rem)] leading-[0.92] tracking-[0.06em] text-zinc-50"
          >
            {content.brand.name}
          </h1>
          <p data-hero-intro className="mt-3 font-display text-lg italic tracking-wide text-zinc-300 md:text-xl">
            {content.brand.studio}
          </p>
          <p data-hero-intro className="section-lead mt-8 max-w-md md:ml-auto">
            {t(content.hero.tagline)}
          </p>
        </div>

        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-zinc-600">
          <span className="section-eyebrow text-[9px]">
            {locale === 'vi' ? 'Cuộn' : 'Scroll'}
          </span>
          <ChevronDown size={18} className="scroll-hint" />
        </div>
      </div>
    </section>
  )
}
