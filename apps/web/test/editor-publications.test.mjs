import test from 'node:test'
import assert from 'node:assert/strict'
import { createEditorialStore, selectEditorialPublications } from '../src/editor/editorial-store.ts'
import { signInWithPassword } from '../src/editor/auth.ts'

test('filters and sorts loaded editorial publications without changing server order', () => {
  const items = [{ ...item, id: '1', title: 'Zeta' }, { ...item, id: '2', title: 'Alfa', category: 'Other', status: 'published' }]
  assert.deepEqual(selectEditorialPublications(items, '', 'all', 'Other', 'title').map(x => x.id), ['2'])
  assert.deepEqual(selectEditorialPublications(items, 'zeta', 'draft', '', 'original').map(x => x.id), ['1'])
  assert.deepEqual(selectEditorialPublications(items, '', 'all', '', 'title').map(x => x.id), ['2', '1'])
  assert.deepEqual(items.map(x => x.id), ['1', '2'])
})

test('password sign-in delegates only email and password and propagates failure', async () => {
  let credentials
  const auth = { signInWithPassword: async value => { credentials = value; return { error: null } } }
  await signInWithPassword(auth, 'editor@example.test', 'password')
  assert.deepEqual(credentials, { email: 'editor@example.test', password: 'password' })
  await assert.rejects(signInWithPassword({ signInWithPassword: async () => ({ error: new Error('denied') }) }, 'a', 'b'))
})

test('invalid editorial configuration leaves the auth adapter unavailable without throwing', async () => {
  const { createEditorialAuthClient } = await import('../src/editor/auth.ts')
  assert.equal(createEditorialAuthClient('not-a-url', 'fixture-public-key'), null)
})

test('logout requests local scope and distinguishes a failed server revocation from a retained session', async () => {
  const { signOutThisDevice } = await import('../src/editor/auth.ts')
  const scopes = []
  const denied = new Error('Synthetic Auth unavailable')
  const auth = {
    signOut: async ({ scope }) => { scopes.push(scope); return { error: denied } },
    getSession: async () => ({ data: { session: null }, error: null }),
  }
  assert.equal(await signOutThisDevice(auth), 'local-only')
  assert.equal(await signOutThisDevice({ ...auth, getSession: async () => ({ data: { session: { user: 'editor' } }, error: null }) }), 'not-confirmed')
  assert.equal(await signOutThisDevice({ ...auth, signOut: async () => ({ error: null }) }), 'signed-out')
  assert.deepEqual(scopes, ['local', 'local'])
})

const session = (id, token = id) => ({ user: { id }, access_token: token })
const item = { id: '1', title: 'Draft', description: 'Text', category: 'Mission', publicationDate: '2026-01-01', status: 'draft', createdAt: '2026-01-01T00:00:00Z', updatedAt: '2026-01-01T00:00:00Z', publishedAt: null, image: { id: 'image', url: 'https://example.test/image' } }
const response = (body, status = 200) => new Response(JSON.stringify(body), { status })
const deferred = () => { let resolve; const promise = new Promise(r => { resolve = r }); return { promise, resolve } }

test('session controls requests; bearer, public key and opaque cursor reach endpoint', async () => {
  const calls = []
  const store = createEditorialStore('https://example.test/', 'public', async (...args) => { calls.push(args); return response({ items: [item], nextCursor: 'opaque+/=' }) })
  await store.load(); assert.equal(calls.length, 0)
  store.setSession(session('a', 'jwt')); await store.load()
  assert.equal(store.getState().items[0].status, 'draft')
  await store.load(true)
  assert.equal(calls[0][0], 'https://example.test/functions/v1/editor-publications')
  assert.equal(calls[0][1].headers.Authorization, 'Bearer jwt')
  assert.equal(calls[0][1].headers.apikey, 'public')
  assert.equal(new URL(calls[1][0]).searchParams.get('cursor'), 'opaque+/=')
})

test('denial on pagination clears protected data and permits retry', async () => {
  let n = 0
  const store = createEditorialStore('https://example.test', 'public', async () => ++n === 2 ? response({}, 403) : response({ items: [item], nextCursor: 'next' }))
  store.setSession(session('a')); await store.load(); await store.load(true)
  assert.deepEqual(store.getState().items, []); assert.equal(store.getState().status, 'forbidden')
  await store.load(); assert.equal(store.getState().items.length, 1)
})

test('401 clears data and identity changes reject late responses', async () => {
  const pending = deferred(); let n = 0
  const store = createEditorialStore('https://example.test', 'public', async () => ++n === 1 ? pending.promise : response({}, 401))
  store.setSession(session('a')); const old = store.load(); store.setSession(session('b'))
  pending.resolve(response({ items: [item], nextCursor: null })); await old
  assert.deepEqual(store.getState().items, [])
  await store.load(); assert.equal(store.getState().status, 'unauthorized')
  store.setSession(null); assert.deepEqual(store.getState().items, [])
})

test('loading, empty, error and published responses remain distinct', async () => {
  let n = 0; const pending = deferred()
  const store = createEditorialStore('https://example.test', 'public', async () => ++n === 1 ? pending.promise : n === 2 ? response({}, 500) : response({ items: [{ ...item, status: 'published', publishedAt: '2026-01-01T00:00:00Z' }], nextCursor: null }))
  store.setSession(session('a')); const p = store.load(); assert.equal(store.getState().status, 'loading')
  pending.resolve(response({ items: [], nextCursor: null })); await p; assert.equal(store.getState().status, 'ready'); assert.deepEqual(store.getState().items, [])
  await store.load(); assert.equal(store.getState().status, 'error')
  await store.load(); assert.equal(store.getState().items[0].status, 'published')
})
