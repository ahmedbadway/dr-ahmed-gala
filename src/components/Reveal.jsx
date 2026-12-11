import { LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react'
import { EASE } from '../utils/Easing'

/*
 * Shared motion vocabulary for the redesigned sections (Hero, About, Services,
 * Testimonials, Before & After, FAQ, Contact), so they all move the same way:
 * one easing, one viewport rule, vertical moves only
 * (nothing to mirror in RTL). With reduced motion every helper renders the
 * element in its final state, with no animation at all.
 *
 * In-view reveals are always triggered by an element that is itself visible.
 * An element hidden behind a mask or a clip-path never intersects the
 * viewport, so its own whileInView would never fire. The visible wrapper
 * carries the trigger; the hidden child follows through variants.
 */
const IN_VIEW = { once: true, amount: 0.25 }

/*
 * Loads only Motion's DOM animation features (animate, exit, variants, hover/tap/
 * focus/in-view) instead of the full `motion` component. Wrap each section in it
 * and use `m.*` elements inside; `strict` throws if a full `motion.*` sneaks in.
 */
export function MotionScope({ children }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  )
}

// When a reveal plays: on mount (above the fold) or when scrolled into view.
function trigger(inView) {
  return inView
    ? { initial: 'hidden', whileInView: 'shown', viewport: IN_VIEW }
    : { initial: 'hidden', animate: 'shown' }
}

// Supporting text: a short rise with a fade.
export function FadeUp({ as = 'div', delay = 0, y = 16, inView = true, className, children, ...rest }) {
  const reduce = useReducedMotion()
  const Tag = m[as]
  const motionProps = reduce
    ? {}
    : {
        ...trigger(inView),
        variants: {
          hidden: { opacity: 0, y },
          shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay } },
        },
      }
  return (
    <Tag className={className} {...motionProps} {...rest}>
      {children}
    </Tag>
  )
}

// Headline line: slides up from behind a mask. The mask reaches 0.2em past the line box (negative
// margins cancel it in layout) so descenders and Arabic dots are never clipped once it settles.
export function MaskLine({ delay = 0, inView = false, className = '', children }) {
  const reduce = useReducedMotion()
  if (reduce) return <span className={`block ${className}`}>{children}</span>
  return (
    <m.span {...trigger(inView)} className={`-my-[0.2em] block overflow-hidden py-[0.2em] ${className}`}>
      <m.span
        className="block"
        variants={{
          hidden: { y: '125%' },
          shown: { y: '0%', transition: { duration: 0.85, ease: EASE, delay } },
        }}
      >
        {children}
      </m.span>
    </m.span>
  )
}

/*
 * Photo frame, uncovered from the bottom edge up. `className` sizes the frame
 * (it must be positioned); the photo goes inside the clipped inner layer.
 * Children may define `hidden` / `shown` variants to move with the reveal.
 */
export function ClipReveal({ delay = 0, inView = false, className = '', innerClassName = '', children }) {
  const reduce = useReducedMotion()
  const inner = `absolute inset-0 overflow-hidden ${innerClassName}`
  if (reduce) {
    return (
      <div className={className}>
        <div className={inner}>{children}</div>
      </div>
    )
  }
  return (
    <m.div {...trigger(inView)} className={className}>
      <m.div
        className={inner}
        variants={{
          hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
          shown: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.05, ease: EASE, delay } },
        }}
      >
        {children}
      </m.div>
    </m.div>
  )
}
