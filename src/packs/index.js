/* Loads every .md file in this folder as a complete, sellable app.
 *
 * Adding a new €10/month AI product to this repo is: write a markdown file.
 * That is not a simplification for the demo. That is the actual business. */

const files = import.meta.glob('./*.md', { query: '?raw', import: 'default', eager: true })

export const PACKS = Object.entries(files)
  .map(([path, raw]) => parsePack(path, raw))
  .sort((a, b) => a.name.localeCompare(b.name))

export const packById = (id) => PACKS.find((p) => p.id === id) ?? PACKS[0]

/* ── a deliberately tiny frontmatter parser (no dependency needed) ─────── */

function parsePack(path, raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(raw)
  if (!match) throw new Error(`Pack ${path} is missing its frontmatter block`)

  const [, head, body] = match
  const meta = {}
  let listKey = null

  for (const line of head.split(/\r?\n/)) {
    if (!line.trim()) continue

    const item = /^\s*-\s+(.*)$/.exec(line)
    if (item && listKey) {
      meta[listKey].push(clean(item[1]))
      continue
    }

    const pair = /^([A-Za-z0-9_]+):\s*(.*)$/.exec(line)
    if (!pair) continue

    const [, key, value] = pair
    if (value === '') {
      listKey = key
      meta[key] = []
    } else {
      listKey = null
      meta[key] = clean(value)
    }
  }

  return {
    ...meta,
    id: meta.id ?? path.replace(/^\.\/|\.md$/g, ''),
    examples: meta.examples ?? [],
    persona: body.trim(),
  }
}

// NB: function declaration, not a const arrow — PACKS is built at module
// evaluation time, which happens before a const on this line would exist.
function clean(v) {
  return v.trim().replace(/^["']|["']$/g, '')
}
