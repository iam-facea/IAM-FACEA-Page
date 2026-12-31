import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { LandingNavigation } from './LandingNavigation'
import { HeroAndAbout, HistoryActivitiesAndSupport, SocialAndFooter } from './LandingStaticSections'
import './landing.css'

export function Landing({ publications = null }: { publications?: ReactNode }) {
  const { t } = useTranslation()
  return <><LandingNavigation/><main><HeroAndAbout/><section id="publicaciones" className="py-24 bg-primary-container overflow-hidden scroll-mt-20"><div className="max-w-[1440px] mx-auto px-8"><div className="mb-12"><div className="flex flex-col md:flex-row justify-between items-end gap-4"><div className="flex-1"><span className="font-label text-[#bd222f] uppercase tracking-widest text-xs font-bold mb-2 block">{t('landing.publications.eyebrow')}</span><h2 className="font-display text-4xl md:text-6xl font-bold text-white">{t('landing.publications.title')}</h2></div><Link to="/publicaciones" className="px-6 py-2 border border-white/20 rounded-full text-white text-sm font-bold flex items-center gap-2">{t('landing.publications.all')} <span aria-hidden="true" className="material-symbols-outlined text-sm">arrow_forward</span></Link></div></div>{publications}</div></section><HistoryActivitiesAndSupport/><SocialAndFooter/></main></>
}
