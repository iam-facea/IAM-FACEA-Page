import { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { EditorialPublication } from './editorial-store'
import { MaterialSymbol } from '../MaterialSymbol'

const actions = [
  { label: 'editor.editAction', icon: 'edit' },
  { label: 'editor.previewAction', icon: 'visibility' },
  { label: 'editor.changeStatusAction', icon: 'sync' },
  { label: 'editor.deleteAction', icon: 'delete' },
] as const

function formatPublicationDate(value: string, locale: string, empty: string) {
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isNaN(date.getTime()) ? empty : new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date)
}

function formatModification(value: string, locale: string, empty: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return { text: empty }
  const dateLabel = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(date)
  const minutes = Math.floor((Date.now() - date.getTime()) / 60_000)
  const relative = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  const text = minutes < 0 || minutes >= 10_080 ? dateLabel
    : minutes >= 1_440 ? relative.format(-Math.floor(minutes / 1_440), 'day')
    : minutes >= 60 ? relative.format(-Math.floor(minutes / 60), 'hour')
    : relative.format(-minutes, 'minute')
  return { text, dateLabel }
}

export function EditorialPublicationCard({ publication }: { publication: EditorialPublication }) {
  const { t, i18n } = useTranslation()
  const locale = i18n.resolvedLanguage ?? i18n.language
  const [open, setOpen] = useState(false)
  const actionId = useId()
  const actionsRoot = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const empty = t('editor.metadataUnavailable')
  const updated = formatModification(publication.updatedAt, locale, empty)

  useEffect(() => {
    if (!open) return
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !actionsRoot.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  return (
    <article className={`group relative flex min-w-0 flex-col rounded-xl shadow-sm ${open ? 'z-20' : ''}`}>
      <div className="relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-t-xl bg-[#0D153B] p-5 text-white shadow-lg sm:p-6">
        {publication.image?.url && <img src={publication.image.url} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />
        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          <time dateTime={publication.publicationDate} className="publication-badge--date shrink-0 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/90">{formatPublicationDate(publication.publicationDate, locale, empty)}</time>
          <span className="publication-badge--category min-w-0 truncate rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest" title={publication.category}>{publication.category}</span>
        </div>
        <div className="relative min-w-0">
          <h2 className="line-clamp-2 break-words font-display text-xl font-bold leading-snug">{publication.title}</h2>
          <p className="mt-2 line-clamp-2 break-words text-sm text-white/85">{publication.description}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 rounded-b-xl border-t border-black/5 bg-[#f3f3f5] p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase">
            <span aria-hidden="true" className={`h-2 w-2 rounded-full ${publication.status === 'draft' ? 'bg-orange-400' : 'bg-green-500'}`} />
            {t(publication.status === 'draft' ? 'editor.draft' : 'editor.published')}
          </p>
          <div ref={actionsRoot} className="relative" onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
          }} onKeyDown={event => {
            if (open && event.key === 'Escape') { setOpen(false); trigger.current?.focus() }
          }}>
            <button ref={trigger} type="button" className="grid h-9 w-9 place-items-center rounded-lg text-[#46464e] hover:bg-white focus-visible:outline-[#0D153B]" aria-label={t('editor.cardActions', { title: publication.title })}
              aria-expanded={open} aria-controls={open ? actionId : undefined} onClick={() => setOpen(value => !value)}>
              <MaterialSymbol name="more_vert" className="text-[22px]" />
            </button>
            {open && <div id={actionId} className="absolute right-0 top-full z-10 mt-2 w-52 max-w-[calc(100vw-4rem)] rounded-xl border border-[#e2e2e4] bg-white py-2 shadow-xl" role="group" aria-label={t('editor.cardActions', { title: publication.title })}>
              {actions.map(({ label, icon }, index) => <button type="button" disabled key={label}
                className={`flex w-full cursor-not-allowed items-center gap-3 px-4 py-2 text-left text-sm ${index === actions.length - 1 ? 'border-t border-[#e2e2e4] text-[#9f2530]' : 'text-[#62626b]'}`}>
                <MaterialSymbol name={icon} className="text-lg" />
                {t(label)}
              </button>)}
            </div>}
          </div>
        </div>
        <dl className="mt-auto flex justify-between gap-3 border-t border-black/10 pt-4 text-xs leading-relaxed text-[#46464e]">
          <div><dt className="font-medium">{t('editor.updated')}</dt><dd>{updated.dateLabel ? <time dateTime={publication.updatedAt} title={updated.dateLabel}>{updated.text}</time> : updated.text}</dd></div>
          <div className="text-right"><dt className="font-medium">{t('editor.editedBy')}</dt><dd>{empty}</dd></div>
        </dl>
      </div>
    </article>
  )
}
