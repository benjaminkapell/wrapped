import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/* The dopamine layer. This — not the model — is what people actually pay for,
 * which is worth being honest about. It is also about 40 lines. */

const PIECES = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  x: (Math.random() - 0.5) * 300,
  y: -120 - Math.random() * 220,
  r: Math.random() * 420 - 210,
  s: 0.5 + Math.random() * 0.7,
  d: Math.random() * 0.12,
}))

export default function Celebration({ pack, done }) {
  const [live, setLive] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setLive(false), done ? 2600 : 1400)
    return () => clearTimeout(t)
  }, [done])

  if (!live) return null

  return (
    <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
      <div className="absolute left-1/2 top-[45%]">
        {PIECES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute block h-2 w-2 rounded-[2px]"
            style={{ background: p.id % 3 === 0 ? pack.accent2 : pack.accent }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
            animate={{ x: p.x, y: p.y, rotate: p.r, scale: p.s, opacity: 0 }}
            transition={{ duration: 1.1 + p.d * 3, delay: p.d, ease: [0.15, 0.7, 0.3, 1] }}
          />
        ))}
      </div>

      {done && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="absolute inset-x-8 top-1/2 -translate-y-1/2 rounded-3xl px-6 py-7 text-center backdrop-blur-xl"
          style={{ background: `${pack.surface}f0`, boxShadow: `0 0 0 1px ${pack.accent}55` }}
        >
          <div className="text-[40px] leading-none">{pack.emoji}</div>
          <div className="mt-3 text-[19px] font-extrabold tracking-tight text-ink">
            Every {pack.taskNoun} done.
          </div>
          <div className="mt-1.5 text-[12.5px] leading-snug text-muted">
            You did the work. The app just kept the list.
          </div>
        </motion.div>
      )}
    </div>
  )
}
