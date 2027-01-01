import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import ts from 'typescript'
import i18next from 'i18next'
import { loadPublications, formatPublicationDate } from '../src/landing/publications-api.ts'
import * as api from '../src/landing/publications-api.ts'

const require = createRequire(import.meta.url)
const { I18nextProvider } = require('react-i18next')
const source = await readFile(new URL('../src/landing/Publications.tsx', import.meta.url), 'utf8')
const js = ts.transpileModule(source, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
  .replace('"react/jsx-runtime"', JSON.stringify(pathToFileURL(require.resolve('react/jsx-runtime')).href))
  .replace("'react'", JSON.stringify(pathToFileURL(require.resolve('react')).href))
  .replace("'react-i18next'", JSON.stringify(pathToFileURL(require.resolve('react-i18next')).href))
  .replace("'react-router-dom'", JSON.stringify(import.meta.resolve('react-router-dom')))
  .replace("'./publications-api'", JSON.stringify(new URL('../src/landing/publications-api.ts', import.meta.url).href))
const { PublicationsView } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`)
const item = { id: '1', title: 'Título editorial', description: 'Descripción editorial', category: 'Comunidad', publicationDate: '2026-01-01', imageUrl: 'https://example.test/image.jpg' }
const t = key => key
const render = state => renderToStaticMarkup(React.createElement(MemoryRouter, null, React.createElement(PublicationsView, { state, locale: 'en', t })))

test('public list uses native GET without credentials or API headers and preserves response order', async () => {
  let request
  const result = await loadPublications('https://example.test/', async (...args) => { request = args; return { ok: true, json: async () => ({ items: [item, { ...item, id: '2' }], nextCursor: null }) } })
  assert.equal(request[0], 'https://example.test/functions/v1/publications?limit=5')
  assert.deepEqual(request[1], { method: 'GET', credentials: 'omit' })
  assert.deepEqual(result.items.map(entry => entry.id), ['1', '2'])
})

test('missing configuration and request errors do not return simulated publications', async () => {
  let called = false
  await assert.rejects(loadPublications('', async () => { called = true }))
  assert.equal(called, false)
  await assert.rejects(loadPublications('https://example.test', async () => { throw Error('network') }))
  await assert.rejects(loadPublications('https://example.test', async () => ({ ok: false })))
})

test('loading, empty and unavailable states use the existing catalog keys', () => {
  for (const status of ['loading', 'empty', 'unavailable']) assert.match(render({ status }), new RegExp(`landing.publications.${status}`))
})

test('carousel exposes active, neighboring and hidden cards and localized controls', () => {
  const items = Array.from({ length: 5 }, (_, index) => ({ ...item, id: String(index + 1) }))
  const html = render({ status: 'ready', items })
  assert.match(html, /data-position="active"[^>]*aria-current="true"|aria-current="true"[^>]*data-position="active"/)
  assert.match(html, /data-position="previous"/)
  assert.match(html, /data-position="next"/)
  assert.match(html, /data-position="hidden"[^>]*aria-hidden="true"|aria-hidden="true"[^>]*data-position="hidden"/)
  assert.match(html, /aria-label="landing.publications.previous"/)
  assert.match(html, /aria-label="landing.publications.next"/)
})

test('cards show editorial content with only the centered detail link and format civil dates without drift', () => {
  const html = render({ status: 'ready', items: [item] })
  for (const value of [item.title, item.description, item.category, item.imageUrl]) assert.ok(html.includes(value))
  assert.match(html, /<time datetime="2026-01-01">Jan 1, 2026<\/time>/i)
  assert.match(html, /href="\/publicaciones\/1"/)
  const multiple = render({ status: 'ready', items: [item, { ...item, id: '2' }, { ...item, id: '3' }] })
  assert.equal((multiple.match(/href="\/publicaciones\//g) || []).length, 1)
  assert.doesNotMatch(multiple, /href="\/publicaciones\/[23]"/)
  assert.equal(formatPublicationDate('2026-01-01', 'es'), '1 ene 2026')
})

test('detail cover retains the title and metadata without the editorial description', async () => {
  const source = await readFile(new URL('../src/publications/PublicationCover.tsx', import.meta.url), 'utf8')
  const code = ts.transpileModule(source, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
    .replace('"react/jsx-runtime"', JSON.stringify(pathToFileURL(require.resolve('react/jsx-runtime')).href))
    .replace("'react'", JSON.stringify(pathToFileURL(require.resolve('react')).href))
    .replace("'../landing/publications-api'", JSON.stringify(new URL('../src/landing/publications-api.ts', import.meta.url).href))
    .replace("'./cover-scroll'", JSON.stringify(new URL('../src/publications/cover-scroll.ts', import.meta.url).href))
    .replace("import './publication-cover.css';", '')
  const { PublicationCover } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)
  const description = 'Full editorial text '.repeat(80) + 'END OF DESCRIPTION'
  const html = renderToStaticMarkup(React.createElement(PublicationCover, { item: { ...item, description }, locale: 'en', label: 'Cover', headerRef: { current: null } }))
  assert.ok(!html.includes(description))
  assert.match(html, /<h1[^>]*>Título editorial<\/h1>/)
  assert.match(html, /Jan 1, 2026/)
  assert.ok(html.includes(item.category))
})

test('cover compensation is bounded and disabled for reduced motion', async () => {
  const { coverOffset } = await import('../src/publications/cover-scroll.ts')
  assert.equal(coverOffset(64, 100, 500, false), 0)
  assert.equal(coverOffset(64, -50, 500, false), 114)
  assert.equal(coverOffset(64, -600, 500, false), 500)
  assert.equal(coverOffset(64, -50, 500, true), 0)
})

test('shared navigation and footer retain Landing links and omit previews on detail', async () => {
  const compile = async (path, replace) => {
    const input = await readFile(new URL(path, import.meta.url), 'utf8')
    let code = ts.transpileModule(input, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
      .replace('"react/jsx-runtime"', JSON.stringify(pathToFileURL(require.resolve('react/jsx-runtime')).href))
      .replace("'react'", JSON.stringify(pathToFileURL(require.resolve('react')).href))
      .replace("'react-i18next'", JSON.stringify(pathToFileURL(require.resolve('react-i18next')).href))
      .replace("'react-router-dom'", JSON.stringify(import.meta.resolve('react-router-dom')))
      .replace(/import (\w+) from ['"]\.\/assets\/[^'"]+['"];?/g, 'const $1 = "asset";')
    code = replace(code)
    return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)
  }
  const { LandingNavigation } = await compile('../src/landing/LandingNavigation.tsx', code => code)
  const { SocialAndFooter } = await compile('../src/landing/LandingStaticSections.tsx', code => code.replace(/import \{ instagram \} from ['"]\.\/LandingNavigation['"];?/, 'const instagram = "https://example.test";'))
  const instance = i18next.createInstance()
  await instance.init({ lng: 'en', resources: { en: { translation: { detail: { back: 'Back to publications' }, landing: { nav: { language: 'Change language', publications: 'Publications' } } } } } })
  const renderShared = (component, props) => renderToStaticMarkup(React.createElement(MemoryRouter, null, React.createElement(I18nextProvider, { i18n: instance }, React.createElement(component, props))))
  const landingNav = renderShared(LandingNavigation, {})
  const detailNav = renderShared(LandingNavigation, { detail: true })
  assert.match(landingNav, /href="#publicaciones"/)
  assert.match(landingNav, /aria-label="Change language"/)
  assert.match(detailNav, /<header[^>]*sticky[^>]*h-16/)
  assert.match(detailNav, /href="\/#publicaciones"/)
  assert.match(detailNav, /class="hidden flex-1 justify-center sm:flex"><span[^>]*>Publications/)
  assert.match(detailNav, /class="flex shrink-0 items-center justify-end gap-2 sm:gap-4 sm:flex-1"/)
  assert.match(detailNav, /aria-label="Change language"/)
  const landingFooter = renderShared(SocialAndFooter, {})
  const detailFooter = renderShared(SocialAndFooter, { detail: true })
  assert.match(landingFooter, /id="social-media-heading"/)
  assert.doesNotMatch(detailFooter, /id="social-media-heading"/)
  assert.match(detailFooter, /href="\/#publicaciones"/)
})

test('listing consumes opaque cursors anonymously and rejects invalid pages', async () => {
  const { loadPublicationPage } = await import('../src/landing/publications-api.ts')
  const requests = []
  const fetcher = async (...args) => { requests.push(args); return { ok: true, json: async () => ({ items: [item], nextCursor: 'a+/= ?' }) } }
  assert.equal((await loadPublicationPage('https://example.test/', null, fetcher)).nextCursor, 'a+/= ?')
  await loadPublicationPage('https://example.test/', 'a+/= ?', fetcher)
  assert.deepEqual(requests, [
    ['https://example.test/functions/v1/publications', { method: 'GET', credentials: 'omit' }],
    ['https://example.test/functions/v1/publications?cursor=a%2B%2F%3D+%3F', { method: 'GET', credentials: 'omit' }],
  ])
  await assert.rejects(loadPublicationPage('', null, fetcher))
  await assert.rejects(loadPublicationPage('https://example.test', null, async () => ({ ok: false })))
  await assert.rejects(loadPublicationPage('https://example.test', null, async () => ({ ok: true, json: async () => ({ items: [], nextCursor: 3 }) })))
})

test('listing model handles retry and concurrent requests without losing cursor or cards', async () => {
  const { createPublicationList } = await import('../src/publications/publication-list-model.ts')
  let resolve
  const calls = []
  const load = cursor => { calls.push(cursor); return new Promise((yes, no) => { resolve = { yes, no } }) }
  const model = createPublicationList(load, () => {})
  const first = model.load()
  await model.load()
  assert.deepEqual(calls, [null])
  resolve.yes({ items: [item], nextCursor: 'opaque' }); await first
  assert.deepEqual(model.get().items, [item])
  const second = model.load(); resolve.no(Error('network')); await second
  assert.equal(model.get().status, 'ready')
  assert.equal(model.get().moreError, true)
  assert.equal(model.get().nextCursor, 'opaque')
  assert.deepEqual(model.get().items, [item])
  const retry = model.load(); resolve.yes({ items: [{ ...item, id: '2' }], nextCursor: null }); await retry
  assert.deepEqual(calls, [null, 'opaque', 'opaque'])
  assert.deepEqual(model.get().items.map(x => x.id), ['1', '2'])
  await model.load(); assert.equal(calls.length, 3)
  const broken = createPublicationList(async () => { throw Error('network') }, () => {})
  await broken.load(); assert.equal(broken.get().status, 'unavailable')
  const empty = createPublicationList(async () => ({ items: [], nextCursor: null }), () => {})
  await empty.load(); assert.equal(empty.get().status, 'empty')
})

test('listing search category and explicit sorting operate only on loaded items', async () => {
  const { selectPublications } = await import('../src/publications/publication-list-model.ts')
  const items = [{ ...item, id: '1', title: 'Zeta', publicationDate: '2026-02-01' }, { ...item, id: '2', title: 'Alfa', category: 'Misión', publicationDate: '2025-01-01' }, { ...item, id: '3', title: 'Beta', publicationDate: '2026-01-01' }]
  const ids = (query, category, order) => selectPublications(items, query, category, order).map(x => x.id)
  assert.deepEqual(ids('', '', 'api'), ['1', '2', '3'])
  assert.deepEqual(ids('', '', 'oldest'), ['2', '3', '1'])
  assert.deepEqual(ids('', '', 'newest'), ['1', '3', '2'])
  assert.deepEqual(ids('', '', 'title'), ['2', '3', '1'])
  assert.deepEqual(ids('título', 'Comunidad', 'api'), [])
  assert.deepEqual(ids('BETA', 'Comunidad', 'api'), ['3'])
  assert.deepEqual(ids('', 'Misión', 'api'), ['2'])
  assert.deepEqual(items.map(x => x.id), ['1', '2', '3'])
})

test('listing renders localized controls and Landing CTA links to the list', async () => {
  const moduleUrl = async (path, replacements) => {
    const input = await readFile(new URL(path, import.meta.url), 'utf8')
    let code = ts.transpileModule(input, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
      .replace('"react/jsx-runtime"', JSON.stringify(pathToFileURL(require.resolve('react/jsx-runtime')).href))
      .replace("'react'", JSON.stringify(pathToFileURL(require.resolve('react')).href))
      .replace("'react-i18next'", JSON.stringify(pathToFileURL(require.resolve('react-i18next')).href))
      .replace("'react-router-dom'", JSON.stringify(import.meta.resolve('react-router-dom')))
      .replace(/import ['"][^'"]+\.css['"];?/g, '')
    for (const [from, to] of replacements) code = code.replace(from, to)
    return `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`
  }
  const compile = async (path, replacements) => import(await moduleUrl(path, replacements))
  const materialSymbol = await moduleUrl('../src/MaterialSymbol.tsx', [])
  const filters = await moduleUrl('../src/publications/PublicationFilters.tsx', [
    [/from ['"]\.\.\/MaterialSymbol['"]/, `from ${JSON.stringify(materialSymbol)}`],
  ])
  const stubNav = 'const LandingNavigation = () => null;'
  const stubSections = 'const SocialAndFooter = () => null; const HeroAndAbout = () => null; const HistoryActivitiesAndSupport = () => null;'
  const { PublicationList } = await compile('../src/publications/PublicationList.tsx', [
    [/import \{ LandingNavigation \} from ['"][^'"]+['"];?/, stubNav],
    [/import \{ SocialAndFooter \} from ['"][^'"]+['"];?/, stubSections],
    [/from ['"]\.\.\/landing\/publications-api['"]/, `from ${JSON.stringify(new URL('../src/landing/publications-api.ts', import.meta.url).href)}`],
    [/from ['"]\.\/publication-list-model['"]/, `from ${JSON.stringify(new URL('../src/publications/publication-list-model.ts', import.meta.url).href)}`],
    [/from ['"]\.\/PublicationFilters['"]/, `from ${JSON.stringify(filters)}`],
  ])
  const { Landing } = await compile('../src/landing/Landing.tsx', [
    [/import \{ LandingNavigation \} from ['"][^'"]+['"];?/, stubNav],
    [/import \{ HeroAndAbout, HistoryActivitiesAndSupport, SocialAndFooter \} from ['"][^'"]+['"];?/, stubSections],
  ])
  const instance = i18next.createInstance()
  await instance.init({ lng: 'en', resources: { en: { translation: { list: { title: 'Publications', filters: 'Filters', search: 'Search', categoryFilter: 'Category: {{value}}', orderFilter: 'Sort: {{value}}', allCategories: 'All', newest: 'Most recent', loadedOnly: 'Loaded items only', loading: 'Loading' }, landing: { publications: { all: 'See all' } } } } } })
  const renderPage = component => renderToStaticMarkup(React.createElement(MemoryRouter, null, React.createElement(I18nextProvider, { i18n: instance }, React.createElement(component))))
  const list = renderPage(PublicationList)
  assert.match(list, /<h1>Publications<\/h1>/)
  assert.match(list, /Loaded items only/)
  assert.match(list, /<input[^>]*type="search"/)
  assert.equal((list.match(/aria-haspopup="menu"/g) || []).length, 2)
  assert.doesNotMatch(list, /<select\b/)
  assert.match(list, /Category: All/)
  assert.match(list, /Sort: Most recent/)
  assert.match(list, /data-symbol="category"/)
  assert.match(list, /data-symbol="sort"/)
  assert.match(list, /role="status">Loading/)
  assert.match(renderPage(Landing), /href="\/publicaciones"[^>]*>See all/)
})

test('public detail fetches the requested id anonymously and distinguishes missing from errors', async () => {
  let request
  assert.deepEqual(await api.loadPublication('https://example.test/', 'abc', async (...args) => { request = args; return { ok: true, json: async () => item } }), item)
  assert.deepEqual(request, ['https://example.test/functions/v1/publications/abc', { method: 'GET', credentials: 'omit' }])
  assert.equal(await api.loadPublication('https://example.test', 'abc', async () => ({ ok: false, status: 404 })), null)
  await assert.rejects(api.loadPublication('', 'abc'))
  await assert.rejects(api.loadPublication('https://example.test', 'abc', async () => ({ ok: false, status: 500 })))
  await assert.rejects(api.loadPublication('https://example.test', 'abc', async () => { throw Error('network') }))
})
