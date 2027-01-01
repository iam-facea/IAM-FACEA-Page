import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const chromeBin = process.env.CHROME_BIN
assert.ok(chromeBin, 'Set CHROME_BIN to the Chrome executable')
const root = dirname(dirname(fileURLToPath(import.meta.url)))
process.chdir(root) // Tailwind resolves its content paths from the package directory.
const id = '11111111-1111-4111-8111-111111111111'
const hiddenIds = ['22222222-2222-4222-8222-222222222222', '33333333-3333-4333-8333-333333333333']
const cursor = 'opaque+/='
const featured = { id, title: 'Título editorial', description: 'Descripción editorial', category: 'Comunidad', publicationDate: '2026-01-01', imageUrl: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==' }
const older = Array.from({ length: 3 }, (_, i) => ({ ...featured, id: `aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa${i}`, title: `Archivo ${i + 1}`, category: 'Misión', publicationDate: `2025-12-0${3 - i}` }))
const listingRequests = []
let continuationAttempts = 0
const profile = await mkdtemp(join(tmpdir(), 'iam-facea-chrome-'))
let server, chrome, socket
const delay = ms => new Promise(resolve => setTimeout(resolve, ms))
async function waitFor(fn, label) {
  for (let i = 0; i < 200; i++) {
    const value = await fn()
    if (value) return value
    await delay(100)
  }
  throw new Error(`Timed out waiting for ${label}`)
}
try {
  server = await createServer({
    root, envDir: false, cacheDir: join(profile, 'vite-cache'),
    define: { 'import.meta.env.VITE_SUPABASE_URL': JSON.stringify('http://127.0.0.1:1') },
    server: { host: '127.0.0.1', port: 0 },
    plugins: [{ name: 'synthetic-publication', configureServer(vite) {
      vite.middlewares.use((req, res, next) => {
        const url = new URL(req.url, 'http://localhost')
        const endpoint = '/functions/v1/publications'
        if (url.pathname !== endpoint && !url.pathname.startsWith(`${endpoint}/`)) return next()
        res.setHeader('Content-Type', 'application/json')
        if (url.pathname !== endpoint) {
          const item = [featured, ...older].find(entry => url.pathname === `${endpoint}/${entry.id}`)
          res.statusCode = item ? 200 : 404
          return res.end(JSON.stringify(item ?? {}))
        }
        listingRequests.push({ query: [...url.searchParams], auth: req.headers.authorization, apiKey: req.headers.apikey })
        if (url.searchParams.get('cursor') === cursor) {
          if (++continuationAttempts === 1) { res.statusCode = 503; return res.end('{}') }
          return res.end(JSON.stringify({ items: older, nextCursor: null }))
        }
        res.end(JSON.stringify({ items: [featured], nextCursor: cursor }))
      })
    } }],
  })
  await server.listen()
  const origin = `http://127.0.0.1:${server.httpServer.address().port}`
  chrome = spawn(chromeBin, ['--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--remote-debugging-address=127.0.0.1', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' })
  let spawnError
  chrome.on('error', error => { spawnError = error })
  const port = await waitFor(async () => {
    if (spawnError) throw spawnError
    if (chrome.exitCode !== null) throw new Error(`Chrome exited: ${chrome.exitCode}`)
    try { return (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0] } catch { return null }
  }, 'Chrome DevTools')
  const target = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' }).then(r => r.json())
  socket = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject })
  let sequence = 0
  const pending = new Map()
  socket.onmessage = event => {
    const message = JSON.parse(event.data)
    if (message.id) {
      const promise = pending.get(message.id)
      if (!promise) return
      pending.delete(message.id)
      message.error ? promise.reject(new Error(message.error.message)) : promise.resolve(message.result)
    } else if (message.method === 'Fetch.requestPaused') {
      const { requestId, request } = message.params
      const url = new URL(request.url)
      // The app's backend request is redirected to the synthetic, same-origin fixture.
      const fixture = url.origin === 'http://127.0.0.1:1' && /^\/functions\/v1\/publications(?:\/[^/]+)?$/.test(url.pathname)
      const local = url.origin === origin
      void cdp(fixture || local ? 'Fetch.continueRequest' : 'Fetch.failRequest', fixture
        ? { requestId, url: `${origin}${url.pathname}${url.search}` }
        : local ? { requestId } : { requestId, errorReason: 'BlockedByClient' }).catch(console.error)
    }
  }
  function cdp(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++sequence
      pending.set(id, { resolve, reject })
      socket.send(JSON.stringify({ id, method, params }))
    })
  }
  async function evaluate(expression) {
    const result = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text)
    return result.result.value
  }
  await cdp('Page.enable')
  await cdp('Runtime.enable')
  await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] })
  await cdp('Emulation.setDeviceMetricsOverride', { width: 320, height: 800, deviceScaleFactor: 1, mobile: false })
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `Object.defineProperty(navigator, 'clipboard', { value: { writeText: async value => { window.__copied = value } } })` })
  await cdp('Page.navigate', { url: `${origin}/index.html` })
  await waitFor(() => evaluate(`location.pathname === '/index.html' && !!document.querySelector('#inicio h1') && !!document.querySelector('#publicaciones')`), 'Landing at the explicit index document URL')
  const path = `/publicaciones/${id}`
  await cdp('Page.navigate', { url: `${origin}${path}?from=test#section` })
  const geometry = await waitFor(() => evaluate(`(() => {
    const button = document.querySelector('button[aria-label="Compartir publicación"]');
    if (!button || !document.querySelector('h1')?.textContent.includes('Título editorial')) return null;
    const r = button.getBoundingClientRect();
    return { width: innerWidth, page: document.documentElement.scrollWidth, left: r.left, right: r.right, top: r.top, bottom: r.bottom, height: innerHeight };
  })()`), 'Spanish publication detail')
  assert.equal(geometry.width, 320)
  assert.ok(geometry.page <= 320, `Horizontal page overflow: ${JSON.stringify(geometry)}`)
  assert.ok(geometry.left >= 0 && geometry.right <= 320 && geometry.top >= 0 && geometry.bottom <= geometry.height && geometry.right > geometry.left && geometry.bottom > geometry.top, `Share button not fully visible: ${JSON.stringify(geometry)}`)
  const x = (geometry.left + geometry.right) / 2, y = (geometry.top + geometry.bottom) / 2
  await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 })
  await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 })
  const copied = await waitFor(() => evaluate('window.__copied'), 'clipboard write after mouse click')
  assert.equal(copied, `${origin}${path}`)
  assert.equal(await evaluate(`document.querySelector('[role="status"]')?.textContent`), 'Enlace copiado.')
  console.log(`PASS: 320px detail, visible Share, no horizontal overflow, mouse click copied ${copied}`)

  await cdp('Page.navigate', { url: `${origin}/index.html` })
  const invoke = async selector => assert.equal(await evaluate(`(() => { const target = document.querySelector(${JSON.stringify(selector)}); if (!target || target.disabled) return false; target.click(); return true })()`), true, selector)
  await waitFor(() => evaluate(`!!document.querySelector('#publicaciones a[href="/publicaciones"]')`), 'Landing list link')
  await invoke('#publicaciones a[href="/publicaciones"]')
  const titles = () => evaluate(`Array.from(document.querySelectorAll('.publication-list-card h2'), node => node.textContent)`)
  await waitFor(async () => (await titles()).length === 1, 'first public page')
  assert.equal(await evaluate('location.pathname'), '/publicaciones')
  assert.deepEqual(await titles(), [featured.title])
  assert.equal(await evaluate('innerWidth'), 320)
  const listViewport = await evaluate(`({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth })`)
  assert.ok(listViewport.scroll <= listViewport.client, `Horizontal list overflow: ${JSON.stringify(listViewport)}`)
  await invoke('.publication-list-more button')
  await waitFor(() => evaluate(`document.querySelector('.publication-list-content [role="status"]')?.textContent`), 'load-more failure')
  assert.deepEqual(await titles(), [featured.title])
  await invoke('.publication-list-more button')
  await waitFor(async () => (await titles()).length === 4, 'retried cursor page')
  assert.deepEqual(await titles(), [featured.title, ...older.map(item => item.title)])
  assert.equal(await evaluate(`!!document.querySelector('.publication-list-more button')`), false)
  assert.deepEqual(listingRequests.slice(-3).map(r => r.query), [[], [['cursor', cursor]], [['cursor', cursor]]])
  assert.ok(listingRequests.every(r => !r.auth && !r.apiKey))

  const columns = () => evaluate(`getComputedStyle(document.querySelector('.publication-list-grid')).gridTemplateColumns.split(' ').length`)
  assert.equal(await columns(), 1)
  await cdp('Emulation.setDeviceMetricsOverride', { width: 800, height: 900, deviceScaleFactor: 1, mobile: false })
  await waitFor(async () => (await columns()) === 2, 'two columns on tablet')
  await cdp('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false })
  await waitFor(async () => (await columns()) === 3, 'three columns on desktop')
  const requestCount = listingRequests.length
  await invoke('.publication-list-filter button[aria-haspopup="menu"]')
  await waitFor(() => evaluate(`!!document.querySelector('.publication-list-filter [role="menu"]')`), 'public category menu')
  assert.equal(await evaluate(`(() => {
    const mission = [...document.querySelectorAll('.publication-list-filter [role="menuitemradio"]')].find(option => option.querySelector('[data-symbol="public"]'));
    mission?.click();
    return Boolean(mission);
  })()`), true)
  await waitFor(async () => (await titles()).length === 3, 'local category filtering')
  assert.deepEqual(await titles(), older.map(item => item.title))
  assert.equal(listingRequests.length, requestCount)
  for (const hiddenId of hiddenIds) assert.equal(await evaluate(`!!document.querySelector('a[href="/publicaciones/${hiddenId}"]')`), false)
  await invoke(`.publication-list-card[href="/publicaciones/${older[0].id}"]`)
  await waitFor(() => evaluate(`document.querySelector('h1')?.textContent === 'Archivo 1'`), 'opening detail from listing')
  await invoke('header a[href="/publicaciones"]')
  await waitFor(() => evaluate(`location.pathname === '/publicaciones' && !!document.querySelector('.publication-list-card')`), 'return to listing')
  for (const hiddenId of hiddenIds) {
    await cdp('Page.navigate', { url: `${origin}/publicaciones/${hiddenId}` })
    await waitFor(() => evaluate(`document.querySelector('main [role="status"]')?.textContent === 'No se encontró la publicación.'`), 'public detail 404')
    assert.equal(await evaluate(`!!document.querySelector('button[aria-label="Compartir publicación"]')`), false)
  }
  console.log('PASS: Landing → cursor list → detail → list, retry preserves cards, 1/2/3 columns, local filtering, anonymous requests, hidden detail 404 fixtures')
} finally {
  socket?.close()
  if (chrome?.pid && chrome.exitCode === null && chrome.signalCode === null) {
    chrome.kill()
    await new Promise(resolve => chrome.once('exit', resolve))
  }
  await server?.close()
  await rm(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 })
}
