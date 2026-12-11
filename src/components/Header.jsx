import { useState, useEffect, useRef } from 'react'
import { Globe, Check, CaretDown, CircleHalf } from '@phosphor-icons/react'
import { useLang } from '../context/languageStore'
import { useTheme } from '../utils/themeStore'
import { CONTACT } from '../data/Config'
import { LINKS, VISIBLE_GALLERY } from '../utils/ConfigHelpers'

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
]

function LangDropdown({ lang, setLang, t }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative" dir="ltr">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Select language"
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-dark hover:bg-dark/5 transition-colors duration-200"
      >
        <Globe className="w-4 h-4 text-primary-text" weight="duotone" />
        <span className="text-xs font-semibold text-muted">{lang.toUpperCase()}</span>
        <CaretDown className={`w-3 h-3 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute top-full mt-2 end-0 w-44 bg-card rounded-2xl shadow-xl border border-line overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-line">
            <p className="text-xs font-bold text-muted tracking-wide">{t('lang_choose')}</p>
          </div>
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code); setOpen(false) }}
              className={`w-full flex items-center justify-between px-4 py-3 text-sm transition-colors duration-150 ${
                lang === l.code
                  ? 'bg-primary-soft text-primary-text font-semibold'
                  : 'text-dark hover:bg-dark/5'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span>{l.label}</span>
                <span className="text-xs font-bold text-muted">{l.code.toUpperCase()}</span>
              </span>
              {lang === l.code && <Check className="w-4 h-4 text-primary-text" weight="bold" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Theme switch: a half-filled disc that turns over when the mode changes.
// Sits beside the language switch and shares its button shape.
function ThemeToggle({ t }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t(isDark ? 'theme_to_light' : 'theme_to_dark')}
      title={t(isDark ? 'theme_to_light' : 'theme_to_dark')}
      className="flex items-center justify-center w-9 h-9 rounded-lg text-primary-text hover:bg-dark/5 transition-colors duration-200"
    >
      <span className={`flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isDark ? 'rotate-180' : ''}`}>
        <CircleHalf className="w-5 h-5" weight="duotone" />
      </span>
    </button>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { lang, setLang, t } = useLang()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: t('nav_about'),    href: '#about' },
    { label: t('nav_services'), href: '#services' },
    // The gallery section only renders when Config.js switches on at least one category.
    VISIBLE_GALLERY.length > 0 && { label: t('nav_gallery'), href: '#gallery' },
    { label: t('faq_title'),    href: '#faq' },
    { label: t('nav_contact'),  href: '#contact' },
  ].filter(Boolean)

  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur-md transition-shadow duration-300"
      style={{ boxShadow: scrolled ? 'var(--shadow-header)' : 'none' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">

        {/* Logo — always LTR */}
        <a href="#" className="flex items-center gap-2 flex-shrink-0" dir="ltr">
          <img src={`${import.meta.env.BASE_URL}images/team/doctor.jpeg`} alt="Dr. Ahmed Galal" style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover', objectPosition: 'center 10%' }} />
          <span className="font-bold text-primary-text text-lg tracking-tight">Dr. Ahmed Galal</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}
              className="text-sm font-medium text-dark hover:text-primary-text transition-colors duration-200">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop right controls — always LTR so switcher stays consistent */}
        <div className="hidden md:flex items-center gap-3" dir="ltr">
          <LangDropdown lang={lang} setLang={setLang} t={t} />
          <ThemeToggle t={t} />
          {LINKS.tel && (
            <a href={LINKS.tel} className="text-sm font-medium text-primary-text hover:underline hidden lg:block">
              {CONTACT.phone}
            </a>
          )}
          <a href="#contact" className="bg-primary text-primary-fg text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-primary-hover transition-colors duration-200">
            {t('nav_cta')}
          </a>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-1" dir="ltr">
          <LangDropdown lang={lang} setLang={setLang} t={t} />
          <ThemeToggle t={t} />
          <button className="p-2 rounded-lg hover:bg-dark/5" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <div className="w-5 h-0.5 bg-dark mb-1.5" />
            <div className="w-5 h-0.5 bg-dark mb-1.5" />
            <div className="w-5 h-0.5 bg-dark" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-card border-t border-line px-4 pb-4">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
              className="block py-3 text-sm font-medium text-dark hover:text-primary-text border-b border-line-soft">
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}
            className="block mt-3 bg-primary text-primary-fg text-sm font-semibold px-5 py-2.5 rounded-lg text-center">
            {t('nav_cta')}
          </a>
        </div>
      )}
    </header>
  )
}
