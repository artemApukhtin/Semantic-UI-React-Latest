import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

import isBrowser from 'src/lib/isBrowser'

// `isBrowser` evaluates `document` and `window` once at import time, so the module is re-imported
// with the globals stubbed.
const importIsBrowserWith = async (name, value) => {
  vi.stubGlobal(name, value)
  vi.resetModules()

  try {
    return (await import('src/lib/isBrowser')).default
  } finally {
    vi.unstubAllGlobals()
  }
}

describe('isBrowser', () => {
  describe('browser', () => {
    it('should return true in a browser', () => {
      // tests are run in a browser, this should be true
      expect(isBrowser()).toBe(true)
    })

    it('should return false when there is no document', async () => {
      const withUndefined = await importIsBrowserWith('document', undefined)
      const withNull = await importIsBrowserWith('document', null)

      expect(withUndefined()).toBe(false)
      expect(withNull()).toBe(false)
    })

    it('should return false when there is no window', async () => {
      const withUndefined = await importIsBrowserWith('window', undefined)
      const withNull = await importIsBrowserWith('window', null)

      expect(withUndefined()).toBe(false)
      expect(withNull()).toBe(false)
    })
  })

  describe('server-side', () => {
    beforeAll(() => {
      isBrowser.override = false
    })

    afterAll(() => {
      isBrowser.override = null
    })

    it('should return override value', () => {
      // tests are run in a browser, this should be true
      expect(isBrowser()).toBe(false)
    })
  })
})
