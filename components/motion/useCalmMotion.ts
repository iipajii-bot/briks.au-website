'use client'

import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

/**
 * True when the visitor prefers reduced motion, but only after the first render.
 * The server can't know the setting, so reading it during hydration makes the
 * server and browser HTML disagree and can leave elements stuck invisible.
 */
export function useCalmMotion(): boolean {
  const reduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted && !!reduced
}
