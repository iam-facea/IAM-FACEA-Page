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
        if (req.url !== `/functions/v1/publications/${id}`) return next()
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ id, title: 'Título editorial', description: 'Descripción editorial', category: 'Comunidad', publicationDate: '2026-01-01', imageUrl: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==' }))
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
      const fixture = url.origin === 'http://127.0.0.1:1' && url.pathname === `/functions/v1/publications/${id}`
      const local = url.origin === origin
      void cdp(fixture || local ? 'Fetch.continueRequest' : 'Fetch.failRequest', fixture
        ? { requestId, url: `${origin}${url.pathname}` }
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
} finally {
  socket?.close()
  if (chrome?.pid && chrome.exitCode === null && chrome.signalCode === null) {
    chrome.kill()
    await new Promise(resolve => chrome.once('exit', resolve))
  }
  await server?.close()
  await rm(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 })
}
