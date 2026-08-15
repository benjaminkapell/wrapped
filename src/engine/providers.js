/* ─────────────────────────────────────────────────────────────────────────
 *  Provider plumbing. Bring your own key — it never leaves your browser.
 *
 *  There is no backend in this repo. There is no backend in most of the
 *  apps this repo is imitating either; they proxy the same two endpoints
 *  and add a subscription in front.
 * ───────────────────────────────────────────────────────────────────────── */

import { DEMO } from './demo'

export const PROVIDERS = {
  anthropic: {
    label: 'Anthropic',
    defaultModel: 'claude-sonnet-5',
    keyHint: 'sk-ant-…',
    keyUrl: 'https://console.anthropic.com/settings/keys',
  },
  openai: {
    label: 'OpenAI',
    defaultModel: 'gpt-4o-mini',
    keyHint: 'sk-…',
    keyUrl: 'https://platform.openai.com/api-keys',
  },
  demo: {
    label: 'Demo (no key)',
    defaultModel: 'canned',
    keyHint: '',
    keyUrl: '',
  },
}

/* ── plain text completion ─────────────────────────────────────────────── */

export async function complete({ config, system, messages }) {
  if (config.provider === 'demo') return DEMO.reply(messages)

  if (config.provider === 'anthropic') {
    const data = await callAnthropic(config, {
      system,
      messages: messages.map(({ role, content }) => ({ role, content })),
      max_tokens: 400,
    })
    return data.content.find((b) => b.type === 'text')?.text ?? ''
  }

  const data = await callOpenAI(config, {
    messages: [{ role: 'system', content: system }, ...messages],
    max_tokens: 400,
  })
  return data.choices[0].message.content
}

/* ── structured output ─────────────────────────────────────────────────── */

export async function completeJSON({ config, system, user, schema }) {
  if (config.provider === 'demo') return DEMO.plan(user)

  if (config.provider === 'anthropic') {
    // Anthropic gets structure via a forced tool call.
    const data = await callAnthropic(config, {
      system,
      messages: [{ role: 'user', content: user }],
      max_tokens: 2000,
      tools: [{ name: 'emit_plan', description: 'Return the plan.', input_schema: schema }],
      tool_choice: { type: 'tool', name: 'emit_plan' },
    })
    const block = data.content.find((b) => b.type === 'tool_use')
    if (!block) throw new Error('Model did not return a plan. Try again.')
    return block.input
  }

  const data = await callOpenAI(config, {
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    max_tokens: 2000,
    response_format: {
      type: 'json_schema',
      json_schema: { name: 'plan', strict: false, schema },
    },
  })
  return JSON.parse(data.choices[0].message.content)
}

/* ── transport ─────────────────────────────────────────────────────────── */

async function callAnthropic(config, body) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': config.key,
      'anthropic-version': '2023-06-01',
      // Required for calling the API straight from a browser.
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({ model: config.model, ...body }),
  })
  return unwrap(res)
}

async function callOpenAI(config, body) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${config.key}`,
    },
    body: JSON.stringify({ model: config.model, ...body }),
  })
  return unwrap(res)
}

async function unwrap(res) {
  if (!res.ok) {
    const text = await res.text()
    let msg = text
    try {
      msg = JSON.parse(text).error?.message ?? text
    } catch {
      /* keep raw text */
    }
    throw new Error(`${res.status} — ${msg}`)
  }
  return res.json()
}
