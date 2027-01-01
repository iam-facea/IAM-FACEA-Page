import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { MaterialSymbol } from '../MaterialSymbol'
import type { ListOrder } from './publication-list-model'
import './publication-filters.css'

function FilterIcon({ name }: { name: string }) {
  return <MaterialSymbol name={name} className="publication-filter-icon" />
}

type Option = { value: string; label: string; icon: ReactNode }
type DropdownProps = {
  label: string
  icon: string
  open: boolean
  value: string
  options: Option[]
  onOpen: () => void
  onClose: () => void
  onSelect: (value: string) => void
}

function Dropdown({ label, icon, open, value, options, onOpen, onClose, onSelect }: DropdownProps) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const target = panel.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')
      ?? panel.current?.querySelector<HTMLButtonElement>('button')
    target?.focus()
  }, [open])

  useEffect(() => {
    if (!open) return
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) onClose()
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open, onClose])

  function closeAndFocus() {
    trigger.current?.focus()
    onClose()
  }

  function onMenuKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeAndFocus()
      return
    }
    const items = Array.from(panel.current?.querySelectorAll('button') ?? [])
    if (items.length === 0) return
    const active = items.findIndex(item => item === document.activeElement)
    let next: number
    switch (event.key) {
      case 'ArrowDown': next = (active + 1) % items.length; break
      case 'ArrowUp': next = (active + items.length - 1) % items.length; break
      case 'Home': next = 0; break
      case 'End': next = items.length - 1; break
      default: return
    }
    event.preventDefault()
    items[next]?.focus()
  }

  return (
    <div className="publication-filter-control" ref={root} onBlur={event => {
      if (open && !event.currentTarget.contains(event.relatedTarget)) onClose()
    }}>
      <button id={id} ref={trigger} type="button" className="publication-filter-trigger" aria-haspopup="menu" aria-expanded={open} aria-controls={open ? `${id}-options` : undefined}
        onClick={open ? onClose : onOpen} onKeyDown={event => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); onOpen() }
        }}>
        <FilterIcon name={icon} /><span>{label}</span><FilterIcon name="expand_more" />
      </button>
      {open && <div className="publication-filter-menu" id={`${id}-options`} ref={panel} role="menu" aria-labelledby={id} onKeyDown={onMenuKey}>
        {options.map(option => <button key={option.value} type="button" role="menuitemradio" tabIndex={-1} aria-checked={option.value === value}
          onClick={() => { closeAndFocus(); onSelect(option.value) }}>
          {option.icon}<span>{option.label}</span>{option.value === value && <FilterIcon name="check" />}
        </button>)}
      </div>}
    </div>
  )
}

export type EditorialFilterValues = { search: string; category: string; status: string; order: string }
type Filter = { name: string; label: string; icon: string; value: string; options: Option[]; onChange: (value: string) => void }

const symbolOption = (value: string, label: string, name: string): Option => (
  { value, label, icon: <FilterIcon name={name} /> }
)

export function publicationCategorySymbol(value: string) {
  switch (value.normalize('NFD').replace(/\p{Mark}/gu, '').toLowerCase()) {
    case 'mision': case 'mission': return 'public'
    case 'comunidad': case 'community': case 'faros': return 'groups'
    case 'institucional': case 'institutional': return 'account_balance'
    case 'eventos': case 'events': return 'event'
    case 'escuela sabatica': case 'sabbath school': return 'menu_book'
    case 'anuncios': case 'announcements': return 'campaign'
    default: return 'label'
  }
}

function FilterBar({ variant, searchLabel, placeholder, search, onSearch, filters }: {
  variant: 'public' | 'editorial'; searchLabel: string; placeholder: string; search: string;
  onSearch: (value: string) => void; filters: Filter[];
}) {
  const { t } = useTranslation()
  const [open, setOpen] = useState<string | null>(null)
  const searchId = useId()
  return (
    <div className={`publication-filter-bar is-${variant}`}>
      <label className="publication-filter-search" htmlFor={searchId}>
        <FilterIcon name="search" /><span className="sr-only">{searchLabel}</span>
        <input id={searchId} type="search" value={search} onChange={event => onSearch(event.target.value)} placeholder={placeholder} />
      </label>
      <div className="publication-filter-controls">
        {filters.map(({ name, label, icon, value, options, onChange }) => <Dropdown key={name} icon={icon}
          label={t(label, { value: options.find(option => option.value === value)?.label ?? value })}
          open={open === name} value={value} options={options}
          onOpen={() => setOpen(name)} onClose={() => setOpen(current => current === name ? null : current)}
          onSelect={onChange} />)}
      </div>
    </div>
  )
}

function categoryOptions(categories: string[], all: string) {
  return [symbolOption('', all, 'apps'), ...categories.map(value => symbolOption(value, value, publicationCategorySymbol(value)))]
}

export function EditorialFilters({ values, categories, onChange }: {
  values: EditorialFilterValues
  categories: string[]
  onChange: (name: keyof EditorialFilterValues, value: string) => void
}) {
  const { t } = useTranslation()
  const filters: Filter[] = [
    { name: 'category', label: 'editor.categoryFilter', icon: 'category', value: values.category,
      options: categoryOptions(categories, t('list.allCategories')), onChange: value => onChange('category', value) },
    { name: 'status', label: 'editor.statusFilter', icon: 'tune', value: values.status, onChange: value => onChange('status', value), options: [
      { value: 'all', label: t('editor.all'), icon: <span aria-hidden="true" className="publication-filter-dot" /> },
      { value: 'published', label: t('editor.published'), icon: <span aria-hidden="true" className="publication-filter-dot is-published" /> },
      { value: 'draft', label: t('editor.draft'), icon: <span aria-hidden="true" className="publication-filter-dot is-draft" /> },
    ] },
    { name: 'order', label: 'editor.orderFilter', icon: 'sort', value: values.order, onChange: value => onChange('order', value), options: [
      symbolOption('original', t('list.newest'), 'schedule'), symbolOption('publication', t('editor.publicationDate'), 'calendar_today'),
      symbolOption('updated', t('editor.editDate'), 'edit_calendar'), symbolOption('title', t('list.alphabetical'), 'sort_by_alpha'),
      symbolOption('category', t('list.category'), 'label'),
    ] },
  ]
  return <div>
    <FilterBar variant="editorial" searchLabel={t('list.search')} placeholder={t('editor.searchPlaceholder')} search={values.search}
      onSearch={value => onChange('search', value)} filters={filters} />
    <p className="mt-2 text-xs text-[#46464e]">{t('editor.filtersLoadedOnly')}</p>
  </div>
}

export function PublicPublicationFilters({ search, category, order, categories, onSearch, onCategory, onOrder }: {
  search: string; category: string; order: ListOrder; categories: string[];
  onSearch: (value: string) => void; onCategory: (value: string) => void; onOrder: (value: ListOrder) => void;
}) {
  const { t } = useTranslation()
  const filters: Filter[] = [
    { name: 'category', label: 'list.categoryFilter', icon: 'category', value: category,
      options: categoryOptions(categories, t('list.allCategories')), onChange: onCategory },
    { name: 'order', label: 'list.orderFilter', icon: 'sort', value: order, onChange: value => {
      if (value === 'api' || value === 'oldest' || value === 'title') onOrder(value)
    }, options: [
      symbolOption('api', t('list.newest'), 'schedule'), symbolOption('oldest', t('list.oldest'), 'history'),
      symbolOption('title', t('list.alphabetical'), 'sort_by_alpha'),
    ] },
  ]
  return <FilterBar variant="public" searchLabel={t('list.search')} placeholder={t('list.searchPlaceholder')} search={search} onSearch={onSearch} filters={filters} />
}
