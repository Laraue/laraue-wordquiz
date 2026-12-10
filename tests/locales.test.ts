import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const localesDir = new URL('../i18n/locales/', import.meta.url)
const locales = readdirSync(localesDir)
  .filter((file) => file.endsWith('.json'))
  .map((file) => ({
    code: file.replace('.json', ''),
    messages: JSON.parse(readFileSync(new URL(file, localesDir), 'utf8')) as Record<string, string>,
  }))

describe('locale files', () => {
  const english = locales.find((locale) => locale.code === 'en')!

  it('have English as the reference', () => {
    expect(english).toBeDefined()
  })

  for (const locale of locales.filter((item) => item.code !== 'en')) {
    it(`${locale.code} has the same keys as en`, () => {
      expect(Object.keys(locale.messages).sort()).toEqual(Object.keys(english.messages).sort())
    })

    it(`${locale.code} has no empty texts`, () => {
      const empty = Object.entries(locale.messages).filter(([, text]) => text.trim() === '')
      expect(empty).toEqual([])
    })
  }
})
