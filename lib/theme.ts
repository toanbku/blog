// Light / dark theme. The choice is saved per reader; with no choice we follow the system.

export type Theme = 'light' | 'dark'

const KEY = 'theme'
export const THEME_COLOR: Record<Theme, string> = { dark: '#0e0e0d', light: '#f7f4ec' }

// Runs in <head> before the first paint, so a light-theme reader never sees a dark flash.
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('${KEY}');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t}catch(e){}})()`

export const getTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'

export function subscribeTheme(onChange: () => void) {
  const mo = new MutationObserver(onChange)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => mo.disconnect()
}

/** Switch theme. `from` is where the click happened: the new theme grows out of it. */
export function setTheme(theme: Theme, from?: { x: number; y: number }) {
  try {
    localStorage.setItem(KEY, theme)
  } catch {}
  const root = document.documentElement
  if (root.dataset.theme === theme) return

  const apply = () => {
    root.dataset.theme = theme
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((m) => m.setAttribute('content', THEME_COLOR[theme]))
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()

  if (!document.startViewTransition) {
    root.classList.add('theme-fade')
    apply()
    setTimeout(() => root.classList.remove('theme-fade'), 400)
    return
  }

  const x = from?.x ?? innerWidth - 24
  const y = from?.y ?? 24
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  root.classList.add('theme-vt')
  const vt = document.startViewTransition(apply)
  vt.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        {
          duration: 600,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
          pseudoElement: '::view-transition-new(root)'
        }
      )
    )
    .catch(() => {})
  vt.finished.finally(() => root.classList.remove('theme-vt'))
}
