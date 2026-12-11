import { useId, useState } from 'react'
import { Phone, Plus, WhatsappLogo } from '@phosphor-icons/react'
import { useLang } from '../context/languageStore'
import { CONTACT } from '../data/Config'
import { LINKS } from '../utils/ConfigHelpers'
import { FadeUp, MaskLine, MotionScope } from './Reveal'
import PillLink from './PillLink'

const CATEGORIES = [
  { labelKey: 'faq_cat1', items: [1, 2, 3, 4, 5, 6] },
  { labelKey: 'faq_cat2', items: [7, 8, 9] },
]

/*
 * Disclosure row. The answer opens by animating its grid row from 0fr to 1fr,
 * so it grows to its own height without measuring. A closed answer is inert:
 * out of the tab order and hidden from screen readers.
 */
function Question({ question, answer, isOpen, onToggle }) {
  const id = useId()

  return (
    <div className="border-b border-line">
      <h4>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={isOpen}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-5 text-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-text"
        >
          <span className="text-base font-semibold leading-snug text-dark transition-colors duration-200 group-hover:text-primary-text lg:text-lg">
            {question}
          </span>
          <span
            aria-hidden="true"
            className={`grid size-9 shrink-0 place-items-center rounded-full border border-line text-primary-text transition-[transform,background-color,border-color] duration-300 ease-[var(--ease-out)] motion-reduce:transition-none ${isOpen ? 'rotate-45 border-primary-text/40 bg-primary-soft' : ''}`}
          >
            <Plus weight="bold" className="size-4" />
          </span>
        </button>
      </h4>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out)] motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <p className="max-w-[62ch] pb-6 pe-12 leading-relaxed text-body">{answer}</p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openKey, setOpenKey] = useState(null)
  const { t } = useLang()
  const hasDirect = LINKS.whatsapp || LINKS.tel

  return (
    <MotionScope>
      <section id="faq" className="bg-card py-20 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-y-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-x-10 lg:px-8">
          {/* Side column: heading and the direct line. Sticky on desktop; on phones the
              direct line moves below the questions (the wrappers dissolve into the grid). */}
          <div className="contents lg:col-span-4 lg:row-start-1 lg:block">
            <div className="contents lg:sticky lg:top-28 lg:block">
              <div className="order-1">
                <h2 className="text-4xl font-semibold leading-[1.08] tracking-tight text-dark text-balance sm:text-5xl">
                  <MaskLine inView>{t('faq_heading')}</MaskLine>
                </h2>
                <FadeUp as="p" delay={0.12} className="mt-5 max-w-[40ch] text-lg leading-relaxed text-body">
                  {t('faq_subtitle')}
                </FadeUp>
              </div>

              {hasDirect && (
                <FadeUp delay={0.18} className="order-3 border-t border-line pt-6 lg:mt-14">
                  <h3 className="text-lg font-semibold text-dark">{t('still_questions')}</h3>
                  <p className="mt-1.5 max-w-[40ch] leading-relaxed text-body">{t('faq_cta_sub')}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
                    {LINKS.whatsapp && (
                      <PillLink href={LINKS.whatsapp} icon={WhatsappLogo} target="_blank" rel="noopener noreferrer">
                        {t('contact_whatsapp')}
                      </PillLink>
                    )}
                    {LINKS.tel && (
                      <a
                        href={LINKS.tel}
                        className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-primary-text underline decoration-primary-text/30 underline-offset-[7px] transition-colors duration-200 hover:decoration-primary-text focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-text"
                      >
                        <Phone weight="duotone" className="size-4 shrink-0" aria-hidden="true" />
                        {t('faq_call')}
                        <span className="sr-only">
                          {' '}
                          <bdi dir="ltr">{CONTACT.phone}</bdi>
                        </span>
                      </a>
                    )}
                  </div>
                </FadeUp>
              )}
            </div>
          </div>

          <div className="order-2 lg:col-span-7 lg:col-start-6 lg:row-start-1">
            {CATEGORIES.map((cat, ci) => (
              <FadeUp key={cat.labelKey} delay={ci * 0.06} className={ci > 0 ? 'mt-12' : ''}>
                <h3 className="border-b border-line pb-3 text-sm font-semibold text-primary-text">{t(cat.labelKey)}</h3>
                {cat.items.map((n) => {
                  const key = `faq-${n}`
                  return (
                    <Question
                      key={key}
                      question={t(`faq_q${n}`)}
                      answer={t(`faq_a${n}`)}
                      isOpen={openKey === key}
                      onToggle={() => setOpenKey(openKey === key ? null : key)}
                    />
                  )
                })}
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </MotionScope>
  )
}
