import type { Session } from '@supabase/supabase-js'
import { useEffect, useState, useSyncExternalStore, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import logo from '../landing/assets/logo.png'
import { createEditorialAuthClient, signInWithPassword, signOutThisDevice } from './auth'
import { createEditorialStore, selectEditorialPublications } from './editorial-store'
import { EditorialFilters, type EditorialFilterValues } from '../publications/PublicationFilters'
import { MaterialSymbol } from '../MaterialSymbol'
import { EditorialPublicationCard } from './EditorialPublicationCard'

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
  const back = <Link to="/" aria-label={t('editor.back')} className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium hover:opacity-80">
    <MaterialSymbol name="arrow_back" className={title ? 'text-sm' : 'text-[20px]'} />
    <span className="hidden sm:inline">{t(title ? 'editor.backShort' : 'editor.back')}</span>
  </Link>
  if (!title) return <nav className="sticky top-0 z-50 flex h-16 items-center justify-between bg-[#0D153B] px-4 text-white shadow-md md:px-8">
    {back}<img src={logo} alt={t('landing.nav.logo')} className="h-9 w-9 object-contain" />
  </nav>
  return <nav className="sticky top-0 z-50 grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 border-b border-white/10 bg-[#0D153B] px-4 py-2 text-white shadow-xl shadow-black/40 md:h-16 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:px-10 md:py-0">
    <div className="col-start-1 row-start-1 flex min-w-0 items-center gap-2 md:gap-4">
      <img src={logo} alt={t('landing.nav.logo')} className="h-8 w-8 shrink-0 object-contain brightness-0 invert" />
      <span aria-hidden="true" className="hidden h-6 w-px shrink-0 bg-white/20 sm:block" />{back}
    </div>
    <span className="col-span-2 col-start-1 row-start-2 text-center text-base font-bold tracking-tight md:col-span-1 md:col-start-2 md:row-start-1 md:text-xl">{title}</span>
    <div className="col-start-2 row-start-1 flex items-center justify-end gap-2 md:col-start-3 md:gap-4">
      <button type="button" disabled className="flex min-h-9 cursor-not-allowed items-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-2.5 py-2 text-[10px] font-bold uppercase tracking-wide text-[#0D153B] md:px-4 md:text-xs">
        <MaterialSymbol name="add" className="text-lg" />{t('editor.newPublication')}
      </button>
      <button type="button" disabled aria-label={t('editor.profile')} className="grid h-9 w-9 cursor-not-allowed place-items-center rounded-full border-2 border-white/30 bg-white/10 md:h-10 md:w-10">
        <MaterialSymbol name="account_circle" className="text-2xl" />
      </button>
    </div>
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
        <div><label htmlFor="editor-password" className="mb-2 block text-xs font-semibold uppercase tracking-wider">{t('editor.password')}</label><div className="relative"><input id="editor-password" name="password" type={show ? 'text' : 'password'} autoComplete="current-password" required className="w-full rounded-xl border border-[#E2E2E4] bg-[#f3f3f5] px-4 py-3 pr-16 text-sm" /><button type="button" aria-label={t(show ? 'editor.hide' : 'editor.show')} aria-pressed={show} onClick={() => setShow(!show)} className="absolute inset-y-0 right-3 grid place-items-center text-[#46464e]"><MaterialSymbol name={show ? 'visibility_off' : 'visibility'} className="text-[20px]" /></button></div></div>
        {!client && <p role="alert" className="text-sm text-red-700">{t('editor.configurationUnavailable')}</p>}
        {error && <p role="alert" className="text-sm text-red-700">{t('editor.signInError')}</p>}
        <button disabled={!client || busy || session === undefined} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D153B] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white disabled:opacity-50">{t('editor.login')}<MaterialSymbol name="arrow_forward" className="text-[18px]" /></button>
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
  const [filters, setFilters] = useState<EditorialFilterValues>({ search: '', status: 'all', category: '', order: 'original' })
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
  const visible = selectEditorialPublications(state.items, filters.search, filters.status, filters.category, filters.order)
  const categories = [...new Set(state.items.map(item => item.category))].sort()
  return <div className="min-h-screen bg-[#f9f9fb] text-[#1a1c1d]"><Header title={t('editor.title')} /><main className="mx-auto max-w-7xl space-y-10 px-4 py-12 md:px-10">
    <header className="flex flex-wrap items-start justify-between gap-4"><div><h1 className="mb-2 font-display text-3xl font-bold text-[#0D153B] md:text-4xl">{t('editor.title')}</h1><p className="text-[#46464e]">{t('editor.intro')}</p></div><button type="button" disabled={signOutState === 'pending'} onClick={() => void signOut()} className="rounded-xl border border-[#0D153B] px-4 py-2 text-sm">{t('editor.signOut')}</button></header>
    {signOutState === 'failed' ? <p role="alert">{t('editor.signOutFailed')}</p> : signOutState === 'pending' ? <p role="status">{t('editor.signingOut')}</p> : <>
    {session && <EditorialFilters values={filters} categories={categories} onChange={(name, value) => setFilters(current => ({ ...current, [name]: value }))} />}
    {(!session || state.status === 'loading') && <p role="status">{t('list.loading')}</p>}
    {(state.status === 'unauthorized' || state.status === 'forbidden') && <div role="alert"><p>{t(state.status === 'unauthorized' ? 'editor.unauthorized' : 'editor.forbidden')}</p><button onClick={() => void store.load()} className="underline">{t('list.retry')}</button></div>}
    {state.status === 'error' && <div role="alert"><p>{t('list.unavailable')}</p><button onClick={() => void store.load(state.items.length > 0)} className="underline">{t('list.retry')}</button></div>}
    {state.status === 'ready' && state.items.length === 0 && <p>{t('list.empty')}</p>}
    {state.status === 'ready' && state.items.length > 0 && visible.length === 0 && <p>{t('list.noMatches')}</p>}
    <section className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
      {visible.map(publication => <EditorialPublicationCard key={publication.id} publication={publication} />)}
    </section>
    {state.nextCursor && state.status === 'ready' && <button onClick={() => void store.load(true)} className="rounded-xl bg-[#0D153B] px-6 py-3 text-white">{t('list.loadMore')}</button>}
    </>}
  </main></div>
}
