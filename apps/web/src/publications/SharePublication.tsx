import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export function SharePublication() {
  const { t } = useTranslation()
  const [result, setResult] = useState<'copied' | 'manual' | null>(null)
  const [url, setUrl] = useState('')

  async function copyLink() {
    const publicUrl = window.location.origin + window.location.pathname
    setUrl(publicUrl)
    try {
      await navigator.clipboard.writeText(publicUrl)
      setResult('copied')
    } catch {
      setResult('manual')
    }
  }

  return (
    <div>
      <button type="button" aria-label={t('detail.share')} onClick={() => void copyLink()}
        className="flex h-10 w-10 items-center justify-center text-primary transition-colors hover:text-secondary">
        <span aria-hidden="true" className="material-symbols-outlined w-6 overflow-hidden text-2xl">share</span>
      </button>
      {result !== null && <div className="absolute right-4 top-full mt-2 w-60 max-w-[calc(100vw-2rem)] rounded-xl bg-white p-3 text-sm text-primary shadow-lg">
        {result === 'copied' ? <p role="status">{t('detail.linkCopied')}</p> : (
          <label className="block">{t('detail.manualCopy')}
            <input readOnly value={url} onFocus={event => event.currentTarget.select()} className="mt-2 w-full min-w-0 rounded border border-outline-variant p-2" />
          </label>
        )}
      </div>}
    </div>
  )
}
