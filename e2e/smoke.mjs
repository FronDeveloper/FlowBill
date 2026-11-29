// Pruebas end-to-end de humo (modo demo). Requiere la app corriendo (npm run build && npm start)
// y un Chromium: 'npx playwright-core install chromium' o CHROMIUM_PATH=/ruta/a/chromium
// Uso: BASE_URL=http://localhost:3000 npm run test:e2e
import { chromium } from 'playwright-core'
const BASE = process.env.BASE_URL || 'http://localhost:3000'
const results = []
const ok = (name, pass, extra='') => { results.push({name, pass, extra}); console.log((pass?'PASS':'FAIL')+' - '+name+(extra?' ('+extra+')':'')) }
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args:['--no-sandbox'] })
const ctx = await browser.newContext()
const page = await ctx.newPage()
const errors = []
page.on('pageerror', e => errors.push(e.message))

// E2E-01 landing
await page.goto(BASE + '/')
ok('E2E-01 La landing carga con titulo FlowBill', /flowbill/i.test(await page.title()), await page.title())

// E2E-02 ruta protegida redirige
await page.goto(BASE + '/dashboard')
ok('E2E-02 /dashboard sin sesión redirige a /login', page.url().endsWith('/login'))

// E2E-03 login incorrecto
await page.goto(BASE + '/login')
await page.fill('input[type="email"]', 'admin@flowbill.co')
await page.fill('input[type="password"]', 'mala')
await page.getByRole('button', { name: /iniciar|entrar|ingresar/i }).first().click()
await page.waitForTimeout(600)
ok('E2E-03 Credenciales incorrectas muestran error y no entran', (await page.locator('text=/incorrectas/i').count()) > 0 && page.url().endsWith('/login'))

// E2E-04 login correcto
await page.fill('input[type="password"]', 'demo2026')
await page.getByRole('button', { name: /iniciar|entrar|ingresar/i }).first().click()
await page.waitForURL('**/dashboard', { timeout: 8000 }).catch(()=>{})
ok('E2E-04 Login admin demo llega al dashboard', page.url().endsWith('/dashboard'), page.url())

// E2E-05 navegación a facturas y kanban autenticado
for (const [path, label] of [['/clients','clientes'],['/projects','proyectos'],['/kanban','kanban'],['/invoices','facturas'],['/reports','reportes'],['/settings','configuración']]) {
  const r = await page.goto(BASE + path)
  ok(`E2E-05 Con sesión, ${label} (${path}) responde 200 y no redirige`, r.status() === 200 && page.url().endsWith(path))
}

// E2E-06 portal cliente
const p2 = await (await browser.newContext()).newPage()
await p2.goto(BASE + '/portal')
await p2.fill('input[type="email"]', 'agomez@horizonte.com.co')
await p2.fill('input[type="password"]', 'cliente123')
await p2.getByRole('button', { name: /ingresar|entrar|iniciar|acceder/i }).first().click()
await p2.waitForURL('**/portal/dashboard', { timeout: 8000 }).catch(()=>{})
ok('E2E-06 Cliente demo ingresa al portal', p2.url().includes('/portal/dashboard'), p2.url())

ok('E2E-07 Sin errores JS no controlados durante la sesión admin', errors.length === 0, errors.join(' | ').slice(0,200))
await browser.close()
const failed = results.filter(r=>!r.pass).length
console.log(`\nTOTAL: ${results.length - failed}/${results.length} pasaron`)
process.exit(failed?1:0)
