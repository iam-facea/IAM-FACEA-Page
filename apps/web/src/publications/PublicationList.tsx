import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { LandingNavigation } from '../landing/LandingNavigation'
import { SocialAndFooter } from '../landing/LandingStaticSections'
import { formatPublicationDate, loadPublicationPage, type Publication } from '../landing/publications-api'
import { createPublicationList, selectPublications, type ListOrder, type ListState } from './publication-list-model'
import '../landing/landing.css'
import './publication-list.css'

const initial: ListState = { status: 'loading', items: [], nextCursor: null, loadingMore: false, moreError: false }

function Card({ item, featured, locale }: { item: Publication; featured?: boolean; locale: string }) {
  return <Link to={`/publicaciones/${encodeURIComponent(item.id)}`} state={{ fromList: true }} className={`publication-list-card ${featured ? 'publication-list-featured' : ''}`}>
    <img src={item.imageUrl} alt="" loading={featured ? 'eager' : 'lazy'} />
    <div className="publication-list-shade" />
    <div className="publication-list-meta"><time dateTime={item.publicationDate}>{formatPublicationDate(item.publicationDate, locale)}</time><span>{item.category}</span></div>
    <div className="publication-list-caption"><h2>{item.title}</h2><p>{item.description}</p></div>
  </Link>
}

export function PublicationList() {
  const { t, i18n } = useTranslation()
  const [state, setState] = useState<ListState>(initial)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [order, setOrder] = useState<ListOrder>('api')
  const model = useRef<ReturnType<typeof createPublicationList> | null>(null)
  useEffect(() => {
    let mounted = true
    const list = createPublicationList(cursor => loadPublicationPage(import.meta.env.VITE_SUPABASE_URL || '', cursor), next => { if (mounted) setState(next) })
    model.current = list
    void list.load()
    return () => { mounted = false; model.current = null }
  }, [])
  const selected = selectPublications(state.items, query, category, order)
  const categories = [...new Set(state.items.map(item => item.category))]
  const locale = i18n.resolvedLanguage || 'es'
  return <><LandingNavigation detail /><main className="publication-list">
    <header className="publication-list-hero"><h1>{t('list.title')}</h1><p>{t('list.intro')}</p></header>
    <section className="publication-list-filter" aria-label={t('list.filters')}>
      <div className="publication-list-filter-inner">
        <label><span>{t('list.search')}</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={t('list.searchPlaceholder')} /></label>
        <label><span>{t('list.category')}</span><select value={category} onChange={event => setCategory(event.target.value)}><option value="">{t('list.allCategories')}</option>{categories.map(value => <option key={value} value={value}>{value}</option>)}</select></label>
        <label><span>{t('list.order')}</span><select value={order} onChange={event => setOrder(event.target.value as ListOrder)}><option value="api">{t('list.apiOrder')}</option><option value="newest">{t('list.newest')}</option><option value="oldest">{t('list.oldest')}</option><option value="title">{t('list.alphabetical')}</option></select></label>
      </div><p className="publication-list-scope">{t('list.loadedOnly')}</p>
    </section>
    <div className="publication-list-content">
      {state.status === 'loading' && <p role="status">{t('list.loading')}</p>}
      {state.status === 'unavailable' && <div role="status"><p>{t('list.unavailable')}</p><button type="button" onClick={() => void model.current?.load()}>{t('list.retry')}</button></div>}
      {state.status === 'empty' && <p role="status">{t('list.empty')}</p>}
      {state.status === 'ready' && <>{selected.length === 0 ? <p role="status">{t('list.noMatches')}</p> : <><Card item={selected[0]} featured locale={locale} /><div className="publication-list-grid">{selected.slice(1).map(item => <Card key={item.id} item={item} locale={locale} />)}</div></>}
        {state.moreError && <p role="status">{t('list.moreError')}</p>}
      </>}
      {state.nextCursor !== null && <div className="publication-list-more"><button type="button" disabled={state.loadingMore} onClick={() => void model.current?.load()}>{state.loadingMore ? t('list.loadingMore') : state.moreError ? t('list.retry') : t('list.loadMore')}</button></div>}
    </div>
  </main><SocialAndFooter detail /></>
}
