import assert from 'node:assert/strict'
import test from 'node:test'

import { i18n, i18nReady } from '../src/i18n/index.ts'

test('defaults to Spanish and supports English UI copy', async () => {
  await i18nReady
  assert.equal(i18n.resolvedLanguage, 'es')
  assert.equal(i18n.t('foundation.description'), 'Base del frontend')

  await i18n.changeLanguage('en')
  assert.equal(i18n.resolvedLanguage, 'en')
  assert.equal(i18n.t('foundation.description'), 'Frontend foundation')
})
