'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="flex flex-col gap-3">
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{eyebrow}</span>
      <h2 className="text-balance text-3xl font-black tracking-tight md:text-5xl">{title}</h2>
      <span aria-hidden="true" className="h-1 w-12 bg-foreground" />
    </Reveal>
  )
}
