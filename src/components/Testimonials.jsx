import { useId } from 'react'
import { Star } from '@phosphor-icons/react'
import { useLang } from '../context/languageStore'
import { REVIEWS } from '../data/Config'
import { pick } from '../utils/ConfigHelpers'
import { FadeUp, MaskLine, MotionScope } from './Reveal'

const ARABIC = /\p{Script=Arabic}/u

// Up to two initials from the name as written: "Sarah M." gives "SM", "سارة م." gives "س م".
// Arabic initials are kept apart with a zero-width non-joiner so the letters do not connect.
function initials(name) {
  const letters = name
    .split(/\s+/)
    .map((word) => word.replace(/[^\p{L}]/gu, '').charAt(0))
    .filter(Boolean)
    .slice(0, 2)
  return letters.join(ARABIC.test(letters[0] ?? '') ? '‌' : '').toUpperCase()
}

// Initials seal: a thin outer ring around a tinted disc. Decorative; the name is printed beside it.
function Monogram({ name }) {
  return (
    <span aria-hidden="true" className="block size-14 shrink-0 rounded-full border border-primary-text/25 p-1">
      <span className="grid size-full place-items-center rounded-full bg-primary-soft text-base font-medium tracking-[0.08em] text-primary-text">
        {initials(name)}
      </span>
    </span>
  )
}

function Rating({ stars, label }) {
  return (
    <span role="img" aria-label={label} className="mt-2 flex gap-0.5 text-accent-text">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} weight={i < stars ? 'fill' : 'regular'} className="size-3.5" aria-hidden="true" />
      ))}
    </span>
  )
}

export default function Testimonials() {
  const { t, lang } = useLang()
  const headingId = useId()

  if (!REVIEWS.show || REVIEWS.list.length === 0) return null

  return (
    <MotionScope>
      <section id="reviews" aria-labelledby={headingId} className="bg-card py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id={headingId} className="text-4xl font-semibold leading-[1.08] tracking-tight text-dark sm:text-5xl lg:text-6xl">
            <MaskLine inView>{t('test_title')}</MaskLine>
          </h2>
          <FadeUp as="p" delay={0.12} className="mt-5 max-w-[52ch] text-lg leading-relaxed text-body">
            {t('test_subtitle')}
          </FadeUp>

          {/* One review per row: the words lead, the patient sits at the inline start on wider screens. */}
          <ul className="mt-12 divide-y divide-line border-y border-line md:mt-16">
            {REVIEWS.list.map((review, i) => {
              const name = pick(review.name, lang)
              return (
                <FadeUp as="li" key={`${review.name.en}-${i}`} delay={(i % 2) * 0.06}>
                  <figure className="grid gap-6 py-9 md:grid-cols-12 md:gap-10 md:py-12">
                    <blockquote className="text-xl leading-relaxed text-dark text-pretty md:col-span-8 md:col-start-5 md:row-start-1 lg:text-[1.375rem]">
                      <p>{pick(review.text, lang)}</p>
                    </blockquote>
                    <figcaption className="flex items-center gap-4 md:col-span-4 md:col-start-1 md:row-start-1 md:flex-col md:items-start md:gap-5">
                      <Monogram name={name} />
                      <div>
                        <p className="font-semibold text-dark">{name}</p>
                        <p className="text-sm text-muted">{pick(review.treatment, lang)}</p>
                        <Rating stars={review.stars} label={t('test_rating').replace('{n}', review.stars)} />
                      </div>
                    </figcaption>
                  </figure>
                </FadeUp>
              )
            })}
          </ul>
        </div>
      </section>
    </MotionScope>
  )
}
