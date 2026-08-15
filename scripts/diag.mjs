import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1440, height: 950 } })
p.on('console', m => console.log('[console.' + m.type() + ']', m.text()))
p.on('pageerror', e => console.log('[pageerror]', e.message, '\n', e.stack?.split('\n').slice(0,4).join('\n')))
await p.goto('http://localhost:4177/', { waitUntil: 'networkidle' })
await p.waitForTimeout(1500)
console.log('ROOT HTML LENGTH:', (await p.locator('#root').innerHTML()).length)
await b.close()
