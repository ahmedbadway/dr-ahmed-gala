import { Stethoscope, Syringe, Leaf, ClipboardText, Dna, PaintBrush, Plant } from '@phosphor-icons/react'
import { useLang } from '../context/languageStore'
import { useReveal } from '../utils/useReveal'

const reasonsMeta = [
  { Icon: Stethoscope,   titleKey: 'exc_r1_title', descKey: 'exc_r1_desc' },
  { Icon: Syringe,       titleKey: 'exc_r2_title', descKey: 'exc_r2_desc' },
  { Icon: Leaf,          titleKey: 'exc_r3_title', descKey: 'exc_r3_desc' },
  { Icon: ClipboardText, titleKey: 'exc_r4_title', descKey: 'exc_r4_desc' },
]

const pillarsMeta = [
  { Icon: Dna,       titleKey: 'exc_p1_title', descKey: 'exc_p1_desc' },
  { Icon: PaintBrush, titleKey: 'exc_p2_title', descKey: 'exc_p2_desc' },
  { Icon: Plant,     titleKey: 'exc_p3_title', descKey: 'exc_p3_desc' },
]

export default function Excellence() {
  const ref = useReveal({ threshold: 0.1 })
  const { t } = useLang()

  return (
    <section id="philosophy" className="bg-cream py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent-text text-xs font-bold tracking-widest uppercase mb-4">{t('exc_badge')}</p>
          <blockquote className="text-2xl lg:text-3xl font-light italic text-dark max-w-3xl mx-auto leading-relaxed mb-3">
            "{t('exc_quote')}"
          </blockquote>
          <p className="text-primary-text font-semibold text-sm">{t('exc_by')}</p>
        </div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasonsMeta.map((r) => (
            <div key={r.titleKey} className="card-hover bg-card rounded-2xl p-7 shadow-sm border border-line text-center">
              <div className="w-16 h-16 bg-primary-soft rounded-2xl flex items-center justify-center mx-auto mb-5">
                <r.Icon className="w-8 h-8 text-primary-text" weight="duotone" />
              </div>
              <h3 className="font-bold text-dark mb-3">{t(r.titleKey)}</h3>
              <p className="text-muted text-sm leading-relaxed">{t(r.descKey)}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-6">
          {pillarsMeta.map((p) => (
            <div key={p.titleKey} className="flex items-start gap-4 bg-card rounded-xl p-6 border border-line shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <p.Icon className="w-6 h-6 text-primary-text" weight="duotone" />
              </div>
              <div>
                <p className="font-bold text-dark mb-1">{t(p.titleKey)}</p>
                <p className="text-muted text-sm">{t(p.descKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
