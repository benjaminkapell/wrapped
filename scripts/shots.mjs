import { chromium } from 'playwright'
const OUT = process.env.OUT || '/tmp'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1440, height: 950 }, deviceScaleFactor: 2 })
const errs = []
p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message))
p.on('console', m => m.type() === 'error' && errs.push(m.text()))

await p.goto('http://localhost:4177/', { waitUntil: 'networkidle' })
await p.waitForTimeout(1200)
await p.screenshot({ path: `${OUT}/s1-goal.png` })

await p.getByRole('button', { name: /Switch from marketing/ }).click()
await p.getByRole('button', { name: 'Build my plan' }).click()
await p.waitForTimeout(900)
await p.screenshot({ path: `${OUT}/s2-loading.png` })
await p.waitForTimeout(2600)
await p.screenshot({ path: `${OUT}/s3-plan.png` })

await p.getByRole('button', { name: /Write the goal in one sentence/ }).click()
await p.waitForTimeout(250)
await p.getByRole('button', { name: /List what is already true/ }).click()
await p.waitForTimeout(700)
await p.screenshot({ path: `${OUT}/s4-checked.png` })

await p.getByRole('button', { name: /Talk to Mentor/ }).click()
await p.waitForTimeout(700)
await p.screenshot({ path: `${OUT}/s5-chat.png` })
await p.keyboard.press('Escape')
await p.locator('.bg-black\\/50').click({ force: true })
await p.waitForTimeout(600)

for (const name of ['Forge', 'Ledger', 'Calm']) {
  await p.getByRole('button', { name: new RegExp(name) }).first().click()
  await p.waitForTimeout(1100)
  await p.screenshot({ path: `${OUT}/s6-${name.toLowerCase()}.png` })
}

console.log('ERRORS:', errs.length ? errs.join('\n') : 'none')
await b.close()
