import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useParams } from 'react-router-dom'
import { LandingNavigation } from '../landing/LandingNavigation'
import { SocialAndFooter } from '../landing/LandingStaticSections'
import { loadPublication, type Publication } from '../landing/publications-api'
import { PublicationCover } from './PublicationCover'
import { SharePublication } from './SharePublication'
import '../landing/landing.css'

type State = { status: 'loading' | 'notFound' | 'unavailable' } | { status: 'ready'; item: Publication }

export function PublicationDetail() {
  const { id = '' } = useParams()
  const location = useLocation()
  const backTo = location.state?.fromList === true ? '/publicaciones' : '/#publicaciones'
  const { t, i18n } = useTranslation()
  const [state, setState] = useState<State>({ status: 'loading' })
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    let mounted = true
    setState({ status: 'loading' })
    void loadPublication(import.meta.env.VITE_SUPABASE_URL || '', id).then(item => {
      if (mounted) setState(item ? { status: 'ready', item } : { status: 'notFound' })
    }).catch(() => { if (mounted) setState({ status: 'unavailable' }) })
    return () => { mounted = false }
  }, [id])
  return <><LandingNavigation detail headerRef={header} backTo={backTo}
    detailAction={state.status === 'ready' ? <SharePublication key={state.item.id} /> : null} /><main>
    {state.status === 'ready' ? <><PublicationCover item={state.item} locale={i18n.resolvedLanguage || 'es'} label={t('landing.nav.publications')} headerRef={header} /><article className="w-full max-w-4xl mx-auto px-6 md:px-12 py-16 md:py-24">
      <p className="mb-12 whitespace-pre-line break-words text-left text-base leading-relaxed text-on-surface md:text-lg">{state.item.description}</p>
      <div className="bg-surface-container-low border border-outline-variant/60 rounded-2xl p-8 md:p-12 text-center shadow-sm"><div className="w-12 h-12 mx-auto mb-5 rounded-full bg-surface-container-highest/60 flex items-center justify-center text-primary"><span aria-hidden="true" className="material-symbols-outlined text-2xl">article</span></div><h2 className="font-display text-2xl md:text-3xl text-primary mb-3">{t('detail.comingSoon')}</h2><p className="text-base md:text-lg text-on-surface-variant max-w-xl mx-auto leading-relaxed mb-8">{t('detail.comingSoonText')}</p><Link to={backTo} className="inline-flex items-center gap-2 bg-brand-red text-white px-8 py-3.5 rounded-full font-bold hover:bg-primary transition-all">← {t('detail.back')}</Link></div></article></> : <p role="status" className="min-h-[40vh] px-6 py-16 text-primary">{t(`detail.${state.status}`)}</p>}
  </main><SocialAndFooter detail /></>
}
