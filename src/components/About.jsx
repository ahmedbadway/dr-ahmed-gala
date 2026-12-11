import { Trophy, Syringe, Leaf, Microscope, ArrowRight } from '@phosphor-icons/react'
import { handleImageError } from '../utils/imageHelper'
import { useLang } from '../context/languageStore'
import { useReveal } from '../utils/useReveal'

const features = [
  { Icon: Trophy, titleKey: 'about_f1_title', descKey: 'about_f1_desc' },
  { Icon: Syringe, titleKey: 'about_f2_title', descKey: 'about_f2_desc' },
  { Icon: Leaf, titleKey: 'about_f3_title', descKey: 'about_f3_desc' },
  { Icon: Microscope, titleKey: 'about_f4_title', descKey: 'about_f4_desc' },
]

export default function About() {
  const { t } = useLang()
  const ref = useReveal()

  return (
    <section id="about" className="bg-card py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Doctor photo */}
          <div className="relative">
            <div className="absolute -bottom-4 -left-4 w-full h-full bg-primary/10 rounded-2xl" />
            <img
              src={`${import.meta.env.BASE_URL}images/team/doctor2.jpeg`}
              alt="Dr. Ahmed Galal"
              onError={(e) => handleImageError(e, 'Dr. Ahmed Galal')}
              className="relative rounded-2xl shadow-xl w-full object-cover"
            />
            <div className="absolute -right-4 top-8 bg-primary text-primary-fg rounded-xl p-4 shadow-lg">
              <p className="text-2xl font-bold">5+</p>
              <p className="text-xs font-medium opacity-90">{t('about_years1')}</p>
              <p className="text-xs font-medium opacity-90">{t('about_years2')}</p>
            </div>
            <div className="absolute bottom-6 left-6 right-6 bg-card/95 backdrop-blur-sm rounded-xl px-5 py-4 shadow-lg">
              <p className="font-bold text-dark">{t('about_title')}</p>
              <p className="text-sm text-primary-text font-medium">{t('about_subtitle')}</p>
              <p className="text-xs text-muted mt-0.5">{t('about_stats_line')}</p>
            </div>
          </div>

          {/* Bio */}
          <div>
            <p className="text-accent-text text-xs font-bold tracking-widest uppercase mb-3">
              {t('about_badge')}
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-dark leading-tight mb-6">
              {t('about_headline')}{' '}
              <span className="text-primary-text italic">{t('about_headline2')}</span>
            </h2>
            <p className="text-body leading-relaxed mb-5">{t('about_p1')}</p>
            <p className="text-body leading-relaxed mb-8">{t('about_p2')}</p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((f) => (
                <div key={f.titleKey} className="flex items-start gap-3 p-4 bg-cream rounded-xl">
                  <f.Icon className="w-6 h-6 text-primary-text flex-shrink-0" weight="duotone" />
                  <div>
                    <p className="text-sm font-semibold text-dark">{t(f.titleKey)}</p>
                    <p className="text-xs text-muted">{t(f.descKey)}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-fg font-semibold px-6 py-3 rounded-lg hover:bg-primary-hover transition-colors duration-200"
            >
              {t('about_cta')}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
