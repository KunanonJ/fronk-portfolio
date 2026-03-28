'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type HeroSectionProps = {
  lines: ReactNode[]
}

export function HeroSection(props: HeroSectionProps): React.ReactElement {
  const { lines } = props
  const reduceMotion = useReducedMotion()

  return (
    <div className="space-y-2">
      {lines.map((line, index) => (
        <motion.div
          key={index}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: index * 0.08 }}
        >
          {line}
        </motion.div>
      ))}
    </div>
  )
}
