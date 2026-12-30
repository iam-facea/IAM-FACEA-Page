import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ts from 'typescript'
import i18next from 'i18next'
import { loadPublications, formatPublicationDate } from '../src/landing/publications-api.ts'

const require = createRequire(import.meta.url)
const { I18nextProvider } = require('react-i18next')
const source = await readFile(new URL('../src/landing/Publications.tsx', import.meta.url), 'utf8')
const js = ts.transpileModule(source, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
  .replace('"react/jsx-runtime"', JSON.stringify(pathToFileURL(require.resolve('react/jsx-runtime')).href))
  .replace("'react'", JSON.stringify(pathToFileURL(require.resolve('react')).href))
  .replace("'react-i18next'", JSON.stringify(pathToFileURL(require.resolve('react-i18next')).href))
  .replace("'./publications-api'", JSON.stringify(new URL('../src/landing/publications-api.ts', import.meta.url).href))
const { PublicationsView } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`)
const item = { id: '1', title: 'Título editorial', description: 'Descripción editorial', category: 'Comunidad', publicationDate: '2026-01-01', imageUrl: 'https://example.test/image.jpg' }
const t = key => key
const render = state => renderToStaticMarkup(React.createElement(PublicationsView, { state, locale: 'en', t }))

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

test('cards show editorial content without detail links and format civil dates without drift', () => {
  const html = render({ status: 'ready', items: [item] })
  for (const value of [item.title, item.description, item.category, item.imageUrl]) assert.ok(html.includes(value))
  assert.match(html, /<time datetime="2026-01-01">Jan 1, 2026<\/time>/i)
  assert.doesNotMatch(html, /href="\/publicaciones\//)
  const multiple = render({ status: 'ready', items: [item, { ...item, id: '2' }, { ...item, id: '3' }] })
  assert.doesNotMatch(multiple, /href="\/publicaciones\//)
  assert.equal(formatPublicationDate('2026-01-01', 'es'), '1 ene 2026')
})


test('Landing navigation and footer retain links and social previews', async () => {
  const compile = async path => {
    let code = ts.transpileModule(await readFile(new URL(path, import.meta.url), 'utf8'), { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
      .replace('"react/jsx-runtime"', JSON.stringify(pathToFileURL(require.resolve('react/jsx-runtime')).href))
      .replace("'react'", JSON.stringify(pathToFileURL(require.resolve('react')).href))
      .replace("'react-i18next'", JSON.stringify(pathToFileURL(require.resolve('react-i18next')).href))
      .replace(/import (\w+) from ['"]\.\/assets\/[^'"]+['"];?/g, 'const $1 = "asset";')
      .replace(/import \{ instagram \} from ['"]\.\/LandingNavigation['"];?/, 'const instagram = "https://example.test";')
    return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)
  }
  const { LandingNavigation } = await compile('../src/landing/LandingNavigation.tsx')
  const { SocialAndFooter } = await compile('../src/landing/LandingStaticSections.tsx')
  const instance = i18next.createInstance()
  await instance.init({ lng: 'en', resources: { en: { translation: { landing: { nav: { language: 'Change language' } } } } } })
  const renderShared = component => renderToStaticMarkup(React.createElement(I18nextProvider, { i18n: instance }, React.createElement(component)))
  const nav = renderShared(LandingNavigation)
  assert.match(nav, /href="#publicaciones"/)
  assert.match(nav, /aria-label="Change language"/)
  const footer = renderShared(SocialAndFooter)
  assert.match(footer, /id="social-media-heading"/)
  assert.match(footer, /href="#publicaciones"/)
})
