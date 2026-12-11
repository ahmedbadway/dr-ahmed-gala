import { useState } from 'react'
import { Phone, WhatsappLogo, InstagramLogo, X, ChatCircleDots } from '@phosphor-icons/react'
import { useLang } from '../context/languageStore'
import { LINKS } from '../utils/ConfigHelpers'

export default function FloatingChat() {
  const [open, setOpen] = useState(false)
  const { t } = useLang()

  return (
    <div className="fixed bottom-6 z-50 flex flex-col items-end gap-3" style={{ right: '1.5rem', left: 'auto' }} dir="ltr">
      {/* Popup */}
      {open && (
        <div className="bg-card rounded-2xl shadow-2xl border border-line p-4 w-52 flex flex-col gap-2 animate-[fadeInUp_0.2s_ease-out]">
          <p className="text-xs font-bold text-muted uppercase tracking-widest mb-1">{t('fc_contact')}</p>
          {LINKS.tel && (
            <a
              href={LINKS.tel}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-cream hover:bg-primary-soft transition-colors text-dark font-medium text-sm"
            >
              <Phone weight="fill" className="w-4 h-4 text-primary-text" /> {t('fc_call')}
            </a>
          )}
          {LINKS.whatsapp && (
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-cream hover:bg-primary-soft transition-colors text-dark font-medium text-sm"
            >
              <WhatsappLogo weight="fill" className="w-4 h-4 text-primary-text" /> {t('fc_whatsapp')}
            </a>
          )}
          {LINKS.instagram && (
            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-cream hover:bg-primary-soft transition-colors text-dark font-medium text-sm"
            >
              <InstagramLogo weight="fill" className="w-4 h-4 text-primary-text" /> {t('fc_instagram')}
            </a>
          )}
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat menu' : 'Open chat menu'}
        className="w-14 h-14 rounded-full bg-primary text-primary-fg shadow-lg hover:bg-primary-hover transition-colors flex items-center justify-center"
        style={{ transition: 'transform 0.2s ease', transform: open ? 'rotate(90deg)' : 'rotate(0deg)' }}
      >
        {open ? <X weight="bold" className="w-6 h-6" /> : <ChatCircleDots weight="fill" className="w-6 h-6" />}
      </button>
    </div>
  )
}
