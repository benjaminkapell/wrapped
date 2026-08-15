import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/* The theatrical loading sequence. It is one API call. */
const STEPS = [
  'Reading your goal',
  'Mapping the phases',
  'Breaking down the steps',
  'Sequencing your plan',
]

export default function Generating({ pack }) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 900)
    return () => clearInterval(t)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-full flex flex-col items-center justify-center gap-8 px-10 text-ink"
    >
      <div className="relative h-24 w-24">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: pack.accent, opacity: 0.25 }}
            animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0, 0.35] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.55, ease: 'easeInOut' }}
          />
        ))}
        <motion.div
          className="absolute inset-[26%] rounded-full"
          style={{ background: pack.accent }}
          animate={{ scale: [1, 0.82, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="h-6 text-center">
        <motion.p
          key={step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[15px] font-semibold tracking-tight"
        >
          {STEPS[step]}…
        </motion.p>
      </div>

      <p className="text-[10.5px] text-muted text-center leading-relaxed">
        Four reassuring messages for one API call.
        <br />
        Every app in this category does this.
      </p>
    </motion.div>
  )
}
