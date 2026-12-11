import { Trophy, Syringe, Leaf, Microscope } from '@phosphor-icons/react'
import { m, useReducedMotion } from 'motion/react'
import { handleImageError } from '../utils/imageHelper'
import { useLang } from '../context/languageStore'
import { ClipReveal, FadeUp, MaskLine, MotionScope } from './Reveal'
import { EASE } from '../utils/Easing'
import PillLink from './PillLink'

const FEATURES = [
  { Icon: Trophy, titleKey: 'about_f1_title', descKey: 'about_f1_desc' },
  { Icon: Syringe, titleKey: 'about_f2_title', descKey: 'about_f2_desc' },
  { Icon: Leaf, titleKey: 'about_f3_title', descKey: 'about_f3_desc' },
  { Icon: Microscope, titleKey: 'about_f4_title', descKey: 'about_f4_desc' },
]

// doctor2.jpeg is a busy conference shot. The crop zooms in on the doctor holding
// the microphone (source window ~x 262-734, y 470-1060) and keeps the slide text
// out of frame. Changing the photo means re-tuning these two values.
const PORTRAIT_CROP = { objectPosition: '50% 100%', transformOrigin: '44% 27.4%' }
const PORTRAIT_ZOOM = 2.26

export default function About() {
  const { t } = useLang()
  const reduce = useReducedMotion()

  // The photo settles into its crop as it is uncovered. Reduced motion: final crop, no movement.
  // (ClipReveal triggers it; the photo follows through the hidden / shown variants.)
  const portraitZoom = reduce
    ? { style: { ...PORTRAIT_CROP, scale: PORTRAIT_ZOOM } }
    : {
        style: PORTRAIT_CROP,
        variants: {
          hidden: { scale: PORTRAIT_ZOOM + 0.12 },
          shown: { scale: PORTRAIT_ZOOM, transition: { duration: 1.4, ease: EASE } },
        },
      }

  return (
    <MotionScope>
      <section id="about" className="bg-card py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Statement: the section's one big idea */}
          <h2 className="text-[2.5rem] font-semibold leading-[1.04] tracking-tight text-dark sm:text-6xl lg:text-7xl">
            <MaskLine inView>{t('about_headline')}</MaskLine>
            <MaskLine inView delay={0.08} className="text-primary-text">
              {t('about_headline2')}
            </MaskLine>
          </h2>

          {/* Spread: text | portrait | credentials. Portrait comes first on mobile. */}
          <div className="mt-12 grid gap-x-10 gap-y-12 lg:mt-20 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:row-start-1 lg:pt-6">
              <FadeUp as="p" className="text-xl leading-relaxed text-dark">
                {t('about_p1')}
              </FadeUp>
              <FadeUp as="p" delay={0.08} className="mt-6 leading-relaxed text-body">
                {t('about_p2')}
              </FadeUp>
            </div>

            <figure className="order-first lg:order-none lg:col-span-5 lg:col-start-5 lg:row-start-1">
              <ClipReveal inView className="relative aspect-[4/5]" innerClassName="bg-line">
                <m.img
                  src={`${import.meta.env.BASE_URL}images/team/doctor2.jpeg`}
                  alt={t('about_title')}
                  width={1066}
                  height={1600}
                  loading="lazy"
                  onError={(e) => handleImageError(e, t('about_title'))}
                  {...portraitZoom}
                  className="h-full w-full object-cover"
                />
              </ClipReveal>

              <FadeUp
                as="figcaption"
                delay={0.15}
                className="mt-5 flex items-end justify-between gap-4 border-t border-line pt-5"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-dark">{t('about_title')}</p>
                  <p className="text-sm text-primary-text">{t('about_subtitle')}</p>
                  <p className="mt-1 text-xs text-muted">{t('about_stats_line')}</p>
                </div>
                <p className="shrink-0 text-end">
                  <bdi dir="ltr" className="block text-4xl font-light sm:text-5xl leading-none text-primary-text">5+</bdi>
                  <span className="mt-2 block text-xs leading-snug text-muted">
                    {t('about_years1')} {t('about_years2')}
                  </span>
                </p>
              </FadeUp>
            </figure>

            <div className="lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:pt-6">
              <ul className="divide-y divide-line border-t border-line">
                {FEATURES.map((f, i) => (
                  <FadeUp as="li" key={f.titleKey} delay={i * 0.06} className="flex items-start gap-3 py-4">
                    <f.Icon className="mt-0.5 size-5 shrink-0 text-primary-text" weight="duotone" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-dark">{t(f.titleKey)}</p>
                      <p className="text-sm text-muted">{t(f.descKey)}</p>
                    </div>
                  </FadeUp>
                ))}
              </ul>

              <FadeUp delay={0.3} className="mt-8">
                <PillLink href="#contact">{t('about_cta')}</PillLink>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
    </MotionScope>
  )
}
