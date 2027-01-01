export type EditorialSession = { user: { id: string }; access_token: string }
export type EditorialPublication = { id: string; title: string; description: string; category: string; publicationDate: string; status: 'draft' | 'published'; createdAt: string; updatedAt: string; publishedAt: string | null; image: { id: string; url: string } | null }
type Status = 'idle' | 'loading' | 'ready' | 'error' | 'unauthorized' | 'forbidden'
type State = { status: Status; items: EditorialPublication[]; nextCursor: string | null }

export function selectEditorialPublications(items: EditorialPublication[], query: string, status: string, category: string, order: string): EditorialPublication[] {
  const needle = query.trim().toLocaleLowerCase()
  const result = items.filter(item => (status === 'all' || item.status === status) && (!category || item.category === category) && `${item.title} ${item.description} ${item.category}`.toLocaleLowerCase().includes(needle))
  if (order === 'title') result.sort((a, b) => a.title.localeCompare(b.title))
  if (order === 'publication') result.sort((a, b) => b.publicationDate.localeCompare(a.publicationDate))
  if (order === 'updated') result.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  if (order === 'category') result.sort((a, b) => a.category.localeCompare(b.category))
  return result
}

export function createEditorialStore(url: string, key: string, fetcher: typeof fetch = fetch) {
  let state: State = { status: 'idle', items: [], nextCursor: null }
  let session: EditorialSession | null = null
  let generation = 0
  const listeners = new Set<() => void>()
  const update = (next: State) => { state = next; listeners.forEach(listener => listener()) }
  const clear = (status: Status) => update({ status, items: [], nextCursor: null })
  return {
    getState: () => state,
    subscribe: (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener) } },
    setSession(next: EditorialSession | null) {
      if (session?.user.id === next?.user.id && session?.access_token === next?.access_token) return
      session = next; generation++; clear('idle')
    },
    async load(more = false) {
      if (!session || (more && !state.nextCursor)) return
      const request = ++generation
      const current = session
      const prior = more ? state.items : []
      const cursor = more ? state.nextCursor : null
      update({ ...state, status: 'loading', items: prior })
      try {
        if (!url.trim() || !key.trim()) throw new Error('Missing configuration')
        const query = cursor === null ? '' : `?${new URLSearchParams({ cursor })}`
        const response = await fetcher(`${url.trim().replace(/\/+$/, '')}/functions/v1/editor-publications${query}`, { method: 'GET', credentials: 'omit', headers: { Authorization: `Bearer ${current.access_token}`, apikey: key } })
        if (request !== generation) return
        if (response.status === 401 || response.status === 403) { clear(response.status === 401 ? 'unauthorized' : 'forbidden'); return }
        if (!response.ok) throw new Error('Request failed')
        const page = await response.json() as { items: EditorialPublication[]; nextCursor: string | null }
        if (!Array.isArray(page.items) || !(page.nextCursor === null || typeof page.nextCursor === 'string')) throw new Error('Invalid response')
        if (request === generation) update({ status: 'ready', items: [...prior, ...page.items], nextCursor: page.nextCursor })
      } catch {
        if (request === generation) update({ status: 'error', items: prior, nextCursor: cursor })
      }
    },
  }
}
