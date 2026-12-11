/** @type {import('tailwindcss').Config} */

// Every color reads a CSS variable defined in src/index.css (light + dark sets).
// `<alpha-value>` lets Tailwind opacity modifiers work: bg-primary/10, border-line/50.
const token = (name) => `oklch(var(--${name}) / <alpha-value>)`

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      // Layer scale: the sticky header and floating chat sit at z-50; dialogs open above both.
      zIndex: {
        modal: '60',
      },
      fontFamily: {
        sans: ['var(--font-latin)'],
      },
      colors: {
        primary: {
          DEFAULT: token('primary'),
          hover: token('primary-hover'),
          fg: token('primary-fg'),
          text: token('primary-text'),
          soft: token('primary-soft'),
          'soft-hover': token('primary-soft-hover'),
        },
        accent: {
          DEFAULT: token('accent'),
          text: token('accent-text'),
          fg: token('accent-fg'),
        },
        cream: token('surface'),   // page background
        dark: token('text'),       // strong text (flips to light in dark mode)
        card: token('card'),
        body: token('body'),
        muted: token('muted'),
        line: {
          DEFAULT: token('line'),
          soft: token('line-soft'),
        },
        footer: {
          DEFAULT: token('footer'),
          strong: token('footer-strong'),
          fg: token('footer-fg'),
          muted: token('footer-muted'),
        },
        danger: token('danger'),
        whatsapp: token('whatsapp'),
        instagram: {
          from: token('instagram-from'),
          via: token('instagram-via'),
          to: token('instagram-to'),
        },
        photo: token('photo-fg'),
        scrim: token('scrim'),
      },
    },
  },
  plugins: [],
}
