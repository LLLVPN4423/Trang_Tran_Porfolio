import { SectionWrapper } from '../layout/SectionWrapper'
import { ScrollReveal } from '../ui/ScrollReveal'
import { ParallaxImage } from '../ui/ParallaxImage'
import { content } from '../../data/content'
import { useLanguage } from '../../context/LanguageContext'
import { mediaPath } from '../../lib/mediaPath'

export function About() {
  const { t } = useLanguage()

  return (
    <SectionWrapper id="about" number="01" label={content.about.sectionLabel} elevated>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <ScrollReveal>
          <div className="relative space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="pointer-events-none absolute -inset-6 glow-warm" />
            <ParallaxImage
              src={mediaPath(content.about.portrait)}
              alt="Trang Tran"
              className="image-frame relative aspect-[3/4]"
              speed={0.12}
            />
            {content.about.secondaryImage && (
              <ParallaxImage
                src={mediaPath(content.about.secondaryImage)}
                alt="Trang Tran — Trang Tran Hair"
                className="image-frame relative aspect-[16/10]"
                speed={0.08}
              />
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="flex flex-col justify-center">
            <h2 className="section-title">{t(content.about.heading)}</h2>
            <p className="section-lead mt-8">{t(content.about.bio)}</p>

            <blockquote className="mt-10 border-l border-accent/80 pl-6 font-display text-xl italic text-zinc-200 md:text-2xl">
              {t(content.about.quote)}
            </blockquote>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {content.about.pillars.map((pillar) => (
                <span key={pillar.en} className="pillar-chip">
                  {t(pillar)}
                </span>
              ))}
            </div>

            <div className="stat-block mt-12 grid grid-cols-3 gap-4 border-t border-subtle pt-10 md:gap-6">
              {content.about.stats.map((stat) => (
                <div key={stat.value}>
                  <p className="stat-value">{stat.value}</p>
                  <p className="mt-2 font-body text-[10px] uppercase tracking-[0.14em] text-muted">
                    {t(stat.label)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-14 space-y-5">
              <h3 className="font-display text-2xl text-zinc-100 md:text-3xl">
                {t({ en: 'Achievements & Recognition', vi: 'Thành Tựu & Vinh Danh' })}
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                {content.about.achievements.map((achievement) => (
                  <div key={achievement.title.en} className="achievement-card">
                    <div className="flex items-start gap-4">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-subtle bg-base text-lg"
                        aria-hidden
                      >
                        {achievement.icon}
                      </span>
                      <div>
                        <h4 className="font-display text-base text-zinc-100 md:text-lg">
                          {t(achievement.title)}
                        </h4>
                        <p className="mt-2 font-body text-sm leading-relaxed text-secondary">
                          {t(achievement.description)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  )
}