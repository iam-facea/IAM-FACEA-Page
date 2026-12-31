export type Publication = {
  id: string
  title: string
  description: string
  category: string
  publicationDate: string
  imageUrl: string
}
export type PublicationPage = { items: Publication[]; nextCursor: string | null }

export async function loadPublications(baseUrl: string, fetcher: typeof fetch = fetch): Promise<PublicationPage> {
  if (!baseUrl.trim()) throw new Error('Missing Supabase URL')
  const response = await fetcher(`${baseUrl.trim().replace(/\/+$/, '')}/functions/v1/publications?limit=5`, { method: 'GET', credentials: 'omit' })
  if (!response.ok) throw new Error('Publications request failed')
  const page: PublicationPage = await response.json()
  if (!Array.isArray(page.items)) throw new Error('Invalid publications response')
  return page
}

export async function loadPublicationPage(baseUrl: string, cursor: string | null, fetcher: typeof fetch = fetch): Promise<PublicationPage> {
  if (!baseUrl.trim()) throw new Error('Missing Supabase URL')
  const query = cursor === null ? '' : `?${new URLSearchParams({ cursor })}`
  const response = await fetcher(`${baseUrl.trim().replace(/\/+$/, '')}/functions/v1/publications${query}`, { method: 'GET', credentials: 'omit' })
  if (!response.ok) throw new Error('Publications request failed')
  const page: PublicationPage = await response.json()
  if (!Array.isArray(page.items) || !(typeof page.nextCursor === 'string' || page.nextCursor === null)) throw new Error('Invalid publications response')
  return page
}

export async function loadPublication(baseUrl: string, id: string, fetcher: typeof fetch = fetch): Promise<Publication | null> {
  if (!baseUrl.trim()) throw new Error('Missing Supabase URL')
  const response = await fetcher(`${baseUrl.trim().replace(/\/+$/, '')}/functions/v1/publications/${encodeURIComponent(id)}`, { method: 'GET', credentials: 'omit' })
  if (response.status === 404) return null
  if (!response.ok) throw new Error('Publication request failed')
  return response.json()
}

export function formatPublicationDate(date: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))
}
