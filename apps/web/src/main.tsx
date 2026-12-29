import { createRoot } from 'react-dom/client'
import { useTranslation } from 'react-i18next'

import { i18nReady } from './i18n'

function App() {
  const { t } = useTranslation()

  return (
    <main>
      <h1>{t('foundation.title')}</h1>
      <p>{t('foundation.description')}</p>
    </main>
  )
}

const root = document.getElementById('root')

if (!root) {
  throw new Error('Missing application root')
}

const app = createRoot(root)
void i18nReady.then(() => app.render(<App />))
