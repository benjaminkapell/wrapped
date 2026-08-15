import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1440, height: 950 }, deviceScaleFactor: 2 })
const errs = []
p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message))
await p.goto('http://localhost:4177/', { waitUntil: 'networkidle' })
await p.evaluate(() => localStorage.clear())
await p.reload({ waitUntil: 'networkidle' })
await p.waitForTimeout(800)

// Forge, with text typed -> enabled CTA
await p.getByRole('button', { name: /Forge/ }).first().click()
await p.waitForTimeout(700)
await p.getByRole('button', { name: /Run 5k without stopping/ }).click()
await p.waitForTimeout(400)
await p.screenshot({ path: '/tmp/t1-forge-enabled.png' })

await p.getByRole('button', { name: 'Build my plan' }).click()
await p.waitForTimeout(3600)

// complete every task -> celebration
const boxes = p.locator('section button')
const n = await boxes.count()
for (let i = 0; i < n; i++) { await boxes.nth(i).click(); await p.waitForTimeout(90) }
await p.waitForTimeout(500)
await p.screenshot({ path: '/tmp/t2-celebration.png' })

console.log('tasks clicked:', n, '| ERRORS:', errs.length ? errs.join('\n') : 'none')
await b.close()
