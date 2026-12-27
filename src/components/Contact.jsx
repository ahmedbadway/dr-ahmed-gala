import { useEffect, useId, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { ArrowUpRight, CaretDown, CheckCircle, CircleNotch, Clock, WhatsappLogo } from '@phosphor-icons/react'
import { useLang } from '../context/languageStore'
import { CLINICS, CONTACT } from '../data/Config'
import { LINKS, pick } from '../utils/ConfigHelpers'
import { FadeUp, MaskLine, MotionScope } from './Reveal'
import PillLink from './PillLink'

const EMAILJS_SERVICE  = 'ahmedbooks'
const EMAILJS_TEMPLATE = 'template_u81hvqb'
const EMAILJS_KEY      = 'ju5jjkSKHDueNCnrd'

const TREATMENT_KEYS = ['treat_opt1', 'treat_opt2', 'treat_opt3', 'treat_opt4', 'treat_opt5', 'treat_opt6']
const EMPTY_FORM = { name: '', phone: '', email: '', treatment: '', message: '' }

// One request per visitor every 30 seconds, and none from automated browsers.
const SEND_OPTIONS = {
  publicKey: EMAILJS_KEY,
  blockHeadless: true,
  limitRate: { id: 'booking', throttle: 30000 },
}
const TOO_MANY_REQUESTS = 429

const FIELD =
  'block w-full border border-muted/80 bg-cream px-4 text-dark transition-[border-color,box-shadow] duration-200 placeholder:text-muted focus:border-primary-text focus:outline-none focus:ring-2 focus:ring-primary-text/20'
const LABEL = 'mb-2 block text-sm font-semibold text-dark'
const TEXT_LINK =
  'font-semibold text-primary-text underline decoration-primary-text/30 underline-offset-[6px] transition-colors duration-200 hover:decoration-primary-text focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-text'

function Field({ label, id, children }) {
  return (
    <div>
      <label htmlFor={id} className={LABEL}>{label}</label>
      {children}
    </div>
  )
}

function BookingForm({ t }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState('idle')
  const doneRef = useRef(null)
  const trapRef = useRef(null)
  const id = useId()
  const sending = status === 'sending'

  // Move focus to the confirmation so keyboard and screen reader users land on it.
  useEffect(() => {
    if (status === 'success') doneRef.current?.focus()
  }, [status])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Hidden field: people never see it, automated senders fill it in.
    if (trapRef.current?.value) {
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      await emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, { ...form }, SEND_OPTIONS)
      setStatus('success')
      setForm(EMPTY_FORM)
    } catch (error) {
      setStatus(error?.status === TOO_MANY_REQUESTS ? 'wait' : 'error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex min-h-[28rem] flex-col items-start justify-center">
        <CheckCircle weight="duotone" className="size-12 text-primary-text" aria-hidden="true" />
        <h3 ref={doneRef} tabIndex={-1} className="mt-5 text-2xl font-semibold text-dark focus:outline-none">
          {t('contact_success_h')}
        </h3>
        <p className="mt-2 max-w-[40ch] leading-relaxed text-body">{t('contact_success_p')}</p>
        <button type="button" onClick={() => setStatus('idle')} className={`mt-8 text-[0.95rem] ${TEXT_LINK}`}>
          {t('contact_btn_again')}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} aria-busy={sending} className="grid gap-5 sm:grid-cols-2">
      <input ref={trapRef} type="text" name="contact_ref" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <Field label={t('contact_lbl_name')} id={`${id}-name`}>
        <input id={`${id}-name`} type="text" name="name" required maxLength={80} autoComplete="name"
          value={form.name} onChange={handleChange} placeholder={t('contact_ph_name')} className={`${FIELD} h-12`} />
      </Field>
      <Field label={t('contact_lbl_phone')} id={`${id}-phone`}>
        <input id={`${id}-phone`} type="tel" name="phone" required maxLength={20} autoComplete="tel" inputMode="tel" dir="ltr"
          value={form.phone} onChange={handleChange} placeholder={t('contact_ph_phone')} className={`${FIELD} h-12 rtl:text-end`} />
      </Field>
      <div className="sm:col-span-2">
        <Field label={t('contact_lbl_email')} id={`${id}-email`}>
          <input id={`${id}-email`} type="email" name="email" maxLength={120} autoComplete="email" dir="ltr"
            value={form.email} onChange={handleChange} placeholder={t('contact_ph_email')} className={`${FIELD} h-12 rtl:text-end`} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field label={t('contact_lbl_treat')} id={`${id}-treat`}>
          <div className="relative">
            <select id={`${id}-treat`} name="treatment" value={form.treatment} onChange={handleChange}
              className={`${FIELD} h-12 cursor-pointer appearance-none pe-11`}>
              <option value="">{t('contact_ph_treat')}</option>
              {TREATMENT_KEYS.map((key) => (
                <option key={key} value={t(key)}>{t(key)}</option>
              ))}
            </select>
            <CaretDown weight="bold" className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          </div>
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field label={t('contact_lbl_msg')} id={`${id}-msg`}>
          <textarea id={`${id}-msg`} name="message" rows={4} maxLength={1000}
            value={form.message} onChange={handleChange} placeholder={t('contact_ph_msg')} className={`${FIELD} resize-none py-3`} />
        </Field>
      </div>

      {(status === 'error' || status === 'wait') && (
        <div role="alert" className="bg-danger/10 px-4 py-3 text-sm leading-relaxed text-danger sm:col-span-2">
          {t(status === 'wait' ? 'contact_wait' : 'contact_error')}
          {LINKS.whatsapp && (
            <>
              {' '}
              <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                {t('contact_whatsapp')}
              </a>
            </>
          )}
        </div>
      )}

      <div className="pt-2 sm:col-span-2">
        <PillLink
          type="submit"
          disabled={sending}
          icon={sending ? CircleNotch : ArrowUpRight}
          className={`w-full sm:w-auto ${sending ? 'cursor-wait opacity-75 [&_svg]:motion-safe:animate-spin' : ''}`}
        >
          {sending ? t('contact_sending') : t('contact_btn_book')}
        </PillLink>
      </div>
    </form>
  )
}

function ClinicCard({ clinic, lang, t }) {
  return (
    <li className="py-6">
      <h4 className="text-lg font-semibold text-dark">{pick(clinic.name, lang)}</h4>
      <address className="mt-1 not-italic leading-relaxed text-body">
        {pick(clinic.address, lang).map((line) => (
          <span key={line} className="block">{line}</span>
        ))}
      </address>
      <ul className="mt-3 space-y-1">
        {pick(clinic.hours, lang).map((line) => (
          <li key={line} className="flex items-center gap-2 text-sm text-body">
            <Clock weight="duotone" className="size-4 shrink-0 text-primary-text" aria-hidden="true" />
            {line}
          </li>
        ))}
      </ul>
      {clinic.mapUrl && (
        <a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer"
          className={`mt-4 inline-flex items-center gap-1.5 text-sm ${TEXT_LINK}`}>
          {t('contact_directions')}
          <ArrowUpRight weight="bold" className="size-3.5 rtl:-scale-x-100" aria-hidden="true" />
        </a>
      )}
    </li>
  )
}

export default function Contact() {
  const { t, lang } = useLang()
  const socials = [
    LINKS.instagram && { href: LINKS.instagram, label: 'Instagram', handle: CONTACT.instagram },
    LINKS.tiktok && { href: LINKS.tiktok, label: 'TikTok', handle: CONTACT.tiktok },
  ].filter(Boolean)

  return (
    <MotionScope>
      <section id="contact" className="bg-cream py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-semibold leading-[1.08] tracking-tight text-dark sm:text-5xl lg:text-6xl">
            <MaskLine inView>{t('contact_title')}</MaskLine>
          </h2>
          <FadeUp as="p" delay={0.12} className="mt-5 max-w-[52ch] text-lg leading-relaxed text-body">
            {t('contact_subtitle')}
          </FadeUp>

          <div className="mt-12 grid gap-x-12 gap-y-14 md:mt-16 lg:grid-cols-12">
            {/* Booking form */}
            <FadeUp className="border border-line bg-card p-6 sm:p-8 lg:col-span-7 lg:self-start lg:p-10">
              <BookingForm t={t} />
            </FadeUp>

            {/* Clinics and direct lines */}
            <FadeUp delay={0.08} className="lg:col-span-5">
              <h3 className="text-xl font-semibold text-dark">{t('contact_info_h')}</h3>
              <p className="mt-2 max-w-[46ch] leading-relaxed text-body">{t('contact_info_p')}</p>

              <ul className="mt-6 divide-y divide-line border-y border-line">
                {CLINICS.map((clinic) => (
                  <ClinicCard key={clinic.name.en} clinic={clinic} lang={lang} t={t} />
                ))}
              </ul>

              {LINKS.whatsapp && (
                <PillLink href={LINKS.whatsapp} icon={WhatsappLogo} target="_blank" rel="noopener noreferrer" className="mt-8">
                  {t('contact_whatsapp')}
                </PillLink>
              )}

              <dl className="mt-8 grid gap-x-6 text-sm sm:grid-cols-[auto_1fr] sm:gap-y-3">
                {CONTACT.phone && (
                  <>
                    <dt className="mt-3 text-muted first:mt-0 sm:mt-0">{t('contact_phone_title')}</dt>
                    <dd>
                      <a href={LINKS.tel} className={TEXT_LINK}><bdi dir="ltr">{CONTACT.phone}</bdi></a>
                    </dd>
                  </>
                )}
                {CONTACT.email && (
                  <>
                    <dt className="mt-3 text-muted first:mt-0 sm:mt-0">{t('contact_email_title')}</dt>
                    <dd className="min-w-0">
                      <a href={LINKS.email} className={TEXT_LINK}><bdi dir="ltr">{CONTACT.email}</bdi></a>
                    </dd>
                  </>
                )}
                {socials.length > 0 && (
                  <>
                    <dt className="mt-3 text-muted first:mt-0 sm:mt-0">{t('contact_follow')}</dt>
                    <dd className="flex flex-wrap gap-x-5 gap-y-1">
                      {socials.map((s) => (
                        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                          {s.label}
                          <span className="sr-only"> <bdi dir="ltr">@{s.handle}</bdi></span>
                        </a>
                      ))}
                    </dd>
                  </>
                )}
              </dl>
            </FadeUp>
          </div>
        </div>
      </section>
    </MotionScope>
  )
}
