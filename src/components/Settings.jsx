import { useState } from 'react'
import { Sheet } from './ChatSheet'
import { PROVIDERS } from '../engine/providers'

export default function Settings({ pack, config, setConfig, onClose }) {
  const [local, setLocal] = useState(config)
  const meta = PROVIDERS[local.provider]

  const pick = (provider) =>
    setLocal({ provider, key: provider === 'demo' ? '' : local.key, model: PROVIDERS[provider].defaultModel })

  const save = () => {
    setConfig(local)
    onClose()
  }

  return (
    <Sheet pack={pack} title="Your key" onClose={onClose}>
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-4 space-y-5 text-ink">
        <p className="text-[12.5px] leading-relaxed text-muted">
          Your key is stored in this browser and sent straight to the provider.
          There is no server in this project to send it to.
        </p>

        <div className="grid grid-cols-3 gap-1.5">
          {Object.entries(PROVIDERS).map(([id, p]) => (
            <button
              key={id}
              onClick={() => pick(id)}
              className="rounded-xl py-2.5 text-[12px] font-semibold tracking-tight transition-colors"
              style={
                local.provider === id
                  ? { background: pack.accent, color: pack.bg }
                  : { background: pack.surface, color: pack.muted }
              }
            >
              {p.label.split(' ')[0]}
            </button>
          ))}
        </div>

        {local.provider !== 'demo' && (
          <div className="space-y-3">
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.14em] font-bold text-muted">
                API key
              </span>
              <input
                type="password"
                value={local.key}
                autoComplete="off"
                onChange={(e) => setLocal({ ...local, key: e.target.value })}
                placeholder={meta.keyHint}
                className="mt-1.5 w-full rounded-xl px-3.5 py-3 text-[13.5px] font-mono outline-none placeholder:text-muted/60"
                style={{ background: pack.surface, color: pack.ink }}
              />
            </label>

            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.14em] font-bold text-muted">
                Model
              </span>
              <input
                value={local.model}
                onChange={(e) => setLocal({ ...local, model: e.target.value })}
                className="mt-1.5 w-full rounded-xl px-3.5 py-3 text-[13.5px] font-mono outline-none"
                style={{ background: pack.surface, color: pack.ink }}
              />
            </label>

            <a
              href={meta.keyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block text-[12px] font-medium"
              style={{ color: pack.accent }}
            >
              Get a {meta.label} key →
            </a>
          </div>
        )}

        {local.provider === 'demo' && (
          <p className="text-[12.5px] leading-relaxed text-muted rounded-xl p-3.5" style={{ background: pack.surface }}>
            Demo mode returns a canned plan so you can see the whole app work
            without paying anyone anything. Switch providers above for real output.
          </p>
        )}
      </div>

      <div className="px-5 pb-6 pt-1">
        <button
          onClick={save}
          disabled={local.provider !== 'demo' && !local.key.trim()}
          className="w-full rounded-2xl py-3.5 font-bold text-[15px] tracking-tight transition-transform active:scale-[0.98] disabled:opacity-30"
          style={{ background: pack.accent, color: pack.bg }}
        >
          Save
        </button>
      </div>
    </Sheet>
  )
}
