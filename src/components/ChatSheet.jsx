import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { coach } from '../engine/engine'

export default function ChatSheet({ pack, state, patch, config, onClose }) {
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const scroller = useRef(null)
  const messages = state.messages ?? []

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })
  }, [messages.length, busy])

  async function send(e) {
    e?.preventDefault()
    const text = draft.trim()
    if (!text || busy) return

    const next = [...messages, { role: 'user', content: text }]
    patch({ messages: next })
    setDraft('')
    setBusy(true)
    try {
      const reply = await coach({
        messages: next,
        plan: state.plan,
        done: state.done,
        pack,
        config,
      })
      patch({ messages: [...next, { role: 'assistant', content: reply }] })
    } catch (err) {
      patch({ messages: [...next, { role: 'assistant', content: `⚠️ ${err.message}` }] })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Sheet onClose={onClose} pack={pack} title={`Talk to ${pack.name}`}>
      <div ref={scroller} className="flex-1 overflow-y-auto no-scrollbar px-5 py-4 space-y-2.5">
        {messages.length === 0 && (
          <p className="text-[13px] leading-relaxed text-muted text-center px-6 py-10">
            Your plan is already in the system prompt. That is the whole of
            &ldquo;remembers your progress&rdquo;.
          </p>
        )}

        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-snug ${
              m.role === 'user' ? 'ml-auto font-medium' : ''
            }`}
            style={
              m.role === 'user'
                ? { background: pack.accent, color: pack.bg }
                : { background: pack.surface, color: pack.ink }
            }
          >
            {m.content}
          </motion.div>
        ))}

        {busy && (
          <div className="flex gap-1.5 px-3.5 py-3 w-fit rounded-2xl" style={{ background: pack.surface }}>
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: pack.muted }}
                animate={{ opacity: [0.25, 1, 0.25] }}
                transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18 }}
              />
            ))}
          </div>
        )}
      </div>

      <form onSubmit={send} className="px-4 pb-5 pt-2 flex gap-2 items-end">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask anything…"
          className="flex-1 rounded-2xl px-4 py-3 text-[14px] outline-none placeholder:text-muted/70"
          style={{ background: pack.surface, color: pack.ink }}
        />
        <button
          type="submit"
          disabled={!draft.trim() || busy}
          aria-label="Send"
          className="h-[46px] w-[46px] grid place-items-center rounded-2xl shrink-0 transition-transform active:scale-95 disabled:opacity-30"
          style={{ background: pack.accent, color: pack.bg }}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>
    </Sheet>
  )
}

export function Sheet({ pack, title, onClose, children }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 z-30 bg-black/50 backdrop-blur-[2px]"
      />
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
        className="absolute inset-x-0 bottom-0 z-40 h-[86%] rounded-t-[2rem] flex flex-col overflow-hidden"
        style={{ background: pack.bg, boxShadow: `0 -1px 0 ${pack.accent}40` }}
      >
        <div className="flex items-center justify-between px-5 pt-4 pb-3 shrink-0">
          <div className="font-bold tracking-tight text-[15px] text-ink">{title}</div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="h-8 w-8 grid place-items-center rounded-full text-muted hover:text-ink transition-colors"
            style={{ background: pack.surface }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        {children}
      </motion.div>
    </>
  )
}
