import { ArrowUpRight } from '@phosphor-icons/react'

// Primary call to action shared by Hero, About and the Services dialog:
// a full pill with the arrow nested in its own circle at the inline end.
export default function PillLink({ href, onClick, className = '', children }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`pill-link group inline-flex items-center justify-between gap-4 whitespace-nowrap rounded-full bg-primary py-2 pe-2 ps-7 text-[0.95rem] font-semibold text-primary-fg hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-text ${className}`}
    >
      {children}
      <span className="pill-arrow grid size-10 shrink-0 place-items-center rounded-full bg-primary-fg/15">
        <ArrowUpRight weight="bold" className="size-4 rtl:-scale-x-100" aria-hidden="true" />
      </span>
    </a>
  )
}
