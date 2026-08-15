import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function GoalScreen({ pack, onSubmit, onSettings, error, config }) {
  const [goal, setGoal] = useState('')
  useEffect(() => setGoal(''), [pack.id])

  const submit = (e) => {
    e.preventDefault()
    if (goal.trim().length > 2) onSubmit(goal.trim())
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="h-full flex flex-col px-6 pt-5 pb-7 text-ink"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className="grid place-items-center h-9 w-9 rounded-2xl text-[16px]"
            style={{ background: `${pack.accent}26`, color: pack.accent }}
          >
            {pack.emoji}
          </span>
          <div className="leading-tight">
            <div className="font-bold tracking-tight text-[16px]">{pack.name}</div>
            <div className="text-[11.5px] text-muted">{pack.tagline}</div>
          </div>
        </div>
        <button
          onClick={onSettings}
          className="text-[11px] font-mono px-2.5 py-1.5 rounded-lg text-muted hover:text-ink transition-colors"
          style={{ background: `${pack.accent}14` }}
        >
          {config.provider === 'demo' ? 'demo' : config.provider}
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center -mt-6">
        <motion.h2
          key={pack.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em]"
        >
          {pack.cta}
        </motion.h2>

        <form onSubmit={submit} className="mt-6">
          <textarea
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || !e.shiftKey)) submit(e)
            }}
            rows={3}
            placeholder="Say it in one sentence…"
            className="w-full resize-none rounded-2xl bg-surface px-4 py-3.5 text-[15px] leading-snug placeholder:text-muted/70 outline-none transition-shadow"
            style={{ boxShadow: `inset 0 0 0 1px ${pack.accent}33` }}
            onFocus={(e) => (e.target.style.boxShadow = `inset 0 0 0 2px ${pack.accent}`)}
            onBlur={(e) => (e.target.style.boxShadow = `inset 0 0 0 1px ${pack.accent}33`)}
          />

          <div className="mt-3 flex flex-wrap gap-1.5">
            {pack.examples.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setGoal(ex)}
                className="text-[11.5px] leading-tight px-2.5 py-1.5 rounded-full text-muted hover:text-ink transition-colors text-left"
                style={{ boxShadow: `inset 0 0 0 1px ${pack.accent}33` }}
              >
                {ex}
              </button>
            ))}
          </div>

          {error && (
            <p className="mt-3 text-[12px] leading-snug text-red-400 font-mono break-words">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={goal.trim().length < 3}
            className="mt-5 w-full rounded-2xl py-4 font-bold text-[16px] tracking-tight transition-all active:scale-[0.98] disabled:opacity-30"
            style={{ background: pack.accent, color: pack.bg }}
          >
            Build my plan
          </button>
        </form>
      </div>

      <p className="text-center text-[10.5px] leading-relaxed text-muted">
        This screen is what {pack.price.split('·')[0].trim()} buys you.
      </p>
    </motion.div>
  )
}
