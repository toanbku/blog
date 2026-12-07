'use client'

import { useSyncExternalStore } from 'react'
import { type Theme, getTheme, setTheme, subscribeTheme } from '@/lib/theme'

export function useTheme(): Theme {
  return useSyncExternalStore(subscribeTheme, getTheme, () => 'dark')
}

/** Shows the theme you'd switch to, e.g. "light" while the page is dark. */
export function ThemeToggle() {
  const theme = useTheme()
  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type='button'
      className='theme-toggle'
      aria-label={`Switch to ${next} theme`}
      onClick={(e) => {
        e.stopPropagation()
        const b = e.currentTarget.getBoundingClientRect()
        setTheme(next, { x: b.left + b.width / 2, y: b.top + b.height / 2 })
      }}
    >
      [{next}]
    </button>
  )
}
