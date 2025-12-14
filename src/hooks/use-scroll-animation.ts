"use client"

import { useRef } from 'react'
import { useInView } from 'framer-motion'

export function useScrollAnimation(once = true) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once, amount: 0.3 })

  return { ref, isInView }
}
