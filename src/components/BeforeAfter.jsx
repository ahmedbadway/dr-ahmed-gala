import { handleImageError } from '../utils/imageHelper'
import { useLang } from '../context/languageStore'
import { pick, VISIBLE_GALLERY } from '../utils/ConfigHelpers'
import { ClipReveal, FadeUp, MaskLine, MotionScope } from './Reveal'

const BASE = import.meta.env.BASE_URL

/*
 * Only categories switched on in src/data/Config.js are rendered, so a folder
 * without real patient photos never shows up as if it had results. The photos
 * are before/after composites with burned-in labels: the 4:5 frame matches
 * their shape, so nothing is cropped. Phones get a swipeable row, wider
 * screens a three-up grid.
 */
function Category({ group, lang, t }) {
  const title = pick(group.title, lang)

  return (
    <div className="mt-14 md:mt-20">
      <FadeUp as="h3" className="border-t border-line pt-5 text-xl font-semibold text-dark">
        {title}
      </FadeUp>
      <ul className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
        {group.photos.map((file, i) => (
          <li key={file} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto">
            <ClipReveal inView delay={i * 0.08} className="relative aspect-[4/5]" innerClassName="bg-line">
              <img
                src={`${BASE}images/before-after/${group.folder}/${file}`}
                alt={`${title}, ${t('ba_photo_alt')} ${i + 1}`}
                width={800}
                height={1000}
                loading="lazy"
                decoding="async"
                onError={handleImageError}
                className="h-full w-full object-cover"
              />
            </ClipReveal>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function BeforeAfter() {
  const { t, lang } = useLang()

  if (VISIBLE_GALLERY.length === 0) return null

  return (
    <MotionScope>
      <section id="gallery" className="bg-cream py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-semibold leading-[1.08] tracking-tight text-dark sm:text-5xl lg:text-6xl">
            <MaskLine inView>{t('ba_title1')}</MaskLine>
            <MaskLine inView delay={0.08} className="text-primary-text">
              {t('ba_title2')}
            </MaskLine>
          </h2>
          <FadeUp as="p" delay={0.12} className="mt-5 max-w-[52ch] text-lg leading-relaxed text-body">
            {t('ba_subtitle')}
          </FadeUp>

          {VISIBLE_GALLERY.map((group) => (
            <Category key={group.folder} group={group} lang={lang} t={t} />
          ))}
        </div>
      </section>
    </MotionScope>
  )
}
