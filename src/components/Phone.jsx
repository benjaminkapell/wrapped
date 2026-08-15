import { motion } from 'framer-motion'

/** 390×844. The exact frame these apps ship in. */
export default function Phone({ pack, children }) {
  return (
    <motion.div
      layout
      className="relative shrink-0"
      style={{
        '--bg': pack.bg,
        '--surface': pack.surface,
        '--ink': pack.ink,
        '--muted': pack.muted,
        '--accent': pack.accent,
        '--accent2': pack.accent2,
      }}
    >
      {/* ambient glow in the pack's accent — sells the re-skin */}
      <motion.div
        key={pack.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 0.7 }}
        className="absolute -inset-16 rounded-[6rem] blur-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${pack.accent}55, transparent 70%)` }}
      />

      <div className="relative w-[390px] h-[720px] sm:h-[780px] rounded-phone p-[3px] bg-gradient-to-b from-white/20 via-white/5 to-white/10 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.85)]">
        <div className="relative w-full h-full rounded-[2.6rem] overflow-hidden bg-bg grain">
          {/* status bar */}
          <div className="absolute top-0 inset-x-0 h-11 z-30 flex items-center justify-between px-7 text-ink/90 text-[13px] font-semibold pointer-events-none">
            <span>9:41</span>
            <div className="absolute left-1/2 -translate-x-1/2 top-2 h-6 w-24 rounded-full bg-black/90" />
            <div className="flex items-center gap-1.5">
              <Bars />
              <Battery />
            </div>
          </div>

          <div className="absolute inset-0 pt-11">{children}</div>

          {/* home indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 h-1 w-32 rounded-full bg-ink/25 z-30 pointer-events-none" />
        </div>
      </div>
    </motion.div>
  )
}

const Bars = () => (
  <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor" aria-hidden>
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={i * 4.4} y={8 - i * 2.4} width="3" height={3 + i * 2.4} rx="1" />
    ))}
  </svg>
)

const Battery = () => (
  <svg width="25" height="12" viewBox="0 0 25 12" fill="none" aria-hidden>
    <rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke="currentColor" opacity="0.5" />
    <rect x="2" y="2" width="16" height="8" rx="1.8" fill="currentColor" />
    <path d="M23 4v4a2 2 0 0 0 0-4z" fill="currentColor" opacity="0.5" />
  </svg>
)
