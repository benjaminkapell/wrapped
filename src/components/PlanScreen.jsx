import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { taskId } from '../engine/engine'
import Celebration from './Celebration'

export default function PlanScreen({
  pack, state, patch, onReset, onChat, onSettings, completed, total,
}) {
  const { plan, done } = state
  const [burst, setBurst] = useState(null)
  const prev = useRef(completed)

  useEffect(() => {
    if (completed > prev.current) setBurst(Date.now())
    prev.current = completed
  }, [completed])

  const toggle = (phaseIndex, task) => {
    const id = taskId(phaseIndex, task)
    patch({ done: { ...done, [id]: !done[id] } })
  }

  const pct = total ? completed / total : 0
  const finished = total > 0 && completed === total

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-full flex flex-col text-ink"
    >
      <AnimatePresence>{burst && <Celebration key={burst} pack={pack} done={finished} />}</AnimatePresence>

      {/* header */}
      <div className="px-6 pt-4 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10.5px] uppercase tracking-[0.16em] font-bold" style={{ color: pack.accent }}>
              {pack.name}
            </div>
            <h2
              className="mt-1 text-[25px] leading-[1.1] font-extrabold tracking-[-0.03em] overflow-hidden"
              style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}
            >
              {plan.title}
            </h2>
          </div>
          <Ring pct={pct} pack={pack} label={`${completed}/${total}`} />
        </div>
        <p className="mt-2.5 text-[12.5px] leading-snug text-muted">{plan.summary}</p>
      </div>

      {/* phases */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-40 space-y-5">
        {plan.phases.map((phase, pi) => {
          const cnt = phase.tasks.filter((t) => done[taskId(pi, t)]).length
          const complete = cnt === phase.tasks.length
          return (
            <section key={phase.name + pi}>
              <div className="flex items-center gap-2.5 mb-2.5">
                <span
                  className="grid place-items-center h-6 w-6 rounded-lg text-[11px] font-bold shrink-0 transition-colors"
                  style={{
                    background: complete ? pack.accent : `${pack.accent}26`,
                    color: complete ? pack.bg : pack.accent,
                  }}
                >
                  {complete ? '✓' : pi + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-[14.5px] tracking-tight truncate">{phase.name}</div>
                  <div className="text-[11.5px] text-muted truncate">{phase.goal}</div>
                </div>
                <span className="font-mono text-[10.5px] text-muted tabular-nums shrink-0">
                  {cnt}/{phase.tasks.length}
                </span>
              </div>

              <div className="space-y-1.5">
                {phase.tasks.map((task) => (
                  <Task
                    key={task.title}
                    task={task}
                    pack={pack}
                    checked={!!done[taskId(pi, task)]}
                    onToggle={() => toggle(pi, task)}
                  />
                ))}
              </div>
            </section>
          )
        })}

        <button
          onClick={onReset}
          className="w-full py-3 text-[12.5px] font-medium text-muted hover:text-ink transition-colors"
        >
          Start a different goal
        </button>
      </div>

      {/* dock */}
      <div
        className="absolute bottom-0 inset-x-0 px-6 pt-10 pb-7 pointer-events-none"
        style={{ background: `linear-gradient(to top, ${pack.bg} 55%, transparent)` }}
      >
        <div className="flex gap-2 pointer-events-auto">
          <button
            onClick={onChat}
            className="flex-1 rounded-2xl py-3.5 font-bold text-[15px] tracking-tight transition-transform active:scale-[0.98]"
            style={{ background: pack.accent, color: pack.bg }}
          >
            Talk to {pack.name}
          </button>
          <button
            onClick={onSettings}
            aria-label="Settings"
            className="w-[52px] grid place-items-center rounded-2xl text-muted transition-colors hover:text-ink"
            style={{ background: pack.surface }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6h.09A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function Task({ task, pack, checked, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      layout
      whileTap={{ scale: 0.985 }}
      className="w-full text-left rounded-2xl px-3.5 py-3 flex gap-3 items-start transition-colors"
      style={{ background: checked ? `${pack.accent}14` : pack.surface }}
    >
      <span
        className="mt-[1px] grid place-items-center h-[22px] w-[22px] rounded-full shrink-0 transition-all duration-200"
        style={{
          background: checked ? pack.accent : 'transparent',
          boxShadow: checked ? 'none' : `inset 0 0 0 1.5px ${pack.muted}80`,
        }}
      >
        <AnimatePresence>
          {checked && (
            <motion.svg
              initial={{ scale: 0, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 520, damping: 24 }}
              width="12" height="12" viewBox="0 0 24 24" fill="none"
              stroke={pack.bg} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </motion.svg>
          )}
        </AnimatePresence>
      </span>

      <span className="min-w-0 flex-1">
        <span
          className="block text-[13.5px] font-semibold leading-snug transition-opacity"
          style={{ opacity: checked ? 0.45 : 1, textDecoration: checked ? 'line-through' : 'none' }}
        >
          {task.title}
        </span>
        <span className="block text-[11.5px] leading-snug text-muted mt-0.5">{task.detail}</span>
      </span>
    </motion.button>
  )
}

function Ring({ pct, pack, label }) {
  const R = 22
  const C = 2 * Math.PI * R
  return (
    <div className="relative h-14 w-14 shrink-0">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 52 52">
        <circle cx="26" cy="26" r={R} fill="none" stroke={pack.muted} strokeOpacity="0.25" strokeWidth="4" />
        <motion.circle
          cx="26" cy="26" r={R} fill="none" stroke={pack.accent} strokeWidth="4" strokeLinecap="round"
          strokeDasharray={C}
          initial={false}
          animate={{ strokeDashoffset: C * (1 - pct) }}
          transition={{ type: 'spring', stiffness: 90, damping: 20 }}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center font-mono text-[10.5px] font-semibold tabular-nums">
        {label}
      </span>
    </div>
  )
}
