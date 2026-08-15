/* ─────────────────────────────────────────────────────────────────────────
 *  THIS FILE IS THE ENTIRE PRODUCT.
 *
 *  Every "AI coach" app in the App Store charging you €9.99/month is,
 *  underneath the animations, these two functions:
 *
 *    1. makePlan()  — turn a sentence into a structured plan.  One call.
 *    2. coach()     — chat, with the plan pasted into the system prompt.
 *
 *  That's it. That's the €70/year.
 *  The personality, the expertise, the "method" — all of it lives in a
 *  markdown file in ../packs/. Swap the file, get a different app.
 * ───────────────────────────────────────────────────────────────────────── */

import { complete, completeJSON } from './providers'

/** The shape every one of these apps returns. Phases → tasks. Nothing more. */
const PLAN_SCHEMA = {
  type: 'object',
  required: ['title', 'summary', 'phases'],
  properties: {
    title: { type: 'string', description: 'Short punchy name for this plan, max 6 words' },
    summary: { type: 'string', description: 'One encouraging sentence about the journey ahead' },
    phases: {
      type: 'array',
      minItems: 3,
      maxItems: 4,
      items: {
        type: 'object',
        required: ['name', 'goal', 'tasks'],
        properties: {
          name: { type: 'string', description: 'Phase name, max 4 words' },
          goal: { type: 'string', description: 'What this phase achieves, one line' },
          tasks: {
            type: 'array',
            minItems: 3,
            maxItems: 5,
            items: {
              type: 'object',
              required: ['title', 'detail'],
              properties: {
                title: { type: 'string', description: 'Concrete action, max 8 words' },
                detail: { type: 'string', description: 'One sentence on how to actually do it' },
              },
            },
          },
        },
      },
    },
  },
}

/**
 * Turn "I want to switch careers" into a phased action plan.
 * This single call is the feature these apps put on their paywall.
 */
export async function makePlan({ goal, pack, config }) {
  return completeJSON({
    config,
    schema: PLAN_SCHEMA,
    system: `${pack.persona}

You are building a plan for someone who told you their goal.
Break it into 3-4 sequential phases, each with 3-5 concrete tasks.
Rules:
- Every task must be a specific action they could start today, not a vague intention.
- No task should take more than a couple of hours.
- Order matters: phase 1 must be doable before phase 2 is possible.
- Speak in their language, second person, warm but not saccharine.`,
    user: `My goal: ${goal}`,
  })
}

/**
 * Chat, with the plan and progress stuffed into context.
 * "Remembers your journey" = string concatenation.
 */
export async function coach({ messages, plan, done, pack, config }) {
  const progress = plan
    ? `\n\nTheir current plan is "${plan.title}".\n` +
      plan.phases
        .map(
          (p, i) =>
            `Phase ${i + 1} — ${p.name}: ` +
            p.tasks.map((t) => `${done[taskId(i, t)] ? '[x]' : '[ ]'} ${t.title}`).join('; ')
        )
        .join('\n') +
      `\nCompleted ${Object.values(done).filter(Boolean).length} of ${countTasks(plan)} tasks.`
    : ''

  return complete({
    config,
    system: `${pack.persona}${progress}

Keep replies under 90 words. Be concrete. If they are stuck, name the single
next action rather than listing options. Never pad with encouragement they
did not ask for.`,
    messages,
  })
}

export const taskId = (phaseIndex, task) => `${phaseIndex}:${task.title}`
export const countTasks = (plan) =>
  plan ? plan.phases.reduce((n, p) => n + p.tasks.length, 0) : 0
