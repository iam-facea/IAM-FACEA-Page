import type { Publication, PublicationPage } from '../landing/publications-api'

export type ListState = { status: 'loading' | 'ready' | 'empty' | 'unavailable'; items: Publication[]; nextCursor: string | null; loadingMore: boolean; moreError: boolean }
export type ListOrder = 'api' | 'newest' | 'oldest' | 'title'

export function createPublicationList(loadPage: (cursor: string | null) => Promise<PublicationPage>, notify: (state: ListState) => void) {
  let state: ListState = { status: 'loading', items: [], nextCursor: null, loadingMore: false, moreError: false }
  let busy = false
  let started = false
  const update = (change: Partial<ListState>) => { state = { ...state, ...change }; notify(state) }
  return {
    get: () => state,
    async load() {
      if (busy || (started && state.status !== 'unavailable' && state.nextCursor === null)) return
      const initial = !started || state.status === 'unavailable'
      const cursor = initial ? null : state.nextCursor
      busy = true
      update(initial ? { status: 'loading', moreError: false } : { loadingMore: true, moreError: false })
      try {
        const page = await loadPage(cursor)
        const items = initial ? page.items : [...state.items, ...page.items]
        started = true
        update({ status: items.length ? 'ready' : 'empty', items, nextCursor: page.nextCursor, loadingMore: false })
      } catch {
        update(initial ? { status: 'unavailable' } : { loadingMore: false, moreError: true })
      } finally { busy = false }
    },
  }
}

export function selectPublications(items: Publication[], query: string, category: string, order: ListOrder): Publication[] {
  const search = query.trim().toLocaleLowerCase()
  const selected = items.filter(item => (!category || item.category === category) && (!search || [item.title, item.description, item.category].some(value => value.toLocaleLowerCase().includes(search))))
  if (order === 'title') selected.sort((a, b) => a.title.localeCompare(b.title))
  if (order === 'oldest') selected.sort((a, b) => a.publicationDate.localeCompare(b.publicationDate))
  if (order === 'newest') selected.sort((a, b) => b.publicationDate.localeCompare(a.publicationDate))
  return selected
}
