import { useEffect, useRef, type RefObject } from 'react'
import { formatPublicationDate, type Publication } from '../landing/publications-api'
import { coverOffset } from './cover-scroll'
import './publication-cover.css'

export function PublicationCover({ item, locale, label, headerRef }: { item: Publication; locale: string; label: string; headerRef: RefObject<HTMLElement | null> }) {
  const frame = useRef<HTMLElement>(null)
  const image = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const cover = frame.current
    const picture = image.current
    if (!cover || !picture) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animationFrame: number | null = null
    const update = () => {
      animationFrame = null
      const bounds = cover.getBoundingClientRect()
      const offset = coverOffset(headerRef.current?.getBoundingClientRect().bottom ?? 0, bounds.top, bounds.height, reduced.matches)
      picture.style.transform = reduced.matches ? '' : `translate3d(0, ${offset}px, 0)`
    }
    const schedule = () => { if (animationFrame === null) animationFrame = window.requestAnimationFrame(update) }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reduced.addEventListener('change', schedule)
    update()
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reduced.removeEventListener('change', schedule)
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame)
      picture.style.transform = ''
    }
  }, [headerRef])

  return <section ref={frame} aria-label={label} className="publication-cover-frame bg-primary">
    <img ref={image} src={item.imageUrl} alt="" className="publication-cover-image" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
    <div className="publication-cover-content"><div className="max-w-4xl">
      <div className="flex flex-wrap items-center gap-4 mb-6"><time dateTime={item.publicationDate} className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-white">{formatPublicationDate(item.publicationDate, locale)}</time><span className="px-3.5 py-1.5 bg-white/15 rounded-full border border-white/25 text-[10px] font-bold uppercase tracking-widest text-white">{item.category}</span></div>
      <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white leading-tight break-words">{item.title}</h1>
    </div></div>
  </section>
}
