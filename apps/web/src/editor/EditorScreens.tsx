import type { Session } from '@supabase/supabase-js'
import { useEffect, useState, useSyncExternalStore, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import logo from '../landing/assets/logo.png'
import { createEditorialAuthClient, signInWithPassword, signOutThisDevice } from './auth'
import { createEditorialStore, selectEditorialPublications } from './editorial-store'

const url = import.meta.env.VITE_SUPABASE_URL ?? ''
const key = import.meta.env.VITE_SUPABASE_ANON_KEY ?? ''
const client = createEditorialAuthClient(url, key)
const store = createEditorialStore(url, key.trim())

function useSession() {
  const [session, setSession] = useState<Session | null | undefined>(undefined)
  useEffect(() => {
    if (!client) { setSession(null); return }
    const { data: { subscription } } = client.auth.onAuthStateChange((_event, next) => {
      store.setSession(next)
      setSession(next)
    })
    return () => { subscription.unsubscribe(); store.setSession(null) }
  }, [])
  return session
}

function Header({ title }: { title?: string }) {
  const { t } = useTranslation()
  return <nav className="sticky top-0 z-50 flex h-16 items-center justify-between bg-[#0D153B] px-4 text-white shadow-md md:px-10">
    <Link to="/" aria-label={t('editor.back')} className="text-sm font-semibold uppercase tracking-wide"><span aria-hidden="true">←</span> <span className="hidden sm:inline">{t('editor.back')}</span></Link>
    {title && <span className="text-center text-lg font-bold">{title}</span>}
    <img src={logo} alt={t('landing.nav.logo')} className="h-9 w-9 object-contain" />
  </nav>
}

export function Login() {
  const { t } = useTranslation()
  const signOutWarning = useLocation().state?.signOutWarning === true
  const session = useSession()
  const [show, setShow] = useState(false)
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)
  if (session) return <Navigate to="/editor/publicaciones" replace />
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!client) return
    const data = new FormData(event.currentTarget)
    setBusy(true); setError(false)
    try { await signInWithPassword(client.auth, String(data.get('email')), String(data.get('password'))) }
    catch { setError(true) }
    finally { setBusy(false) }
  }
  return <div className="min-h-screen bg-[#f9f9fb] text-[#0D153B]"><Header /><main className="mx-auto w-full max-w-[440px] px-4 pb-12 pt-24">
    <div className="rounded-xl border border-[#E2E2E4] bg-white p-8 shadow-sm md:p-10">
      <h1 className="mb-3 text-center font-display text-3xl font-bold">{t('editor.login')}</h1>
      <p className="mb-8 text-center text-sm text-[#46464e]">{t('editor.loginIntro')}</p>
      {signOutWarning && <p role="status" className="mb-5 text-sm text-[#46464e]">{t('editor.localSignOutNotice')}</p>}
      <form onSubmit={submit} className="space-y-5">
        <div><label htmlFor="editor-email" className="mb-2 block text-xs font-semibold uppercase tracking-wider">{t('editor.email')}</label><input id="editor-email" name="email" type="email" autoComplete="username" required className="w-full rounded-xl border border-[#E2E2E4] bg-[#f3f3f5] px-4 py-3 text-sm" /></div>
        <div><label htmlFor="editor-password" className="mb-2 block text-xs font-semibold uppercase tracking-wider">{t('editor.password')}</label><div className="relative"><input id="editor-password" name="password" type={show ? 'text' : 'password'} autoComplete="current-password" required className="w-full rounded-xl border border-[#E2E2E4] bg-[#f3f3f5] px-4 py-3 pr-16 text-sm" /><button type="button" aria-pressed={show} onClick={() => setShow(!show)} className="absolute inset-y-0 right-3 text-xs">{t(show ? 'editor.hide' : 'editor.show')}</button></div></div>
        {!client && <p role="alert" className="text-sm text-red-700">{t('editor.configurationUnavailable')}</p>}
        {error && <p role="alert" className="text-sm text-red-700">{t('editor.signInError')}</p>}
        <button disabled={!client || busy || session === undefined} className="w-full rounded-xl bg-[#0D153B] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white disabled:opacity-50">{t('editor.login')} →</button>
      </form>
    </div><p className="mt-8 text-center text-xs uppercase tracking-widest text-[#76767f]">{t('editor.portal')}</p>
  </main></div>
}

export function EditorialList() {
  const { t } = useTranslation()
  const session = useSession()
  const state = useSyncExternalStore(store.subscribe, store.getState)
  const navigate = useNavigate()
  const [signOutState, setSignOutState] = useState<'idle' | 'pending' | 'failed'>('idle')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [category, setCategory] = useState('')
  const [order, setOrder] = useState('original')
  useEffect(() => { if (session && signOutState === 'idle') void store.load() }, [session, signOutState])
  if (session === null && signOutState === 'idle') return <Navigate to="/login" replace />

  async function signOut() {
    if (!client || signOutState === 'pending') return
    setSignOutState('pending')
    store.setSession(null)
    const outcome = await signOutThisDevice(client.auth)
    if (outcome === 'not-confirmed') {
      setSignOutState('failed')
      return
    }
    void navigate('/login', { replace: true, state: { signOutWarning: outcome === 'local-only' } })
  }
  const visible = selectEditorialPublications(state.items, search, status, category, order)
  const categories = [...new Set(state.items.map(item => item.category))].sort()
  return <div className="min-h-screen bg-[#f9f9fb] text-[#1a1c1d]"><Header title={t('editor.title')} /><main className="mx-auto max-w-7xl space-y-10 px-4 py-12 md:px-10">
    <header className="flex flex-wrap items-start justify-between gap-4"><div><h1 className="mb-2 font-display text-3xl font-bold text-[#0D153B] md:text-4xl">{t('editor.title')}</h1><p className="text-[#46464e]">{t('editor.intro')}</p></div><button type="button" disabled={signOutState === 'pending'} onClick={() => void signOut()} className="rounded-xl border border-[#0D153B] px-4 py-2 text-sm">{t('editor.signOut')}</button></header>
    {signOutState === 'failed' ? <p role="alert">{t('editor.signOutFailed')}</p> : signOutState === 'pending' ? <p role="status">{t('editor.signingOut')}</p> : <>
    {session && <><div className="flex flex-col gap-4 md:flex-row"><label className="flex-1"><span className="sr-only">{t('list.search')}</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder={t('list.searchPlaceholder')} className="w-full rounded-xl bg-[#dce2f3] px-4 py-4" /></label><label className="flex items-center gap-2 rounded-xl bg-white px-4">{t('editor.status')}<select value={status} onChange={e => setStatus(e.target.value)} className="border-0 bg-transparent py-4"><option value="all">{t('editor.all')}</option><option value="published">{t('editor.published')}</option><option value="draft">{t('editor.draft')}</option></select></label><label className="flex items-center gap-2 rounded-xl bg-white px-4">{t('list.category')}<select value={category} onChange={e => setCategory(e.target.value)} className="border-0 bg-transparent py-4"><option value="">{t('list.allCategories')}</option>{categories.map(value => <option key={value} value={value}>{value}</option>)}</select></label><label className="flex items-center gap-2 rounded-xl bg-white px-4">{t('list.order')}<select value={order} onChange={e => setOrder(e.target.value)} className="border-0 bg-transparent py-4"><option value="original">{t('list.apiOrder')}</option><option value="publication">{t('editor.publicationDate')}</option><option value="updated">{t('editor.updated')}</option><option value="title">{t('list.alphabetical')}</option><option value="category">{t('list.category')}</option></select></label></div><p className="text-xs text-[#46464e]">{t('list.loadedOnly')}</p></>}
    {(!session || state.status === 'loading') && <p role="status">{t('list.loading')}</p>}
    {(state.status === 'unauthorized' || state.status === 'forbidden') && <div role="alert"><p>{t(state.status === 'unauthorized' ? 'editor.unauthorized' : 'editor.forbidden')}</p><button onClick={() => void store.load()} className="underline">{t('list.retry')}</button></div>}
    {state.status === 'error' && <div role="alert"><p>{t('list.unavailable')}</p><button onClick={() => void store.load(state.items.length > 0)} className="underline">{t('list.retry')}</button></div>}
    {state.status === 'ready' && state.items.length === 0 && <p>{t('list.empty')}</p>}
    {state.status === 'ready' && state.items.length > 0 && visible.length === 0 && <p>{t('list.noMatches')}</p>}
    <section className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">{visible.map(item => <article key={item.id} className="overflow-hidden rounded-xl bg-[#f3f3f5] shadow-sm"><div className="relative flex aspect-[4/3] flex-col justify-end bg-[#0D153B] p-6 text-white">{item.image?.url && <img src={item.image.url} alt="" className="absolute inset-0 h-full w-full object-cover" />}<div className="absolute inset-0 bg-gradient-to-t from-black/90 to-black/10" /><div className="relative"><p className="mb-3 text-xs uppercase">{item.publicationDate} · {item.category}</p><h2 className="font-display text-xl font-bold">{item.title}</h2><p className="mt-2 line-clamp-2 text-sm">{item.description}</p></div></div><div className="space-y-3 p-5"><p className="text-xs font-semibold uppercase">{t(item.status === 'draft' ? 'editor.draft' : 'editor.published')}</p><p className="border-t pt-3 text-xs text-[#46464e]">{t('editor.updated')}: {item.updatedAt}</p></div></article>)}</section>
    {state.nextCursor && state.status === 'ready' && <button onClick={() => void store.load(true)} className="rounded-xl bg-[#0D153B] px-6 py-3 text-white">{t('list.loadMore')}</button>}
    </>}
  </main></div>
}
