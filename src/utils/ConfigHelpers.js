import { CONTACT, GALLERY } from '../data/Config'

const digits = (value) => value.replace(/\D/g, '')

/*
 * Links built from the values in src/data/Config.js. An empty value in the
 * config gives an empty string here, so components can hide that control.
 * A phone number written with + dials internationally; without it, it dials as written.
 */
export const LINKS = {
  tel: CONTACT.phone ? `tel:${CONTACT.phone.trim().startsWith('+') ? '+' : ''}${digits(CONTACT.phone)}` : '',
  whatsapp: CONTACT.whatsapp ? `https://wa.me/${digits(CONTACT.whatsapp)}` : '',
  email: CONTACT.email ? `mailto:${CONTACT.email}` : '',
  instagram: CONTACT.instagram ? `https://instagram.com/${CONTACT.instagram}` : '',
  tiktok: CONTACT.tiktok ? `https://www.tiktok.com/@${CONTACT.tiktok}` : '',
}

// Gallery categories the clinic has switched on and that have photos listed.
export const VISIBLE_GALLERY = GALLERY.filter((group) => group.show && group.photos.length > 0)

// Picks the current language from a { en, ar } config value, falling back to English.
export function pick(value, lang) {
  if (value == null) return ''
  if (typeof value !== 'object' || Array.isArray(value)) return value
  return value[lang] ?? value.en ?? ''
}
