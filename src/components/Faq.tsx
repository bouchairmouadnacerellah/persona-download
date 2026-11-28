import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Icon } from './Icon'

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const base = useId()
  const reduce = useReducedMotion()
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it, i) => {
        const isOpen = open === i
        const pid = `${base}-p-${i}`
        const bid = `${base}-b-${i}`
        return (
          <div key={it.q}>
            <h3>
              <button id={bid} type="button" aria-expanded={isOpen} aria-controls={pid}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-start text-lg font-medium text-mist hover:text-white">
                <span>{it.q}</span>
                <Icon name="chevron" className={`shrink-0 text-violet transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={pid} role="region" aria-labelledby={bid}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.25 }}
                  style={{ overflow: 'hidden' }}>
                  <p className="max-w-3xl pb-6 text-dim">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
