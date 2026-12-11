import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { Syringe, Sparkle, Plant, Drop, Microscope, HairDryer, Check, X, ArrowUpRight } from '@phosphor-icons/react'
import { handleImageError } from '../utils/imageHelper'
import { useLang } from '../context/languageStore'
import { FadeUp, MaskLine, MotionScope } from './Reveal'
import { EASE } from '../utils/Easing'
import PillLink from './PillLink'

const BASE = import.meta.env.BASE_URL

/*
 * Editorial grid: two mirrored blocks, each one large tile beside two stacked small ones.
 *   Mobile (2 cols): small tiles share a row, large tiles take the full width.
 *   md+ (12 cols):   [1][3 3]    rows 1-2
 *                    [2][3 3]
 *                    [4 4][5]   rows 3-4
 *                    [4 4][6]
 * Grid lines count from the inline start, so RTL mirrors the layout by itself.
 * `crop` is the object-position that keeps the subject in frame (and burned-in
 * text out of it) for each tile shape.
 */
const SERVICES = [
  { img: `${BASE}images/services/fillers.png`, Icon: Syringe, titleKey: 'svc1_title', descKey: 'svc1_desc',
    size: 'small', crop: '50% 50%', place: 'md:col-span-5 md:col-start-1 md:row-start-1',
    details: ['Cheek & jawline contouring','Nasolabial fold correction','Under-eye (tear trough) filler','Non-surgical rhinoplasty','Chin augmentation'] },
  { img: `${BASE}images/services/antiaging.png`, Icon: Sparkle, titleKey: 'svc2_title', descKey: 'svc2_desc',
    size: 'small', crop: '50% 45%', place: 'md:col-span-5 md:col-start-1 md:row-start-2',
    details: ['Forehead & frown lines','Crow\'s feet treatment','Brow lift & shaping','Masseter slimming (jaw Botox)','Lip flip & gummy smile correction'] },
  { img: `${BASE}images/services/skin.jpg`, Icon: Plant, titleKey: 'svc3_title', descKey: 'svc3_desc',
    size: 'large', crop: '50% 45%', place: 'md:col-span-7 md:col-start-6 md:row-start-1 md:row-span-2',
    details: ['Sculptra (poly-L-lactic acid)','Radiesse (calcium hydroxyapatite)','Gradual, natural-looking results','Long-lasting effect (12–24 months)','Full-face or targeted application'] },
  { img: `${BASE}images/services/facial.jpg`, Icon: Drop, titleKey: 'svc4_title', descKey: 'svc4_desc',
    size: 'large', crop: '50% 70%', place: 'md:col-span-7 md:col-start-1 md:row-start-3 md:row-span-2',
    details: ['Profhilo & Juvederm Volite','Vitamin & antioxidant cocktails','Deep skin hydration','Pore minimising & glow boost','Face, neck, hands & décolletage'] },
  { img: `${BASE}images/services/skin2.jpg`, Icon: Microscope, titleKey: 'svc5_title', descKey: 'svc5_desc',
    size: 'small', crop: '50% 46%', place: 'md:col-span-5 md:col-start-8 md:row-start-3',
    details: ['Laser resurfacing & pigmentation','Chemical peels (superficial to deep)','Microneedling with PRP','Acne & post-acne scar revision','Personalised medical skincare plan'] },
  { img: `${BASE}images/services/hair.JPG`, Icon: HairDryer, titleKey: 'svc6_title', descKey: 'svc6_desc',
    size: 'small', crop: '50% 10%', place: 'md:col-span-5 md:col-start-8 md:row-start-4',
    details: ['PRP (Platelet-Rich Plasma) therapy','Scalp mesotherapy','Hair loss diagnosis & blood tests','Topical & oral treatment plans','Maintenance & follow-up sessions'] },
]

const TILE_SHAPE = {
  small: 'col-span-1 aspect-[4/5] md:aspect-auto',
  large: 'col-span-2 aspect-[5/4] md:aspect-auto',
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

function ServiceDialog({ service, onClose, t }) {
  const reduce = useReducedMotion()
  const dialogRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.querySelector(FOCUSABLE)?.focus()

    // Escape closes; Tab stays inside the dialog.
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key !== 'Tab') return
      const items = [...dialog.querySelectorAll(FOCUSABLE)]
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  const panelMotion = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { opacity: 0, scale: 0.96, y: 8 }, animate: { opacity: 1, scale: 1, y: 0 }, exit: { opacity: 0, scale: 0.98 } }

  return (
    <m.div
      className="fixed inset-0 z-modal flex items-center justify-center p-4"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.2, ease: EASE }}
    >
      <div className="absolute inset-0 bg-scrim/70" aria-hidden="true" />
      <m.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        {...panelMotion}
        transition={{ duration: 0.24, ease: EASE }}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto bg-card shadow-2xl"
      >
        <div className="relative h-56 overflow-hidden">
          <img
            src={service.img}
            alt=""
            onError={(e) => handleImageError(e, t(service.titleKey))}
            style={{ objectPosition: service.crop }}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-scrim/85 via-scrim/20 to-transparent" aria-hidden="true" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="pill-link absolute end-3 top-3 grid size-10 place-items-center rounded-full bg-card/90 text-dark hover:bg-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-photo"
          >
            <X weight="bold" className="size-4" aria-hidden="true" />
          </button>
          <div className="absolute inset-x-5 bottom-4 flex items-center gap-3 text-photo">
            <service.Icon className="size-6 shrink-0" weight="duotone" aria-hidden="true" />
            <h3 id={titleId} className="text-xl font-semibold leading-snug text-photo">{t(service.titleKey)}</h3>
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <p className="leading-relaxed text-body">{t(service.descKey)}</p>
          <p className="mt-7 text-sm font-semibold text-dark">{t('services_included')}</p>
          <ul className="mt-3 divide-y divide-line border-t border-line">
            {service.details.map((d) => (
              <li key={d} className="flex items-start gap-3 py-2.5 text-sm text-body">
                <Check className="mt-0.5 size-4 shrink-0 text-primary-text" weight="bold" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>
          <PillLink href="#contact" onClick={onClose} className="mt-8 w-full">
            {t('services_book')}
          </PillLink>
        </div>
      </m.div>
    </m.div>
  )
}

function ServiceTile({ service, index, onOpen, t }) {
  const reduce = useReducedMotion()
  const descId = useId()
  const large = service.size === 'large'

  return (
    <FadeUp as="li" delay={(index % 2) * 0.08} className={`${TILE_SHAPE[service.size]} ${service.place}`}>
      <button
        type="button"
        onClick={(e) => onOpen(service, e.currentTarget)}
        aria-haspopup="dialog"
        aria-describedby={descId}
        className="svc-tile group relative block h-full w-full overflow-hidden bg-line text-start focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-photo"
      >
        {/* Photo settles from a slight zoom as the tile arrives; hover adds its own zoom on the inner image. */}
        <m.span
          className="absolute inset-0 block"
          initial={reduce ? false : { scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <img
            src={service.img}
            alt=""
            loading="lazy"
            onError={(e) => handleImageError(e, t(service.titleKey))}
            style={{ objectPosition: service.crop }}
            className="svc-img h-full w-full object-cover"
          />
        </m.span>

        <span className="absolute inset-0 bg-gradient-to-t from-scrim/85 via-scrim/25 to-transparent" aria-hidden="true" />
        <span className="svc-scrim-hover absolute inset-0 bg-scrim/70" aria-hidden="true" />

        {/* Revealed on hover / keyboard focus (fine pointers). Screen readers get it via aria-describedby. */}
        <span id={descId} className={`svc-reveal absolute inset-x-0 top-0 p-5 lg:p-7 ${large ? 'max-w-md' : ''}`}>
          <span className={`block text-sm leading-relaxed text-photo ${large ? 'lg:text-base' : 'line-clamp-4'}`}>
            {t(service.descKey)}
          </span>
          <span className="mt-3 block text-xs font-semibold text-photo underline decoration-photo/40 underline-offset-4">
            {t('services_view')}
          </span>
        </span>

        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5 lg:p-7">
          <span className={`font-semibold leading-snug text-photo ${large ? 'text-xl md:text-2xl lg:text-3xl' : 'text-[0.95rem] md:text-lg lg:text-xl'}`}>
            {t(service.titleKey)}
          </span>
          <ArrowUpRight weight="bold" className="svc-arrow mb-1 size-5 shrink-0 text-photo rtl:-scale-x-100" aria-hidden="true" />
        </span>
      </button>
    </FadeUp>
  )
}

export default function Services() {
  const [selected, setSelected] = useState(null)
  const triggerRef = useRef(null)
  const { t } = useLang()

  const open = useCallback((service, trigger) => {
    triggerRef.current = trigger
    setSelected(service)
  }, [])

  // Focus goes back to the tile that opened the dialog.
  const close = useCallback(() => {
    setSelected(null)
    triggerRef.current?.focus()
  }, [])

  return (
    <MotionScope>
      <section id="services" className="bg-cream py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-semibold leading-[1.08] tracking-tight text-dark sm:text-5xl lg:text-6xl">
            <MaskLine inView>{t('services_title')}</MaskLine>
          </h2>
          <FadeUp as="p" delay={0.12} className="mt-5 max-w-[52ch] text-lg leading-relaxed text-body">
            {t('services_subtitle')}
          </FadeUp>

          <ul className="mt-12 grid grid-cols-2 gap-2 md:mt-16 md:auto-rows-[15rem] md:grid-cols-12 md:gap-3 lg:auto-rows-[18rem]">
            {SERVICES.map((s, i) => (
              <ServiceTile key={s.titleKey} service={s} index={i} onOpen={open} t={t} />
            ))}
          </ul>
        </div>

        <AnimatePresence>
          {selected && <ServiceDialog key={selected.titleKey} service={selected} onClose={close} t={t} />}
        </AnimatePresence>
      </section>
    </MotionScope>
  )
}
