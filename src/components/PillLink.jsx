import { ArrowUpRight } from '@phosphor-icons/react'

// Primary call to action shared across the page: a full pill with an icon nested
// in its own circle at the inline end. A link when given `href`, otherwise a button
// (pass `type="submit"`, `disabled` and so on through the rest props).
// `icon` swaps the arrow; only the arrow mirrors in RTL, brand marks never do.
export default function PillLink({ href, onClick, icon: Icon = ArrowUpRight, className = '', children, ...rest }) {
  const Tag = href ? 'a' : 'button'
  const mirror = Icon === ArrowUpRight ? 'rtl:-scale-x-100' : ''
  return (
    <Tag
      href={href}
      onClick={onClick}
      className={`pill-link group inline-flex items-center justify-between gap-4 whitespace-nowrap rounded-full bg-primary py-2 pe-2 ps-7 text-[0.95rem] font-semibold text-primary-fg hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-text ${className}`}
      {...rest}
    >
      {children}
      <span className="pill-arrow grid size-10 shrink-0 place-items-center rounded-full bg-primary-fg/15">
        <Icon weight="bold" className={`size-4 ${mirror}`} aria-hidden="true" />
      </span>
    </Tag>
  )
}
