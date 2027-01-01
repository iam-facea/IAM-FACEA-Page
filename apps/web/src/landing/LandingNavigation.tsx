import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import logo from './assets/logo.png'

export const instagram = 'https://www.instagram.com/iamfacea.uap/'
const links = [
  ['home', '#inicio'], ['about', '#nosotros'], ['history', '#historico'],
  ['publications', '#publicaciones'], ['activities', '#vida-universitaria'],
] as const

function Flag({ lang }: { lang: 'es' | 'en' }) {
  return (
    <svg className="w-5 h-3.5 rounded-[2px] shrink-0" viewBox="0 0 20 14" aria-hidden="true">
      {lang === 'es' ? <>
        <rect width="20" height="14" fill="#AA151B" />
        <rect y="3.5" width="20" height="7" fill="#F1BF00" />
      </> : <>
        <rect width="20" height="14" fill="#B22234" />
        {[2.15, 4.31, 6.46, 8.62, 10.77].map(y => (
          <rect key={y} y={y} width="20" height="1.08" fill="#FFFFFF" />
        ))}
        <rect width="8.5" height="7.54" fill="#3C3B6E" />
      </>}
    </svg>
  )
}

export function LandingNavigation({ detail = false, headerRef, detailAction, backTo = '/#publicaciones' }: { detail?: boolean; headerRef?: RefObject<HTMLElement | null>; detailAction?: ReactNode; backTo?: string }) {
  const { t, i18n } = useTranslation()
  const [menu, setMenu] = useState<'site' | 'language' | null>(null)
  const controls = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const siteTrigger = useRef<HTMLButtonElement>(null)
  const language = i18n.resolvedLanguage === 'en' ? 'en' : 'es'

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    if (menu === null) return
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !controls.current?.contains(event.target)) setMenu(null)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenu(null)
      ;(menu === 'language' ? trigger : siteTrigger).current?.focus()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [menu])

  const menuRow = 'flex items-center gap-4 px-4 py-3 text-[#0d153b] rounded-lg transition-colors'

  const languageControl = (
          <div className="relative lang-switcher">
            <button ref={trigger} type="button" onClick={() => setMenu(menu === 'language' ? null : 'language')}
              aria-label={t('landing.nav.language')} aria-expanded={menu === 'language'} aria-controls="landing-languages"
              className="lang-trigger inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-container-lowest border border-outline-variant/60 text-on-surface hover:bg-surface-container-low shadow-sm transition-colors text-xs font-semibold uppercase tracking-wider">
              <Flag lang={language} />{language.toUpperCase()}
              <span aria-hidden="true" className="material-symbols-outlined text-base text-on-surface-variant">expand_more</span>
            </button>
            <div id="landing-languages" hidden={menu !== 'language'} className="absolute right-0 top-full mt-2 w-44 bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/30 py-2 z-50">
              {(['es', 'en'] as const).map(lang => (
                <button key={lang} type="button" lang={lang} aria-pressed={language === lang}
                  onClick={() => { void i18n.changeLanguage(lang); setMenu(null); trigger.current?.focus() }}
                  className="w-full flex items-center justify-between px-4 py-2 text-sm text-on-surface hover:bg-surface-container-low transition-colors">
                  <span className="flex items-center gap-2.5"><Flag lang={lang} />{lang === 'es' ? 'Español' : 'English'}</span>
                  {language === lang && <span aria-hidden="true" className="material-symbols-outlined text-base text-primary">check</span>}
                </button>
              ))}
            </div>
          </div>
  )

  if (detail) return <header ref={headerRef} className="sticky top-0 w-full z-50 flex justify-between items-center px-3 sm:px-6 md:px-12 h-16 bg-white/90 backdrop-blur-xl border-b border-outline-variant/30">
    <div className="flex items-center gap-2 sm:gap-4 flex-1"><Link to="/#inicio" className="shrink-0"><img alt={t('landing.nav.logo')} className="h-8 w-8 object-contain" src={logo} /></Link><div className="h-6 w-px bg-outline-variant hidden sm:block" /><Link to={backTo} className="flex items-center gap-2 text-primary font-semibold text-sm hover:opacity-70 transition-opacity"><span aria-hidden="true" className="material-symbols-outlined w-5 shrink-0 overflow-hidden text-lg">arrow_back</span><span className="hidden sm:inline">{t('detail.back')}</span><span className="sr-only sm:hidden">{t('detail.back')}</span></Link></div>
    <div className="hidden flex-1 justify-center sm:flex"><span className="font-display text-lg font-bold text-on-surface-variant/80">{t('landing.nav.publications')}</span></div>
    <div ref={controls} className="flex shrink-0 items-center justify-end gap-2 sm:gap-4 sm:flex-1">{languageControl}{detailAction}</div>
  </header>

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#f9f9fb]/80 dark:bg-[#1a1c1d]/80 backdrop-blur-[20px] shadow-[0px_10px_40px_rgba(13,21,59,0.04)]">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-8 h-20">
        <a href={detail ? '/#inicio' : '#inicio'}><img alt={t('landing.nav.logo')} className="h-12 w-12 object-contain" src={logo} /></a>
        <div className="hidden md:flex gap-8 items-center font-label text-sm tracking-wide">
          {links.map(([key, href], index) => (
            <a key={key} href={detail ? `/${href}` : href} className={index === 0
              ? 'text-[#bd222f] font-bold border-b-2 border-[#bd222f] pb-1'
              : 'text-[#46464e] hover:text-[#0d153b] transition-colors'}>
              {t(`landing.nav.${key}`)}
            </a>
          ))}
        </div>
        <div ref={controls} className="flex items-center gap-4">
          {languageControl}
          <div className="relative">
            <button ref={siteTrigger} type="button" onClick={() => setMenu(menu === 'site' ? null : 'site')}
              aria-label={t('landing.nav.menu')} aria-expanded={menu === 'site'} aria-controls="landing-menu"
              className="text-[#0d153b] flex items-center">
              <span aria-hidden="true" className="material-symbols-outlined">menu</span>
            </button>
            <div id="landing-menu" hidden={menu !== 'site'} className="absolute right-0 mt-4 w-64 bg-white/95 backdrop-blur-md border border-outline-variant/20 shadow-xl rounded-xl overflow-hidden z-50 p-2">
              <Link to="/login" className={`${menuRow} border-b border-outline-variant/10 mb-1 hover:bg-surface-container-low`}>
                <span aria-hidden="true" className="material-symbols-outlined text-xl">login</span>
                <span className="font-medium">{t('landing.nav.signIn')}</span>
              </Link>
              <a className={`${menuRow} hover:bg-surface-container-low`} href={instagram} target="_blank" rel="noopener noreferrer">
                <span aria-hidden="true" className="material-symbols-outlined text-xl">photo_camera</span><span className="font-medium">Instagram</span>
              </a>
              <span className={menuRow}>
                <span aria-hidden="true" className="material-symbols-outlined text-xl">play_circle</span><span className="font-medium">YouTube</span>
              </span>
              <a href="mailto:iamfacea@gmail.com" className={`${menuRow} hover:bg-surface-container-low`}>
                <span aria-hidden="true" className="material-symbols-outlined text-xl">mail</span>
                <span className="font-medium">{t('landing.footer.contact')}</span>
              </a>
              <div className="md:hidden">
                {links.map(([key, href]) => <a key={key} href={detail ? `/${href}` : href} onClick={() => setMenu(null)} className="block px-4 py-2 text-[#0d153b]">{t(`landing.nav.${key}`)}</a>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
