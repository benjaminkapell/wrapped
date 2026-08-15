/* Canned responses so the app runs with no API key at all.
 * Useful for kicking the tyres — and for proving the UI is not the hard part. */

const goalOf = (s) => (s || '').replace(/^My goal:\s*/i, '').trim() || 'your goal'

export const DEMO = {
  async plan(user) {
    await wait(1400)
    const goal = goalOf(user)
    return {
      title: 'Your 30-Day Starting Line',
      summary: `A demo plan for "${goal}" — add an API key to get a real one.`,
      phases: [
        {
          name: 'Get Clear',
          goal: 'Turn the vague ambition into something measurable.',
          tasks: [
            { title: 'Write the goal in one sentence', detail: 'Include a number and a date, or it is a wish rather than a goal.' },
            { title: 'List what is already true', detail: 'Five things you have going for you. Ten minutes, no editing.' },
            { title: 'Name the single biggest blocker', detail: 'Be honest — it is usually time, money, or fear of looking stupid.' },
          ],
        },
        {
          name: 'Build Momentum',
          goal: 'Do the smallest version of the thing this week.',
          tasks: [
            { title: 'Block 90 minutes in your calendar', detail: 'One slot, this week, defended like a dentist appointment.' },
            { title: 'Ship the ugliest possible version', detail: 'Quality comes later. Existence comes first.' },
            { title: 'Tell one person you started', detail: 'Pick someone who will ask you about it in a fortnight.' },
            { title: 'Set up a way to track it', detail: 'A note on your phone counts. Do not build a system.' },
          ],
        },
        {
          name: 'Make It Stick',
          goal: 'Turn effort into a habit that survives a bad week.',
          tasks: [
            { title: 'Attach it to an existing routine', detail: 'After coffee, before email — anchor it to something you already do.' },
            { title: 'Write your bad-day version', detail: 'The 5-minute fallback for when everything goes wrong.' },
            { title: 'Review what actually happened', detail: 'Compare week 1 to week 4 and adjust one thing.' },
          ],
        },
      ],
    }
  },

  async reply(messages) {
    await wait(700)
    const last = messages[messages.length - 1]?.content ?? ''
    return (
      `You're in demo mode, so I'm a canned string rather than a language model — ` +
      `but this is exactly where the real one would answer "${last.slice(0, 60)}${last.length > 60 ? '…' : ''}". ` +
      `Add an API key in settings and this becomes the genuine article. ` +
      `That switch is the entire difference between this repo and a paid app.`
    )
  },
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
