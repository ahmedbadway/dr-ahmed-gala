import { useState } from 'react'
import { Phone, WhatsappLogo, InstagramLogo } from '@phosphor-icons/react'
import { useLang } from '../context/languageStore'
import { useReveal } from '../utils/useReveal'

const categoriesMeta = [
  {
    labelKey: 'faq_cat1',
    questions: [
      { qKey: 'faq_q1', aKey: 'faq_a1' },
      { qKey: 'faq_q2', aKey: 'faq_a2' },
      { qKey: 'faq_q3', aKey: 'faq_a3' },
      { qKey: 'faq_q4', aKey: 'faq_a4' },
      { qKey: 'faq_q5', aKey: 'faq_a5' },
      { qKey: 'faq_q6', aKey: 'faq_a6' },
    ],
  },
  {
    labelKey: 'faq_cat2',
    questions: [
      { qKey: 'faq_q7', aKey: 'faq_a7' },
      { qKey: 'faq_q8', aKey: 'faq_a8' },
      { qKey: 'faq_q9', aKey: 'faq_a9' },
    ],
  },
]

function AccordionItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border-b border-line last:border-0">
      <button onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
        aria-expanded={isOpen}>
        <span className="text-dark font-semibold text-sm sm:text-base leading-snug group-hover:text-primary-text transition-colors">
          {question}
        </span>
        <span className="flex-shrink-0 w-7 h-7 rounded-full border-2 border-primary-text flex items-center justify-center text-primary-text font-bold text-lg transition-transform duration-300"
          style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}>
          +
        </span>
      </button>
      <div style={{ display: 'grid', gridTemplateRows: isOpen ? '1fr' : '0fr', transition: 'grid-template-rows 0.35s ease' }}>
        <div style={{ overflow: 'hidden' }}>
          <p className="text-muted text-sm leading-relaxed pb-5 pr-10">{answer}</p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const sectionRef = useReveal({ threshold: 0.1 })
  const { t } = useLang()

  return (
    <section id="faq" className="bg-cream py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <div ref={sectionRef} className="text-center mb-14">
          <p className="text-accent-text text-xs font-bold tracking-widest uppercase mb-3">{t('faq_badge')}</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-dark mb-4">{t('faq_title')}</h2>
          <p className="text-muted max-w-md mx-auto text-sm">{t('faq_subtitle')}</p>
        </div>

        {categoriesMeta.map((cat, ci) => (
          <div key={ci} className="mb-8">
            <p className="text-xs font-bold tracking-widest uppercase text-primary-text mb-4">{t(cat.labelKey)}</p>
            <div className="bg-card rounded-2xl shadow-sm border border-line px-6">
              {cat.questions.map((item, qi) => {
                const key = `${ci}-${qi}`
                return (
                  <AccordionItem
                    key={key}
                    question={t(item.qKey)}
                    answer={t(item.aKey)}
                    isOpen={openIndex === key}
                    onToggle={() => setOpenIndex(openIndex === key ? null : key)}
                  />
                )
              })}
            </div>
          </div>
        ))}

        <div className="mt-12 bg-primary rounded-2xl p-8 text-center text-primary-fg">
          <h3 className="text-xl font-bold mb-2 text-primary-fg">{t('still_questions')}</h3>
          <p className="text-primary-fg/80 text-sm mb-6">{t('faq_cta_sub')}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="tel:+201113337472"
              className="inline-flex items-center justify-center gap-2 bg-card text-primary-text font-semibold px-6 py-3 rounded-full text-sm hover:bg-primary-soft transition-colors">
              <Phone weight="fill" className="w-4 h-4" /> {t('faq_call')}
            </a>
            <a href="https://wa.me/201113337472" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-whatsapp text-primary-fg font-semibold px-6 py-3 rounded-full text-sm hover:bg-whatsapp/90 transition-colors">
              <WhatsappLogo weight="fill" className="w-4 h-4" /> WhatsApp
            </a>
            <a href="https://instagram.com/drahmedgalal.g" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-instagram-from via-instagram-via to-instagram-to text-primary-fg font-semibold px-6 py-3 rounded-full text-sm hover:opacity-90 transition-opacity">
              <InstagramLogo weight="fill" className="w-4 h-4" /> Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
