import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PACKS, packById } from './packs'
import { usePersisted, usePackState, useConfig } from './store'
import { makePlan, countTasks } from './engine/engine'
import Phone from './components/Phone'
import Rail from './components/Rail'
import GoalScreen from './components/GoalScreen'
import PlanScreen from './components/PlanScreen'
import Generating from './components/Generating'
import ChatSheet from './components/ChatSheet'
import Settings from './components/Settings'

export default function App() {
  const [packId, setPackId] = usePersisted('pack', 'mentor')
  const [config, setConfig] = useConfig()
  const pack = useMemo(() => packById(packId), [packId])
  const [state, patch, reset] = usePackState(pack.id)

  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [sheet, setSheet] = useState(null) // 'chat' | 'settings' | null

  async function generate(goal) {
    setError(null)
    setBusy(true)
    patch({ goal, plan: null, done: {}, messages: [] })
    try {
      const plan = await makePlan({ goal, pack, config })
      patch({ goal, plan, done: {}, messages: [] })
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  const total = countTasks(state.plan)
  const completed = Object.values(state.done).filter(Boolean).length

  return (
    <div className="min-h-full w-full flex flex-col lg:flex-row">
      <Rail
        packs={PACKS}
        active={pack}
        onPick={(id) => {
          setSheet(null)
          setError(null)
          setPackId(id)
        }}
      />

      <main className="flex-1 flex flex-col items-center justify-center gap-6 px-5 py-10 lg:py-8">
        <Phone pack={pack}>
          {/* The whole app re-skins on pack change. Nothing else changes. */}
          <AnimatePresence mode="wait">
            {busy ? (
              <Generating key="gen" pack={pack} />
            ) : state.plan ? (
              <PlanScreen
                key={`plan-${pack.id}`}
                pack={pack}
                state={state}
                patch={patch}
                onReset={reset}
                onChat={() => setSheet('chat')}
                onSettings={() => setSheet('settings')}
                completed={completed}
                total={total}
              />
            ) : (
              <GoalScreen
                key={`goal-${pack.id}`}
                pack={pack}
                error={error}
                onSubmit={generate}
                onSettings={() => setSheet('settings')}
                config={config}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {sheet === 'chat' && (
              <ChatSheet
                key="chat"
                pack={pack}
                state={state}
                patch={patch}
                config={config}
                onClose={() => setSheet(null)}
              />
            )}
            {sheet === 'settings' && (
              <Settings
                key="settings"
                pack={pack}
                config={config}
                setConfig={setConfig}
                onClose={() => setSheet(null)}
              />
            )}
          </AnimatePresence>
        </Phone>

        <motion.p
          key={pack.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-[13px] leading-relaxed text-[var(--stage-muted)] max-w-sm"
        >
          You are looking at{' '}
          <span className="text-[var(--stage-ink)] font-semibold">{pack.name}</span> —{' '}
          {pack.category}, typically {pack.price}.
          <br />
          It is <span className="font-mono text-[var(--stage-ink)]">
            src/packs/{pack.id}.md
          </span>{' '}
          and nothing else.
        </motion.p>
      </main>
    </div>
  )
}
