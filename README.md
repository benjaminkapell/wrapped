# wrapped

**Four subscription AI coach apps. One codebase. The only difference between them is a markdown file.**

There is a whole category of apps charging €9–15 a month to be a "personal AI mentor",
"AI wellbeing companion", "AI fitness coach", "AI money coach". They have polished
onboarding, phased plans, progress rings, streaks, and confetti.

Underneath, almost all of them are the same two API calls with a different personality
pasted into the system prompt.

This repo is that claim, made checkable.

**[→ Try all four, no signup, no key needed](https://benjaminkapell.github.io/wrapped/)**

```
src/engine/engine.js   74 lines   ← the entire "AI"
src/packs/mentor.md    33 lines   ← a €9.99/mo product
src/packs/calm.md      34 lines   ← a €12.99/mo product
src/packs/forge.md     36 lines   ← a €9.99/mo product
src/packs/ledger.md    36 lines   ← a €14.99/mo product
src/components/*      ~950 lines  ← everything you are actually paying for
```

Swap the markdown file, get a different app. That is not a shortcut taken for
the demo. That is the business model.

---

## Try it

```bash
git clone https://github.com/benjaminkapell/wrapped
cd wrapped
npm install
npm run dev
```

It runs with **no API key at all** in demo mode. To get real output, open settings in
the app and paste an Anthropic or OpenAI key. The key is stored in your browser and
sent straight to the provider — there is no server in this project, and nothing to
send it to.

## The whole engine

Two functions. This is the file:

```js
makePlan({ goal, pack, config })   // one structured-output call → phases + tasks
coach({ messages, plan, done, … }) // chat, with the plan in the system prompt
```

"Remembers your progress across sessions" is string concatenation into a system
prompt. "Personalised to you" is your sentence in the user turn. "Our proprietary
method" is `src/packs/*.md`, which you can read in under a minute.

## Add your own €10/month app

Drop a file in `src/packs/`:

```markdown
---
id: tutor
name: Tutor
tagline: Your AI study coach
emoji: 📘
category: AI learning & study
price: €11.99/mo
bg: "#12100E"
surface: "#1E1B18"
ink: "#F5EFE7"
muted: "#948B80"
accent: "#E8A44C"
accent2: "#F5C88A"
cta: What are you trying to learn?
taskNoun: session
examples:
  - Pass my statistics exam in six weeks
---

You are a patient, exacting study coach who believes in spaced repetition
and hates cramming…
```

That's it. It appears in the switcher, fully branded, on reload.

---

## The honest part

It would be easy to end at "it's all a scam". It isn't, quite, and the accurate
version is more useful.

**What genuinely is near-free:** the plan generation, the coaching replies, the
"personalisation". One prompt each. You can get the same result by asking ChatGPT
or Claude directly, for nothing.

**What genuinely is work:** persistence, so your plan is there next Tuesday.
Notifications, so something nudges you at 8am — a chat window can't do that.
Structure, so you're walked through phases instead of staring at an empty box.
And the dopamine layer: the rings, the check animations, the confetti. That's
`src/components/`, it's ~950 lines, and it is most of this repo.

That work is real. It is worth *something*.

It is not worth €70 a year, and it is not AI. It's a to-do list with good
transitions and a push notification, sold as a breakthrough.

**So the point isn't that these apps are worthless. It's that the price is
attached to the wrong part** — you're paying a software-as-a-service margin
for a prompt, and getting a to-do list thrown in.

## What this is not

This is not a clone of, or an attack on, any specific company. No app was
reverse-engineered, no code was copied, no branding was reused. The four packs
here are invented products with invented names, aimed at a *category* and a
*pricing pattern*, not at anyone's business.

If you ship an app in this category and it does substantially more than what's
in this repo — real memory, real personalisation, human review, actual
domain data — then this isn't about you, and you should say loudly what the
extra is. That's the whole argument: charge for the part that's hard.

## Safety note

The `calm`, `forge`, and `ledger` packs include explicit instructions to defer
to real professionals on mental health crises, injuries, and regulated financial
advice. If you write your own pack for a sensitive domain, keep that. An LLM in
a phone frame is not a clinician, a physio, or a financial adviser, and the
confident tone these apps adopt is exactly what makes that dangerous.

## Stack

Vite · React · Tailwind · Framer Motion. No backend, no accounts, no analytics,
no telemetry. `localStorage` and your own API key.

## Licence

MIT. Take it, fork it, ship it, undercut someone with it.
