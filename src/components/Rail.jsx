import { motion } from 'framer-motion'

/** The switcher. Four products in the App Store; four files in one folder. */
export default function Rail({ packs, active, onPick }) {
  return (
    <aside className="lg:w-[340px] shrink-0 border-b lg:border-b-0 lg:border-r border-[var(--stage-line)] px-6 py-7 lg:py-9 lg:h-screen lg:overflow-y-auto no-scrollbar">
      <div className="flex items-baseline gap-2.5">
        <h1 className="text-[22px] font-extrabold tracking-tight">wrapped</h1>
        <span className="font-mono text-[11px] text-[var(--stage-muted)]">v0.1</span>
      </div>
      <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--stage-muted)]">
        Four subscription apps. One codebase. The only difference between them is
        a markdown file you can read in under a minute.
      </p>

      <div className="mt-7 space-y-2">
        {packs.map((p) => {
          const on = p.id === active.id
          return (
            <button
              key={p.id}
              onClick={() => onPick(p.id)}
              aria-pressed={on}
              className="relative w-full text-left rounded-2xl px-4 py-3.5 transition-colors duration-200 group"
              style={{
                background: on ? `${p.accent}1f` : 'transparent',
                boxShadow: on ? `inset 0 0 0 1px ${p.accent}66` : 'inset 0 0 0 1px var(--stage-line)',
              }}
            >
              {on && (
                <motion.span
                  layoutId="rail-dot"
                  className="absolute left-0 top-1/2 -translate-y-1/2 h-7 w-[3px] rounded-r-full"
                  style={{ background: p.accent }}
                />
              )}
              <div className="flex items-center gap-3">
                <span
                  className="grid place-items-center h-9 w-9 rounded-xl text-[15px] shrink-0"
                  style={{ background: `${p.accent}26`, color: p.accent }}
                >
                  {p.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[15px] tracking-tight">{p.name}</span>
                    <span
                      className="font-mono text-[10px] tabular-nums whitespace-nowrap"
                      style={{ color: on ? p.accent : 'var(--stage-muted)' }}
                    >
                      {p.price.split('·')[0].trim()}
                    </span>
                  </div>
                  <div className="text-[12px] text-[var(--stage-muted)] truncate">
                    {p.category}
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      <div className="mt-7 rounded-2xl border border-[var(--stage-line)] p-4">
        <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--stage-muted)] font-semibold">
          The whole product
        </div>
        <ul className="mt-3 space-y-1.5 font-mono text-[11.5px] text-[var(--stage-muted)]">
          <li className="flex justify-between gap-3">
            <span className="text-[var(--stage-ink)]">engine/engine.js</span>
            <span>the AI</span>
          </li>
          <li className="flex justify-between gap-3">
            <span className="text-[var(--stage-ink)]">packs/*.md</span>
            <span>the products</span>
          </li>
          <li className="flex justify-between gap-3">
            <span className="text-[var(--stage-ink)]">everything else</span>
            <span>the animations</span>
          </li>
        </ul>
        <p className="mt-3.5 text-[12px] leading-relaxed text-[var(--stage-muted)]">
          The AI part is two functions. The rest is a to-do list with good
          transitions — which is genuinely worth something, just not €70 a year.
        </p>
      </div>

      <a
        href="https://github.com/benjaminkapell/wrapped"
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--stage-muted)] hover:text-[var(--stage-ink)] transition-colors"
      >
        Read the source →
      </a>
    </aside>
  )
}
