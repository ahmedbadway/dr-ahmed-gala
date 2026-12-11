import { useSyncExternalStore } from 'react'

// Theme source of truth is <html data-theme>. The inline script in index.html sets it
// before first paint; this module only reads, flips and persists it.
const STORAGE_KEY = 'theme'
// Browser chrome colors (cannot read CSS variables): match --surface in index.css.
const CHROME_COLOR = { light: '#f9f7f4', dark: '#121a1a' }
const listeners = new Set()

export function getTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function setTheme(next) {
  document.documentElement.dataset.theme = next
  try { localStorage.setItem(STORAGE_KEY, next) } catch { /* private mode: keep in memory */ }
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', CHROME_COLOR[next]))
  listeners.forEach((l) => l())
}

function subscribe(cb) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => 'light')
  return { theme, toggleTheme: () => setTheme(theme === 'dark' ? 'light' : 'dark') }
}
