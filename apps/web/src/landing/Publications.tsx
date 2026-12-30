import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { formatPublicationDate, loadPublications, type Publication } from './publications-api'

type State = { status: 'loading' | 'empty' | 'unavailable' } | { status: 'ready'; items: Publication[] }

export function PublicationsView({ state, locale, t }: { state: State; locale: string; t: (key: string) => string }) {
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [touching, setTouching] = useState(false)
  const [focused, setFocused] = useState(false)
  const [reduced, setReduced] = useState(true)
  const touchStart = useRef<number | null>(null)
  const swiped = useRef(false)
  const count = state.status === 'ready' ? state.items.length : 0
  const current = count ? active % count : 0
  const move = (delta: number) => setActive(index => (index + delta + count) % count)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    if (count <= 1 || reduced || hovered || touching || focused) return
    const timer = window.setTimeout(() => setActive(index => (index + 1) % count), 4500)
    return () => window.clearTimeout(timer)
  }, [active, count, reduced, hovered, touching, focused])

  if (state.status !== 'ready') return <p role="status" className="text-white">{t(`landing.publications.${state.status}`)}</p>
  const arrow = (direction: 'previous' | 'next', mobile = false) => <button type="button" aria-label={t(`landing.publications.${direction}`)} onClick={() => move(direction === 'next' ? 1 : -1)} disabled={count <= 1} className={mobile ? 'h-10 w-10 rounded-full bg-white/10 text-white disabled:opacity-40' : `carousel-arrow carousel-arrow-${direction} hidden sm:flex`}><span aria-hidden="true">{direction === 'next' ? '→' : '←'}</span></button>
  return <div aria-label={t('landing.publications.title')} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocus={() => setFocused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
    <div className="carousel-stage" onTouchStart={event => { touchStart.current = event.touches.length === 1 ? event.touches[0].clientX : null; swiped.current = false; setTouching(true) }} onTouchEnd={event => { const end = event.changedTouches[0]?.clientX; if (event.touches.length === 0 && touchStart.current !== null && end !== undefined && Math.abs(end - touchStart.current) > 45 && count > 1) { swiped.current = true; window.setTimeout(() => { swiped.current = false }, 0); move(end < touchStart.current ? 1 : -1) } touchStart.current = null; setTouching(event.touches.length > 0) }} onTouchCancel={event => { touchStart.current = null; setTouching(event.touches.length > 0) }}>
    {state.items.map((item, index) => {
      let offset = index - current
      if (offset > count / 2) offset -= count
      if (offset < -count / 2) offset += count
      const position = offset === 0 ? 'active' : offset === -1 ? 'previous' : offset === 1 ? 'next' : 'hidden'
      return <article key={item.id} data-position={position} aria-current={position === 'active' ? 'true' : undefined} aria-hidden={position === 'hidden' ? 'true' : undefined} tabIndex={position === 'previous' || position === 'next' ? 0 : undefined} role={position === 'previous' || position === 'next' ? 'button' : undefined} aria-label={position === 'previous' || position === 'next' ? item.title : undefined} onClick={() => { if (!swiped.current && (position === 'previous' || position === 'next')) setActive(index); swiped.current = false }} onKeyDown={event => { if ((event.key === 'Enter' || event.key === ' ') && (position === 'previous' || position === 'next')) { event.preventDefault(); setActive(index) } }} className={`news-card group/card rounded-xl overflow-hidden shadow-2xl ${offset < 0 ? 'is-left' : 'is-right'}`}>
      {position === 'active' && <Link to={`/publicaciones/${encodeURIComponent(item.id)}`} aria-label={item.title} onClick={event => { if (swiped.current) { event.preventDefault(); swiped.current = false } }} className="absolute inset-0 z-10 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-white" />}
      <img alt="" loading="lazy" src={item.imageUrl} className="absolute inset-0 w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/35 to-transparent" />
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between gap-2">
        <span className="bg-black/55 backdrop-blur-md text-white/90 text-[10px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full border border-white/15"><time dateTime={item.publicationDate}>{formatPublicationDate(item.publicationDate, locale)}</time></span>
        <span className="bg-white/15 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-white/25">{item.category}</span>
      </div>
      <div className="absolute bottom-10 left-10 right-10"><h3 className="text-white font-display text-2xl font-bold mb-2">{item.title}</h3><p className="text-white/80 text-sm line-clamp-2">{item.description}</p></div>
    </article>})}
    {count > 1 && <>{arrow('previous')}{arrow('next')}</>}
    </div>
    {count > 1 && <div className="mt-6 flex items-center justify-center gap-6 sm:hidden">
      {arrow('previous', true)}
      <div className="flex items-center gap-2">{state.items.map((item, index) => <button key={item.id} type="button" aria-label={`${t('landing.publications.goTo')} ${index + 1}`} aria-current={index === current ? 'true' : undefined} onClick={() => setActive(index)} className={`h-2.5 rounded-full transition-all duration-300 ${index === current ? 'w-7 bg-[#bd222f]' : 'w-2.5 bg-white/30'}`} />)}</div>
      {arrow('next', true)}
    </div>}
  </div>
}

export function Publications() {
  const { t, i18n } = useTranslation()
  const [state, setState] = useState<State>({ status: 'loading' })
  useEffect(() => {
    let mounted = true
    void loadPublications(import.meta.env.VITE_SUPABASE_URL || '').then(page => {
      if (mounted) setState(page.items.length ? { status: 'ready', items: page.items } : { status: 'empty' })
    }).catch(() => { if (mounted) setState({ status: 'unavailable' }) })
    return () => { mounted = false }
  }, [])
  return <PublicationsView state={state} locale={i18n.resolvedLanguage || 'es'} t={t} />
}
