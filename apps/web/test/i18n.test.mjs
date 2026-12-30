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

test('localizes the Landing heading and language control', async () => {
  await i18nReady
  try {
    await i18n.changeLanguage('es')
    assert.equal(i18n.t('landing.publications.title'), 'Novedades FACEA')
    assert.equal(i18n.t('landing.nav.language'), 'Cambiar idioma')
    await i18n.changeLanguage('en')
    assert.equal(i18n.t('landing.publications.title'), 'FACEA News')
    assert.equal(i18n.t('landing.nav.language'), 'Change language')
  } finally {
    await i18n.changeLanguage('es')
  }
})
