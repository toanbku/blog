'use client'

import { createContext, useContext, type ReactNode } from 'react'

// A clickable command, so the whole terminal works without a keyboard.

export const RunCtx = createContext<(cmd: string) => void>(() => {})

export function Cmd({ run, children }: { run: string; children?: ReactNode }) {
  const exec = useContext(RunCtx)
  return (
    <button type='button' className='cmd' onClick={() => exec(run)}>
      {children ?? run}
    </button>
  )
}
