import { useRef } from 'react'
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { handleImageError } from '../utils/imageHelper'
import { useLang } from '../context/languageStore'
import { ClipReveal, FadeUp, MaskLine, MotionScope } from './Reveal'
import { EASE } from '../utils/Easing'
import PillLink from './PillLink'

const TITLE_KEYS = ['hero_title1', 'hero_title2', 'hero_title3', 'hero_title4']

// The portrait eases out of a slight zoom while its frame is uncovered.
const PHOTO_SETTLE = {
  hidden: { scale: 1.08 },
  shown: { scale: 1, transition: { duration: 1.4, ease: EASE } },
}

const STATS = [
  { num: '5+', labelKey: 'hero_stat1_label' },
  { num: '5,000+', labelKey: 'hero_stat2_label' },
  { num: '98%', labelKey: 'hero_stat3_label' },
]

// Name plate for the portrait. Sits under the photo, never on top of it.
function DoctorCaption({ t, className = '' }) {
  return (
    <div className={className}>
      <p className="font-semibold text-dark">{t('about_title')}</p>
      <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm text-muted">
        <span>{t('hero_specialist')}</span>
        <span aria-hidden="true" className="h-3 w-px bg-muted/40" />
        <span>{t('hero_specialty')}</span>
      </p>
    </div>
  )
}

export default function Hero() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const sectionRef = useRef(null)

  // Parallax: the photo drifts slower than the page while the hero scrolls away.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-4%', '6%'])

  return (
    <MotionScope>
      <section ref={sectionRef} className="relative flex flex-col overflow-clip bg-cream lg:block">
        {/* Text */}
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-center pb-14 pt-7 lg:min-h-[calc(100dvh-4rem)] lg:w-7/12 lg:py-20 lg:pe-10">
            <FadeUp
              as="p"
              inView={false}
              className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent-text"
            >
              {t('hero_badge')}
            </FadeUp>

            <h1 className="text-[2.25rem] font-semibold leading-[1.08] tracking-tight text-dark [html:lang(ar)_&]:leading-[1.3] sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] 2xl:text-[4rem]">
              {TITLE_KEYS.map((key, i) => (
                <MaskLine
                  key={key}
                  delay={0.15 + i * 0.07}
                  className={i === TITLE_KEYS.length - 1 ? 'text-primary-text' : ''}
                >
                  {t(key)}
                </MaskLine>
              ))}
            </h1>

            <FadeUp
              as="p"
              inView={false}
              delay={0.6}
              className="mt-5 max-w-[44ch] text-lg lg:mt-6 leading-relaxed text-body"
            >
              {t('hero_subtitle')}
            </FadeUp>

            <FadeUp inView={false} delay={0.7} className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4 lg:mt-9">
              <PillLink href="#contact">{t('hero_cta1')}</PillLink>
              <a
                href="#services"
                className="text-[0.95rem] font-semibold text-primary-text underline decoration-primary-text/30 underline-offset-[7px] transition-colors duration-200 hover:decoration-primary-text focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-text"
              >
                {t('hero_cta2')}
              </a>
            </FadeUp>

            {/* Stats: one quiet line */}
            <FadeUp
              as="ul"
              inView={false}
              delay={0.85}
              className="mt-12 flex max-w-xl flex-wrap gap-x-7 gap-y-1.5 border-t border-line pt-5 text-sm text-muted"
            >
              {STATS.map((s) => (
                <li key={s.labelKey}>
                  <bdi dir="ltr" className="font-semibold text-body">{s.num}</bdi> {t(s.labelKey)}
                </li>
              ))}
            </FadeUp>

            <FadeUp inView={false} delay={0.95} className="mt-8 lg:hidden">
              <DoctorCaption t={t} />
            </FadeUp>
          </div>
        </div>

        {/* Portrait: bleeds to the inline-end edge and the top on desktop, a full-width band on mobile */}
        <div className="order-first flex flex-col lg:absolute lg:inset-y-0 lg:end-0 lg:order-none lg:w-[40%] xl:w-[44%]">
          <ClipReveal className="relative h-[32dvh] min-h-[210px] lg:h-auto lg:flex-1" innerClassName="bg-line">
            <m.img
              src={`${import.meta.env.BASE_URL}images/team/doctor.jpeg`}
              alt={t('about_title')}
              width={768}
              height={1376}
              loading="eager"
              fetchPriority="high"
              onError={(e) => handleImageError(e, t('about_title'))}
              style={{ y: photoY }}
              variants={reduce ? undefined : PHOTO_SETTLE}
              className="absolute inset-x-0 -top-[9%] h-[118%] w-full object-cover object-[50%_8%] lg:object-[50%_4%]"
            />
          </ClipReveal>
          <FadeUp inView={false} delay={1} className="hidden border-t border-line px-8 py-5 lg:block">
            <DoctorCaption t={t} />
          </FadeUp>
        </div>
      </section>
    </MotionScope>
  )
}
